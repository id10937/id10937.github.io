import { useState, useRef, useEffect } from 'react';
import { ThumbsUp, MessageSquare, Repeat2, Send, Play, Volume2, VolumeX, MoreHorizontal, Globe, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FeedItem } from '@/types';
import { useFeed } from '@/contexts/FeedContext';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface VideoCardProps {
  item: FeedItem;
  isFullScreen?: boolean;
  autoPlay?: boolean;
}

export function VideoCard({ item, isFullScreen = false, autoPlay = false }: VideoCardProps) {
  const { toggleLike, toggleSave, toggleInterest } = useFeed();
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(true);
  const [showHeart, setShowHeart] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => setIsPlaying(false));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleDoubleClick = () => {
    if (!item.isLiked) {
      toggleLike(item.id);
      setShowHeart(true);
      setTimeout(() => setShowHeart(false), 1000);
    }
  };

  const handleVideoClick = () => {
    setIsPlaying(!isPlaying);
  };

  // Format random time ago
  const getTimeAgo = () => {
    const times = ['1d', '2d', '3d', '5d', '1w', '2w'];
    return times[Math.floor(Math.random() * times.length)];
  };

  // If full screen (reels mode), use original design
  if (isFullScreen) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-card h-full"
      >
        <div
          className="relative bg-navy h-full"
          onClick={handleVideoClick}
          onDoubleClick={handleDoubleClick}
        >
          <video
            ref={videoRef}
            src={item.pitchVideoUrl}
            poster={item.thumbnailUrl}
            loop
            playsInline
            className="h-full w-full object-cover"
          />

          <AnimatePresence>
            {!isPlaying && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-navy/30"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/90 shadow-glow"
                >
                  <Play className="h-8 w-8 text-primary-foreground ml-1" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showHeart && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <ThumbsUp className="h-24 w-24 text-primary fill-primary" />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-navy via-navy/60 to-transparent" />

          <div className="absolute bottom-4 left-4 right-16 text-primary-foreground">
            <Link to={`/startup/${item.id}`}>
              <div className="flex items-center gap-2 mb-2">
                <img
                  src={item.founderAvatar}
                  alt={item.founderName}
                  className="h-10 w-10 rounded-full border-2 border-primary-foreground/50"
                />
                <div>
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-sm opacity-90">{item.founderName}</p>
                </div>
              </div>
            </Link>
            
            <p className="text-sm opacity-90 line-clamp-2 mb-3">
              {item.description}
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMuted(!isMuted);
            }}
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-navy/60 backdrop-blur-sm"
          >
            {isMuted ? (
              <VolumeX className="h-5 w-5 text-primary-foreground" />
            ) : (
              <Volume2 className="h-5 w-5 text-primary-foreground" />
            )}
          </button>
        </div>

        <div className="absolute right-4 bottom-32 flex flex-col gap-6">
          <ReelActionButton
            icon={ThumbsUp}
            count={item.likes}
            isActive={item.isLiked}
            onClick={() => toggleLike(item.id)}
          />
          <ReelActionButton
            icon={MessageSquare}
            count={item.interests}
            isActive={item.isInterested}
            onClick={() => toggleInterest(item.id)}
          />
          <ReelActionButton
            icon={Repeat2}
            count={item.saves}
            isActive={item.isSaved}
            onClick={() => toggleSave(item.id)}
          />
          <ReelActionButton
            icon={Send}
            onClick={() => navigator.share?.({ title: item.name, url: window.location.href })}
          />
        </div>
      </motion.div>
    );
  }

  // LinkedIn-style feed card with glassmorphism
  return (
    <div className="rounded-2xl overflow-hidden backdrop-blur-xl bg-white/[0.03] border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 hover:bg-white/[0.05] hover:border-white/[0.12]">
      {/* Header - Company Info */}
      <div className="p-3 pb-2">
        <div className="flex items-start justify-between">
          <Link to={`/startup/${item.id}`} className="flex items-start gap-3 flex-1">
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-transparent rounded-full blur-sm" />
              <img
                src={item.founderAvatar}
                alt={item.name}
                className="relative h-12 w-12 rounded-full object-cover ring-2 ring-white/[0.1]"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-[15px] font-semibold leading-tight text-foreground hover:text-electric">
                {item.name}
              </h3>
              <p className="line-clamp-1 text-xs text-muted-foreground">
                <span className="tnum">{item.likes.toLocaleString()}</span> followers
              </p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <span>{getTimeAgo()}</span>
                <span>•</span>
                <Globe className="h-3 w-3" />
              </div>
            </div>
          </Link>
          <button className="p-1.5 hover:bg-white/[0.08] rounded-full transition-colors">
            <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Description */}
      <div className="px-3 pb-2">
        <p className={cn(
          "text-sm text-foreground leading-relaxed",
          !isExpanded && "line-clamp-2"
        )}>
          {item.description} We're building the future of {item.industry.toLowerCase()} with innovative solutions. 
          Currently at {item.stage} stage, based in {item.location}.
        </p>
        {!isExpanded && (
          <button 
            onClick={() => setIsExpanded(true)}
            className="text-muted-foreground text-sm hover:text-primary hover:underline"
          >
            ...more
          </button>
        )}
      </div>

      {/* Video Container */}
      <div
        className="relative bg-navy aspect-video cursor-pointer"
        onClick={handleVideoClick}
        onDoubleClick={handleDoubleClick}
      >
        <video
          ref={videoRef}
          src={item.pitchVideoUrl}
          poster={item.thumbnailUrl}
          loop
          playsInline
          className="h-full w-full object-cover"
        />

        <div className="absolute top-3 right-3 bg-white/[0.1] backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full font-medium border border-white/[0.15]">
          01:00
        </div>

        {/* Play Button Overlay */}
        <AnimatePresence>
          {!isPlaying && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/20"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.1] backdrop-blur-xl border border-white/[0.2] shadow-[0_0_30px_rgba(59,130,246,0.3)]"
              >
                <Play className="h-7 w-7 text-white ml-1" fill="white" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Double-tap animation */}
        <AnimatePresence>
          {showHeart && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <ThumbsUp className="h-20 w-20 text-primary fill-primary" />
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsMuted(!isMuted);
          }}
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.1] backdrop-blur-md border border-white/[0.15]"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4 text-white" />
          ) : (
            <Volume2 className="h-4 w-4 text-white" />
          )}
        </button>

        <div className="absolute bottom-3 right-14 bg-white/[0.1] backdrop-blur-md rounded-full px-2.5 py-1 border border-white/[0.15]">
          <span className="text-white text-xs font-bold">{item.name.substring(0, 6).toUpperCase()}</span>
        </div>
      </div>

      {/* Reactions Row */}
      <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <div className="flex -space-x-1.5">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-electric/90 ring-2 ring-card">
              <ThumbsUp className="h-2 w-2 text-white" fill="currentColor" />
            </span>
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-success/90 ring-2 ring-card">
              <Sparkles className="h-2 w-2 text-white" fill="currentColor" />
            </span>
          </div>
          <span className="tnum ml-1">{(item.likes + item.interests).toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-3">
          <span><span className="tnum">{item.interests}</span> comments</span>
          <span><span className="tnum">{item.saves}</span> reposts</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-1 py-1 flex items-center justify-between">
        <ActionButton
          icon={ThumbsUp}
          label="Like"
          isActive={item.isLiked}
          onClick={() => toggleLike(item.id)}
        />
        <ActionButton
          icon={MessageSquare}
          label="Comment"
          isActive={item.isInterested}
          onClick={() => toggleInterest(item.id)}
        />
        <ActionButton
          icon={Repeat2}
          label="Repost"
          isActive={item.isSaved}
          onClick={() => toggleSave(item.id)}
        />
        <ActionButton
          icon={Send}
          label="Send"
          onClick={() => navigator.share?.({ title: item.name, url: window.location.href })}
        />
      </div>
    </div>
  );
}

function ActionButton({
  icon: Icon,
  label,
  isActive,
  onClick,
}: {
  icon: typeof ThumbsUp;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 px-4 py-2.5 rounded-full transition-all flex-1 justify-center",
        isActive 
          ? "text-primary bg-primary/10" 
          : "text-muted-foreground hover:bg-white/[0.05]"
      )}
    >
      <Icon className={cn("h-5 w-5", isActive && "fill-current")} />
      <span className="text-xs font-medium hidden sm:inline">{label}</span>
    </motion.button>
  );
}

function ReelActionButton({
  icon: Icon,
  count,
  isActive,
  onClick,
}: {
  icon: typeof ThumbsUp;
  count?: number;
  isActive?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="flex flex-col items-center gap-1"
    >
      <div
        className={cn(
          'flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.1] backdrop-blur-md border border-white/[0.15]',
          isActive && "bg-primary/20 border-primary/30"
        )}
      >
        <Icon className={cn('h-6 w-6 text-primary-foreground', isActive && 'fill-current text-primary')} />
      </div>
      {count !== undefined && (
        <span className="text-xs font-medium text-primary-foreground">{count}</span>
      )}
    </motion.button>
  );
}
