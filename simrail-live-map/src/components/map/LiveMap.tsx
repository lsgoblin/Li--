'use client';

import { useEffect, useMemo, useRef } from 'react';
import { MapContainer, Marker, TileLayer, Tooltip, ZoomControl, useMap } from 'react-leaflet';
import type { Map as LeafletMap } from 'leaflet';
import './markers.css';

import type { LatLng, Station, SteamProfile, Train } from '@/lib/simrail/types';
import {
  GAME_AREA_BOUNDS,
  MAP_DEFAULT_CENTER,
  MAP_DEFAULT_ZOOM,
  isValidPosition,
} from '@/lib/simrail/geo';
import { MAP_STYLES, type MapStyleId } from '@/lib/theme';
import { useT } from '@/lib/i18n';
import { NON_PLAYABLE_STATIONS, REMOTE_STATIONS } from '@/lib/simrail/staticStations';
import {
  createNonPlayableStationIcon,
  createRemoteStationIcon,
  createStationIconCached,
  createTrainIcon,
} from './icons';

/**
 * Leaflet map. Rendered client-only — Leaflet touches `window` at import time,
 * so the parent must load this via `next/dynamic` with `ssr: false`.
 */

export interface LiveMapProps {
  trains: Train[];
  stations: Station[];
  profiles: Map<string, SteamProfile>;
  selectedTrainId: string | null;
  selectedStationId: string | null;
  showStations: boolean;
  showBots: boolean;
  showNonPlayableStations: boolean;
  showRemoteStations: boolean;
  /** OpenRailwayMap overlays — real-world data, independent of the SimRail layers above. */
  showRailwaySignals: boolean;
  showRailwaySpeed: boolean;
  mapStyle: MapStyleId;
  accent: string;
  /** Recentres once when set; the parent clears it after the pan. */
  focusTarget: LatLng | null;
  /** Position the camera should stay locked to, refreshed every poll. */
  followTarget: LatLng | null;
  onSelectTrain: (train: Train) => void;
  onSelectStation: (station: Station) => void;
}

