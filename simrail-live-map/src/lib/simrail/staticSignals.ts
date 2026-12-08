import signalsData from './data/signals.json';
import type { LatLng } from './types';

/**
 * Real, static signal positions — vendored from `simrail/map-v2` (AGPL-3.0),
 * presumably mined from the game's own track data. See the "Relationship to
 * simrail/map-v2" section in the README.
 *
 * This is strictly better than estimating a signal's position by projecting
 * from an observing train's heading and distance (`deriveSignals` in
 * `signals.ts` still does that as a fallback for the signals this table
 * doesn't cover — coverage is real but not exhaustive, see below).
 */

interface RawStaticSignal {
  Name: string;
  Latitude: number;
  Longitude: number;
}

export interface StaticSignal {
  name: string;
  position: LatLng;
  /** Mirrors map-v2's own split: mainline block signals are named `L...`. */
  isMainline: boolean;
}

const RAW = signalsData as RawStaticSignal[];

export const STATIC_SIGNALS: StaticSignal[] = RAW.map((s) => ({
  name: s.Name,
  position: { lat: s.Latitude, lng: s.Longitude },
  isMainline: s.Name.startsWith('L'),
}));

const BY_NAME = new Map<string, LatLng>(STATIC_SIGNALS.map((s) => [s.name, s.position]));

/**
 * Looks up a real position by signal name.
 *
 * Coverage is real but not exhaustive: of a sample of live signal labels,
 * mainline names (`L447_207`) matched reliably, but many station-internal
 * signal names (`3475_Rc_B`, `1937_BT_O`) did not — this table likely predates
 * some in-game content. Callers should fall back to the projection estimate
 * when this returns `null`.
 */
export function lookupStaticSignal(name: string): LatLng | null {
  return BY_NAME.get(name) ?? null;
}
