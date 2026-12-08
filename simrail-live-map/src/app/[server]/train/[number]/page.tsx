import { TrainLiveView } from '@/components/TrainLiveView';

/**
 * Full-screen "cockpit" view of one train — opened from the panel's live-view
 * button in a new tab, so a link to `/pl3/train/32910` is a complete,
 * shareable live view on its own, independent of the main map's own state.
 */
export default async function TrainLivePage({
  params,
}: {
  params: Promise<{ server: string; number: string }>;
}) {
  const { server, number } = await params;
  return <TrainLiveView serverCode={server} trainNumber={number} />;
}
