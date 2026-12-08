/**
 * Upstream endpoint registry.
 *
 * SimRail spreads its API across three origins on non-standard ports. Keeping
 * that mapping in one allow-listed table means the proxy can never be coerced
 * into fetching an arbitrary URL from a client-supplied path.
 */

export const SIMRAIL_HOSTS = {
  /** Live game state. */
  panel: 'https://panel.simrail.eu:8084',
  /** Timetables and clock. */
  api: 'https://api1.aws.simrail.eu:8082',
  /** EDR (dispatcher board). Plain HTTP upstream — never expose directly. */
  edr: 'http://api1.aws.simrail.eu:8092',
} as const;

/** Keys the client is allowed to request through `/api/simrail/[resource]`. */
export type ResourceKey =
  | 'servers'
  | 'stations'
  | 'trains'
  | 'positions'
  | 'time'
  | 'timezone'
  | 'timetable';

interface ResourceDef {
  /** Builds the upstream URL from validated query params. */
  build: (params: URLSearchParams) => string;
  /** Whether `server` is mandatory. */
  requiresServer: boolean;
  /**
   * Edge cache TTL in seconds. Tuned to how fast each resource actually moves —
   * positions churn constantly, the server list barely at all.
   */
  ttl: number;
}

const q = (server: string) => `serverCode=${encodeURIComponent(server)}`;

export const RESOURCES: Record<ResourceKey, ResourceDef> = {
  servers: {
    build: () => `${SIMRAIL_HOSTS.panel}/servers-open`,
    requiresServer: false,
    ttl: 60,
  },
  stations: {
    build: (p) => `${SIMRAIL_HOSTS.panel}/stations-open?${q(p.get('server')!)}`,
    requiresServer: true,
    ttl: 40,
  },
  trains: {
    build: (p) => `${SIMRAIL_HOSTS.panel}/trains-open?${q(p.get('server')!)}`,
    requiresServer: true,
    ttl: 15,
  },
  positions: {
    build: (p) => `${SIMRAIL_HOSTS.panel}/train-positions-open?${q(p.get('server')!)}`,
    requiresServer: true,
    ttl: 5,
  },
  time: {
    build: (p) => `${SIMRAIL_HOSTS.api}/api/getTime?${q(p.get('server')!)}`,
    requiresServer: true,
    ttl: 15,
  },
  timezone: {
    build: (p) => `${SIMRAIL_HOSTS.api}/api/getTimeZone?${q(p.get('server')!)}`,
    requiresServer: true,
    ttl: 600,
  },
  timetable: {
    build: (p) => {
      const train = p.get('train');
      const base = `${SIMRAIL_HOSTS.api}/api/getAllTimetables?${q(p.get('server')!)}`;
      return train ? `${base}&train=${encodeURIComponent(train)}` : base;
    },
    requiresServer: true,
    ttl: 300,
  },
};

export function isResourceKey(value: string): value is ResourceKey {
  return Object.hasOwn(RESOURCES, value);
}

/** Server codes are short alphanumeric tokens (`en1`, `de3`, `int1`, `cn1`). */
export const SERVER_CODE_PATTERN = /^[a-z0-9]{2,8}$/i;

/** Train numbers are digits, occasionally with a trailing letter. */
export const TRAIN_NUMBER_PATTERN = /^[a-z0-9]{1,10}$/i;
