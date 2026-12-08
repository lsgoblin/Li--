import { MapView } from '@/components/MapView';

/**
 * Deep link into a specific server, e.g. `/pl3` — skips the picker entirely.
 * `MapView` re-validates the segment against the live server list itself
 * (a stale bookmark or typo falls back to the picker rather than a blank map).
 */
export default async function ServerPage({
  params,
}: {
  params: Promise<{ server: string }>;
}) {
  const { server } = await params;
  return <MapView initialServer={server} />;
}
