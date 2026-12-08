import { NextResponse } from 'next/server';
import {
  RESOURCES,
  SERVER_CODE_PATTERN,
  TRAIN_NUMBER_PATTERN,
  isResourceKey,
} from '@/lib/simrail/endpoints';

/**
 * Proxy for the SimRail API.
 *
 * Exists for three reasons:
 *   1. SimRail sends no CORS headers, so the browser cannot call it directly.
 *   2. Upstream runs on non-standard ports (8082/8084) and one origin is plain
 *      HTTP — both are blocked as mixed content from an HTTPS page.
 *   3. It gives us one place to cache, so 500 concurrent viewers produce one
 *      upstream request per TTL rather than 500.
 *
 * Only the keys in `RESOURCES` are reachable; the client never supplies a URL.
 */

export const dynamic = 'force-dynamic';

const UPSTREAM_TIMEOUT_MS = 8_000;

export async function GET(
  request: Request,
  context: { params: Promise<{ resource: string }> },
): Promise<Response> {
  const { resource } = await context.params;

  if (!isResourceKey(resource)) {
    return NextResponse.json({ error: `Unknown resource "${resource}"` }, { status: 404 });
  }

  const def = RESOURCES[resource];
  const params = new URL(request.url).searchParams;

  const server = params.get('server');
  if (def.requiresServer) {
    if (!server) {
      return NextResponse.json({ error: 'Missing "server" query parameter' }, { status: 400 });
    }
    if (!SERVER_CODE_PATTERN.test(server)) {
      return NextResponse.json({ error: 'Malformed server code' }, { status: 400 });
    }
  }

  const train = params.get('train');
  if (train && !TRAIN_NUMBER_PATTERN.test(train)) {
    return NextResponse.json({ error: 'Malformed train number' }, { status: 400 });
  }

  const upstreamUrl = def.build(params);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const upstream = await fetch(upstreamUrl, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'simrail-live-map (+https://github.com/)',
      },
      // Cloudflare edge cache: collapses concurrent viewers onto one origin hit.
      cf: { cacheTtl: def.ttl, cacheEverything: true },
      // Opt out of Next's own Data Cache — `cf.cacheTtl` above is the cache that
      // matters in production, and layering the two makes staleness harder to
      // reason about (and breaks fast-moving resources in `next dev`).
      cache: 'no-store',
    } as RequestInit);

    if (!upstream.ok) {
      return NextResponse.json(
        { error: `Upstream responded ${upstream.status}`, resource },
        { status: 502 },
      );
    }

    const body = await upstream.text();

    return new NextResponse(body, {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        // Browser and CDN need opposite policies here, so they get separate
        // headers. A shared `stale-while-revalidate` would let the *browser*
        // reuse a stale body for the whole window, which silently freezes the
        // map: the poll fires on schedule but returns identical coordinates,
        // so nothing moves and no heading can ever be derived.
        'Cache-Control': 'no-store',
        'CDN-Cache-Control': `public, s-maxage=${def.ttl}, stale-while-revalidate=${def.ttl * 4}`,
        'X-Simrail-Resource': resource,
      },
    });
  } catch (error) {
    const aborted = error instanceof Error && error.name === 'AbortError';
    return NextResponse.json(
      {
        error: aborted ? 'Upstream timed out' : 'Upstream request failed',
        resource,
      },
      { status: aborted ? 504 : 502 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
