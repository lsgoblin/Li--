import type { LatLng } from './types';

const EARTH_RADIUS_M = 6_371_008.8;
const toRad = (deg: number) => (deg * Math.PI) / 180;
const toDeg = (rad: number) => (rad * 180) / Math.PI;

/** Great-circle distance in metres. */
export function distanceMeters(a: LatLng, b: LatLng): number {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const h =
    Math.sin(dLat / 2) ** 2 + Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(h));
}

/** Initial bearing from `a` to `b`, in degrees clockwise from north. */
export function bearingDegrees(a: LatLng, b: LatLng): number {
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const dLng = toRad(b.lng - a.lng);

  const y = Math.sin(dLng) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);

  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

/**
 * Projects a point `distance` metres from `origin` along `bearing`.
 *
 * Used to place signals: the API tells us how far the next signal is and the
 * train's heading gives us the direction, but never the signal's coordinates.
 */
export function projectPoint(origin: LatLng, bearing: number, distance: number): LatLng {
  const angular = distance / EARTH_RADIUS_M;
  const brg = toRad(bearing);
  const lat1 = toRad(origin.lat);
  const lng1 = toRad(origin.lng);

  const lat2 = Math.asin(
    Math.sin(lat1) * Math.cos(angular) + Math.cos(lat1) * Math.sin(angular) * Math.cos(brg),
  );
  const lng2 =
    lng1 +
    Math.atan2(
      Math.sin(brg) * Math.sin(angular) * Math.cos(lat1),
      Math.cos(angular) - Math.sin(lat1) * Math.sin(lat2),
    );

  return { lat: toDeg(lat2), lng: ((toDeg(lng2) + 540) % 360) - 180 };
}

/**
 * Shortest-path interpolation between two headings, so a marker rotating from
 * 350° to 10° turns 20° clockwise rather than 340° the other way.
 */
export function lerpBearing(from: number, to: number, t: number): number {
  const delta = ((to - from + 540) % 360) - 180;
  return (from + delta * t + 360) % 360;
}

/** Linear interpolation between two coordinates. */
export function lerpLatLng(from: LatLng, to: LatLng, t: number): LatLng {
  return {
    lat: from.lat + (to.lat - from.lat) * t,
    lng: from.lng + (to.lng - from.lng) * t,
  };
}

/** Rejects the (0,0) placeholder the API emits for trains that aren't spawned. */
export function isValidPosition(p: LatLng | null | undefined): p is LatLng {
  return (
    !!p &&
    Number.isFinite(p.lat) &&
    Number.isFinite(p.lng) &&
    Math.abs(p.lat) > 0.0001 &&
    Math.abs(p.lng) > 0.0001 &&
    Math.abs(p.lat) <= 90 &&
    Math.abs(p.lng) <= 180
  );
}

/** Bounding box of the playable Polish network — used for the initial view. */
export const MAP_DEFAULT_CENTER: LatLng = { lat: 51.63, lng: 20.3 };
export const MAP_DEFAULT_ZOOM = 9;

/**
 * Generous box around SimRail's playable network (Poland, plus a margin for
 * servers whose routes cross into DE/CZ). Used to keep the real-world
 * OpenRailwayMap overlays confined to where the game actually is, rather than
 * rendering rail data for the whole planet on a map about one country's
 * network.
 */
export const GAME_AREA_BOUNDS: [LatLng, LatLng] = [
  { lat: 48.8, lng: 13.8 },
  { lat: 55.0, lng: 24.7 },
];