export default function LiveMap({
  trains,
  stations,
  profiles,
  selectedTrainId,
  selectedStationId,
  showStations,
  showBots,
  showNonPlayableStations,
  showRemoteStations,
  showRailwaySignals,
  showRailwaySpeed,
  mapStyle,
  accent,
  focusTarget,
  followTarget,
  onSelectTrain,
  onSelectStation,
}: LiveMapProps) {
  const t = useT();
  const style = MAP_STYLES[mapStyle];

  const visibleTrains = useMemo(
    () => (showBots ? trains : trains.filter((tr) => tr.isPlayer)),
    [trains, showBots],
  );

  return (
    <MapContainer
      center={[MAP_DEFAULT_CENTER.lat, MAP_DEFAULT_CENTER.lng]}
      zoom={MAP_DEFAULT_ZOOM}
      minZoom={6}
      maxZoom={16}
      zoomControl={false}
      className="h-full w-full"
      preferCanvas
      attributionControl
    >
      <BasemapVars styleId={mapStyle} />

      {/* Keying by style id forces a clean swap instead of blending tile sets. */}
      <TileLayer
        key={style.id}
        url={style.url}
        attribution={style.attribution}
        maxZoom={19}
      />

      {/* Styles like `openrailwaymap` layer a second, transparent tile set on
          top of the base — that source publishes rail infrastructure only,
          with no roads or labels of its own, so it's always paired with a
          plain base rather than used standalone. */}
      {style.overlayUrl && (
        <TileLayer
          key={`${style.id}-overlay`}
          url={style.overlayUrl}
          attribution={style.overlayAttribution}
          maxZoom={19}
        />
      )}

      {/*
        Detail overlays: free public tiles showing real-world Polish
        dispatch-post density and line speed. This is independent, real-world
        OSM data, not SimRail telemetry — it only approximately matches the
        in-game network, which is why it's opt-in and caveated in its own menu
        (`LayersMenu`). Bounded to `GAME_AREA_BOUNDS` so it only ever renders
        near SimRail's own network, not the whole planet's rail data.
      */}
      {showRailwaySignals && (
        <TileLayer
          url="https://{s}.tiles.openrailwaymap.org/signals/{z}/{x}/{y}.png"
          opacity={1}
          bounds={GAME_AREA_BOUNDS.map((p) => [p.lat, p.lng]) as [[number, number], [number, number]]}
        />
      )}
      {showRailwaySpeed && (
        <TileLayer
          url="https://{s}.tiles.openrailwaymap.org/maxspeed/{z}/{x}/{y}.png"
          opacity={1}
          bounds={GAME_AREA_BOUNDS.map((p) => [p.lat, p.lng]) as [[number, number], [number, number]]}
        />
      )}

      <ZoomControl position="bottomright" />
      <FocusController target={focusTarget} />
      <FollowController target={followTarget} />

      {/* Static tiers the live API never reports: stops with no signal box,
          and boxes staffed remotely from a different live post. */}
      {showNonPlayableStations &&
        NON_PLAYABLE_STATIONS.map((station) => (
          <Marker
            key={`np:${station.name}`}
            position={[station.position.lat, station.position.lng]}
            icon={createNonPlayableStationIcon(style.isLight)}
            zIndexOffset={20}
          >
            <Tooltip direction="top" offset={[0, -6]} className="srm-tooltip" opacity={1}>
              {station.name}
            </Tooltip>
          </Marker>
        ))}

      {showRemoteStations &&
        REMOTE_STATIONS.map((station) => (
          <Marker
            key={`remote:${station.name}`}
            position={[station.position.lat, station.position.lng]}
            icon={createRemoteStationIcon(style.isLight)}
            zIndexOffset={200}
          >
            <Tooltip direction="top" offset={[0, -10]} className="srm-tooltip" opacity={1}>
              <div className="flex flex-col gap-0.5">
                <span className="font-medium">{station.name}</span>
                <span className="opacity-65">
                  {t.station.controlledFrom} {station.controlledFrom}
                </span>
              </div>
            </Tooltip>
          </Marker>
        ))}

      {showStations &&
        stations.map((station) => (
          <Marker
            key={station.id}
            position={[station.position.lat, station.position.lng]}
            icon={createStationIconCached(station, {
              isSelected: station.id === selectedStationId,
              avatarUrl: station.dispatcherSteamId
                ? profiles.get(station.dispatcherSteamId)?.avatar
                : null,
              lightBasemap: style.isLight,
            })}
            zIndexOffset={300}
            eventHandlers={{ click: () => onSelectStation(station) }}
          >
            <Tooltip direction="top" offset={[0, -14]} className="srm-tooltip" opacity={1}>
              <div className="flex flex-col gap-0.5">
                <span className="font-medium">{station.name}</span>
                <span className="opacity-65">
                  {station.isPlayerDispatched
                    ? t.station.playerDispatcher
                    : t.station.aiDispatcher}
                </span>
              </div>
            </Tooltip>
          </Marker>
        ))}

      {visibleTrains.map((train) => (
        <Marker
          key={train.id}
          position={[train.position.lat, train.position.lng]}
          icon={createTrainIcon(train, {
            isSelected: train.id === selectedTrainId,
            avatarUrl: train.driverSteamId ? profiles.get(train.driverSteamId)?.avatar : null,
            accent,
            lightBasemap: style.isLight,
          })}
          zIndexOffset={train.isPlayer ? 700 : 500}
          eventHandlers={{ click: () => onSelectTrain(train) }}
        >
          <Tooltip direction="top" offset={[0, -20]} className="srm-tooltip" opacity={1}>
            <div className="flex flex-col gap-0.5">
              <span className="font-medium">
                {train.number} · {train.name}
              </span>
              <span className="opacity-65">
                {train.startStation} → {train.endStation}
              </span>
              <span className="opacity-65">
                {train.velocity} km/h · {train.isPlayer ? t.train.player : t.train.bot}
              </span>
            </div>
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}

/** Pushes basemap background and tile filter into CSS custom properties. */
function BasemapVars({ styleId }: { styleId: MapStyleId }) {
  const map = useMap();

  useEffect(() => {
    const style = MAP_STYLES[styleId];
    const container = map.getContainer();
    container.style.setProperty('--map-bg', style.background);
    container.style.setProperty('--map-filter', style.filter);
  }, [map, styleId]);

  return null;
}

/** Flies to a one-shot target when the parent asks for it. */
function FocusController({ target }: { target: LatLng | null }) {
  const map: LeafletMap = useMap();
  const lastTarget = useRef<string | null>(null);

  useEffect(() => {
    if (!target || !isValidPosition(target)) return;

    const key = `${target.lat.toFixed(5)},${target.lng.toFixed(5)}`;
    if (key === lastTarget.current) return;
    lastTarget.current = key;

    map.flyTo([target.lat, target.lng], Math.max(map.getZoom(), 12), {
      duration: 0.9,
      easeLinearity: 0.25,
    });
  }, [target, map]);

  return null;
}

/**
 * Keeps the camera locked to a moving train.
 *
 * `panTo` with a duration matched to the poll interval turns the 3-second
 * position steps into continuous motion. Any manual drag or zoom by the user is
 * respected: we skip the next pan so the map does not fight the pointer.
 */
function FollowController({ target }: { target: LatLng | null }) {
  const map: LeafletMap = useMap();
  const userInteracting = useRef(false);

  useEffect(() => {
    const onDown = () => {
      userInteracting.current = true;
    };
    const onUp = () => {
      // Short grace period so momentum scrolling isn't cut off by a pan.
      window.setTimeout(() => {
        userInteracting.current = false;
      }, 2_000);
    };

    map.on('dragstart', onDown);
    map.on('zoomstart', onDown);
    map.on('dragend', onUp);
    map.on('zoomend', onUp);

    return () => {
      map.off('dragstart', onDown);
      map.off('zoomstart', onDown);
      map.off('dragend', onUp);
      map.off('zoomend', onUp);
    };
  }, [map]);

  useEffect(() => {
    if (!target || !isValidPosition(target) || userInteracting.current) return;

    map.panTo([target.lat, target.lng], {
      animate: true,
      duration: 1.2,
      easeLinearity: 0.5,
      noMoveStart: true,
    });
  }, [target, map]);

  return null;
}
