import { LayoutGrid, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFeed } from '@/contexts/FeedContext';
import { cn } from '@/lib/utils';

export function FeedToggle() {
  const { isFollowingMode, setFollowingMode } = useFeed();

  return (
    <div className="flex items-center justify-center gap-1 p-1 rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/[0.08]">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setFollowingMode(false)}
        className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all',
          !isFollowingMode
            ? 'bg-white/[0.1] text-foreground shadow-[0_0_15px_rgba(59,130,246,0.2)] border border-white/[0.15]'
            : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.05]'
        )}
      >
        <LayoutGrid className="h-4 w-4" />
        Discover
      </motion.button>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setFollowingMode(true)}
        className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all',
          isFollowingMode
            ? 'bg-white/[0.1] text-foreground shadow-[0_0_15px_rgba(59,130,246,0.2)] border border-white/[0.15]'
            : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.05]'
        )}
      >
        <Users className="h-4 w-4" />
        Following
      </motion.button>
    </div>
  );
}