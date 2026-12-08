'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * Appearance state: UI theme, basemap style and accent colour.
 *
 * Map style is deliberately independent of the UI theme — a light basemap with
 * dark chrome is a legitimate choice for daytime use, and forcing them to match
 * would remove that.
 */

export type ThemeMode = 'dark' | 'light';
export type MapStyleId = 'dark' | 'light' | 'voyager' | 'terrain' | 'satellite' | 'openrailwaymap';

export interface MapStyle {
  id: MapStyleId;
  url: string;
  attribution: string;
  /** Applied to the tile pane so markers stay the brightest thing on screen. */
  filter: string;
  /** Backdrop shown before tiles load. */
  background: string;
  /** True when markers need dark outlines rather than light ones. */
  isLight: boolean;
  /**
   * A second tile layer drawn on top of `url`. OpenRailwayMap's own tiles are
   * rail infrastructure only, on a transparent background — their own site
   * composites them over a plain light base rather than serving a standalone
   * map, so this style does the same rather than pretending it's one tile set.
   */
  overlayUrl?: string;
  overlayAttribution?: string;
}

export const MAP_STYLES: Record<MapStyleId, MapStyle> = {
  dark: {
    id: 'dark',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    filter: 'brightness(0.85) saturate(0.75)',
    background: '#0a0a0a',
    isLight: false,
  },
  light: {
    id: 'light',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    filter: 'saturate(0.9)',
    background: '#f5f5f5',
    isLight: true,
  },
  voyager: {
    id: 'voyager',
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    filter: 'none',
    background: '#eae5de',
    isLight: true,
  },
  terrain: {
    id: 'terrain',
    url: 'https://tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)',
    filter: 'saturate(0.85)',
    background: '#e8e3d8',
    isLight: true,
  },
  satellite: {
    id: 'satellite',
    // Esri's free World Imagery — the standard no-API-key satellite basemap
    // for Leaflet. Note the tile path order: Esri serves z/y/x, not z/x/y.
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution:
      '&copy; <a href="https://www.esri.com/">Esri</a>, Maxar, Earthstar Geographics, and the GIS community',
    filter: 'brightness(0.9)',
    background: '#0a0a0a',
    isLight: false,
  },
  openrailwaymap: {
    id: 'openrailwaymap',
    // Same light base openrailwaymap.org itself composites its overlay onto.
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    overlayUrl: 'https://{s}.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png',
    overlayAttribution: '&copy; <a href="https://www.openrailwaymap.org/">OpenRailwayMap</a>',
    filter: 'saturate(0.9)',
    background: '#f5f5f5',
    isLight: true,
  },
};

/** Accent presets, plus any custom hex the user picks. */
export const ACCENT_PRESETS = [
  { id: 'sky', hex: '#38bdf8' },
  { id: 'emerald', hex: '#34d399' },
  { id: 'violet', hex: '#a78bfa' },
  { id: 'amber', hex: '#fbbf24' },
  { id: 'rose', hex: '#fb7185' },
  { id: 'cyan', hex: '#22d3ee' },
] as const;

export const DEFAULT_ACCENT = ACCENT_PRESETS[0].hex;

interface ThemeValue {
  mode: ThemeMode;
  mapStyle: MapStyleId;
  accent: string;
  setMode: (mode: ThemeMode) => void;
  setMapStyle: (style: MapStyleId) => void;
  setAccent: (hex: string) => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

const KEYS = {
  mode: 'simrail-map:theme',
  map: 'simrail-map:mapstyle',
  accent: 'simrail-map:accent',
} as const;

const HEX_PATTERN = /^#[0-9a-f]{6}$/i;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>('dark');
  const [mapStyle, setMapStyleState] = useState<MapStyleId>('openrailwaymap');
  const [accent, setAccentState] = useState<string>(DEFAULT_ACCENT);

  // Read persisted preferences after mount — see the note in I18nProvider.
  useEffect(() => {
    const storedMode = window.localStorage.getItem(KEYS.mode);
    const storedMap = window.localStorage.getItem(KEYS.map);
    const storedAccent = window.localStorage.getItem(KEYS.accent);

    const resolvedMode: ThemeMode =
      storedMode === 'light' || storedMode === 'dark'
        ? storedMode
        : window.matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark';

    setModeState(resolvedMode);

    if (storedMap && storedMap in MAP_STYLES) {
      setMapStyleState(storedMap as MapStyleId);
    }
    // else: keep the `openrailwaymap` default from useState above — it reads
    // fine in both UI themes since it's a light basemap with a bold overlay,
    // so there's no need to branch on `resolvedMode` here.

    if (storedAccent && HEX_PATTERN.test(storedAccent)) setAccentState(storedAccent);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', mode === 'dark');
    root.classList.toggle('light', mode === 'light');
    root.style.colorScheme = mode;
  }, [mode]);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent-color', accent);
  }, [accent]);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    window.localStorage.setItem(KEYS.mode, next);
  }, []);

  const setMapStyle = useCallback((next: MapStyleId) => {
    setMapStyleState(next);
    window.localStorage.setItem(KEYS.map, next);
  }, []);

  const setAccent = useCallback((hex: string) => {
    if (!HEX_PATTERN.test(hex)) return;
    setAccentState(hex);
    window.localStorage.setItem(KEYS.accent, hex);
  }, []);

  const value = useMemo<ThemeValue>(
    () => ({ mode, mapStyle, accent, setMode, setMapStyle, setAccent }),
    [mode, mapStyle, accent, setMode, setMapStyle, setAccent],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>');
  return context;
}
