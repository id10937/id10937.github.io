import { ReelsView } from '@/components/feed/ReelsView';
import { useFeed } from '@/contexts/FeedContext';

export default function Reels() {
  const { filteredItems } = useFeed();

  return <ReelsView items={filteredItems} />;
}
