import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { VideoCard } from '@/components/feed/VideoCard';
import { useFeed } from '@/contexts/FeedContext';
import { Bookmark } from 'lucide-react';

export default function Saved() {
  const { savedItems } = useFeed();

  return (
    <div className="min-h-[100dvh] cosmic-bg pb-28 lg:pl-60">
      <Header title="Saved" />

      <main className="mx-auto max-w-lg px-4 py-4">
        {savedItems.length > 0 ? (
          <div className="space-y-4">
            {savedItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <VideoCard item={item} />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.04] ring-1 ring-white/[0.1]">
              <Bookmark className="h-7 w-7 text-electric" strokeWidth={1.75} />
            </div>
            <h2 className="font-display mb-2 text-xl font-semibold text-foreground">Nothing saved yet</h2>
            <p className="max-w-xs text-sm text-muted-foreground">
              Tap the repost icon on any pitch to keep it here for later.
            </p>
          </motion.div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
