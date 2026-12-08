import type {
  Delay,
  LatLng,
  RawServer,
  RawStation,
  RawTimetable,
  RawTrain,
  RawTrainPosition,
  Server,
  Station,
  Timetable,
  TimetableStop,
  Train,
} from './types';
import { bearingDegrees, distanceMeters, isValidPosition } from './geo';
import { parseSignalRef } from './signals';

/**
 * The only module allowed to read `Raw*` shapes. Everything downstream works
 * with the normalised domain models, which use consistent, correctly spelled
 * field names.
 */

export function normalizeServer(raw: RawServer): Server {
  return {
    id: raw.id,
    code: raw.ServerCode,
    name: raw.ServerName,
    region: raw.ServerRegion,
    isActive: raw.IsActive,
  };
}

export function normalizeStation(raw: RawStation, serverCode: string): Station {
  const dispatcher = raw.DispatchedBy?.find((d) => d.ServerCode === serverCode) ?? null;
  // A present-but-empty SteamId means "bot", same as an absent entry.
  const steamId = dispatcher?.SteamId?.trim() || null;

  const additional = [raw.AdditionalImage1URL, raw.AdditionalImage2URL].filter(
    (url): url is string => Boolean(url),
  );

  return {
    id: raw.id,
    name: raw.Name,
    prefix: raw.Prefix,
    difficulty: raw.DifficultyLevel,
    position: { lat: raw.Latititude, lng: raw.Longitude },
    images: { main: raw.MainImageURL || null, additional },
    dispatcherSteamId: steamId,
    isPlayerDispatched: steamId !== null,
  };
}

/**
 * @param previous         Last known positions, keyed by train id. Used to
 *                         derive a heading, which the API never provides.
 * @param previousBearings Last known headings, keyed by train id. `/trains-open`
 *                         rebuilds every `Train` from scratch every ~15s — without
 *                         this, a train that hadn't moved more than the noise
 *                         threshold since the last fetch (stopped at a signal,
 *                         at a platform, etc.) would have its heading reset to
 *                         "unknown" on every one of those refreshes, even though
 *                         the faster position poll (`applyPositions` below)
 *                         correctly keeps it in between.
 */
export function normalizeTrain(
  raw: RawTrain,
  previous?: Map<string, LatLng>,
  previousBearings?: Map<string, number>,
): Train {
  const d = raw.TrainData;
  const position: LatLng = { lat: d.Latititute, lng: d.Longitute };

  let bearing: number | null = previousBearings?.get(raw.id) ?? null;
  const prev = previous?.get(raw.id);
  // Below ~8 m of travel the bearing is dominated by float noise, so we keep
  // the previous heading rather than letting the icon jitter.
  if (prev && isValidPosition(prev) && isValidPosition(position)) {
    if (distanceMeters(prev, position) > 8) {
      bearing = bearingDegrees(prev, position);
    }
  }

  const steamId = d.ControlledBySteamID?.trim() || null;
  const xboxId = d.ControlledByXboxID?.trim() || null;

  return {
    id: raw.id,
    number: raw.TrainNoLocal,
    name: raw.TrainName,
    startStation: raw.StartStation,
    endStation: raw.EndStation,
    vehicles: raw.Vehicles ?? [],
    serverCode: raw.ServerCode,
    isPlayer: raw.Type === 'user' || steamId !== null || xboxId !== null,
    driverSteamId: steamId,
    driverXboxId: xboxId,
    position,
    velocity: Math.max(0, Math.round(d.Velocity ?? 0)),
    inBorderStationArea: d.InBorderStationArea,
    timetableIndex: d.VDDelayedTimetableIndex,
    nextSignal: parseSignalRef(d.SignalInFront, d.DistanceToSignalInFront, d.SignalInFrontSpeed),
    bearing,
  };
}

/**
 * Folds the lightweight `/positions` payload onto already-normalised trains.
 *
 * `/trains-open` is heavy and slow-moving; `/train-positions-open` is small and
 * safe to poll aggressively. Both are keyed by the same `id`.
 */
export function applyPositions(
  trains: Train[],
  positions: RawTrainPosition[],
  previous?: Map<string, LatLng>,
): Train[] {
  const byId = new Map(positions.map((p) => [p.id, p]));

  return trains.map((train) => {
    const update = byId.get(train.id);
    if (!update) return train;

    const next: LatLng = { lat: update.Latitude, lng: update.Longitude };
    const prev = previous?.get(train.id) ?? train.position;

    let bearing = train.bearing;
    if (isValidPosition(prev) && isValidPosition(next) && distanceMeters(prev, next) > 8) {
      bearing = bearingDegrees(prev, next);
    }

    return {
      ...train,
      position: next,
      velocity: Math.max(0, Math.round(update.Velocity)),
      bearing,
    };
  });
}

/** `"2024-01-05 20:25:00"` → Date. The API omits any timezone designator. */
function parseGameTime(value: string | null): Date | null {
  if (!value) return null;
  const normalized = value.trim().replace(' ', 'T');
  const date = new Date(`${normalized}Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function normalizeTimetable(raw: RawTimetable, currentIndex: number): Timetable {
  const stops: TimetableStop[] = raw.timetable.map((entry, index) => ({
    index,
    name: entry.nameOfPoint,
    displayName: entry.nameForPerson || entry.nameOfPoint,
    pointId: entry.pointId,
    supervisedBy: entry.supervisedBy?.trim() || null,
    arrival: parseGameTime(entry.arrivalTime),
    departure: parseGameTime(entry.departureTime),
    stopType: entry.stopType,
    line: entry.line,
    platform: entry.platform?.trim() || null,
    track: entry.track,
    mileage: entry.mileage,
    maxSpeed: entry.maxSpeed,
    passed: index < currentIndex,
    isCurrent: index === currentIndex,
  }));

  return {
    trainNumber: raw.trainNoLocal,
    trainName: raw.trainName,
    startStation: raw.startStation,
    endStation: raw.endStation,
    startsAt: raw.startsAt,
    endsAt: raw.endsAt,
    locoType: raw.locoType,
    length: raw.trainLength,
    weight: raw.trainWeight,
    continuesAs: raw.continuesAs?.trim() || null,
    stops,
  };
}

/**
 * Estimates delay by comparing in-game time against the schedule at the last
 * timetable point the train passed.
 *
 * The API has no delay field, so this is the standard community derivation. It
 * is only as good as `VDDelayedTimetableIndex`, which advances when a point is
 * passed — expect it to read 0 for a train sitting at its origin.
 */
export function computeDelay(
  timetable: Timetable,
  timetableIndex: number,
  gameTime: Date,
): Delay | null {
  const stop = timetable.stops[timetableIndex] ?? timetable.stops.at(-1);
  if (!stop) return null;

  const scheduled = stop.departure ?? stop.arrival;
  if (!scheduled) return null;

  const minutes = Math.round((gameTime.getTime() - scheduled.getTime()) / 60_000);

  let status: Delay['status'];
  if (minutes < -1) status = 'early';
  else if (minutes <= 1) status = 'on-time';
  else if (minutes <= 5) status = 'minor';
  else status = 'major';

  return { minutes, status, reference: stop.displayName };
}

/** Strips the `"EN57/EN57-1796"` folder prefix down to `"EN57-1796"`. */
export function formatVehicle(vehicle: string): string {
  const parts = vehicle.split('/');
  return parts.at(-1) ?? vehicle;
}

/** Best-effort traction unit name for a train, used as a subtitle. */
export function primaryVehicle(vehicles: string[]): string | null {
  const first = vehicles[0];
  return first ? formatVehicle(first) : null;
}
