import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { VideoCard } from './VideoCard';
import { FeedItem } from '@/types';
import { ChevronUp, ChevronDown, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BottomNav } from '@/components/layout/BottomNav';

interface ReelsViewProps {
  items: FeedItem[];
}

export function ReelsView({ items }: ReelsViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef(0);
  const touchEndY = useRef(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    const diff = touchStartY.current - touchEndY.current;
    const threshold = 50;

    if (diff > threshold) {
      handleNext();
    } else if (diff < -threshold) {
      handlePrev();
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaY > 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  const handleClose = () => {
    navigate('/home');
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-navy overflow-hidden z-50 flex items-center justify-center"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onWheel={handleWheel}
    >
      {/* Centered narrow container */}
      <div className="relative w-full max-w-lg h-full">
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleClose}
          className="absolute top-4 left-4 z-50 h-10 w-10 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 text-white"
        >
          <X className="h-6 w-6" />
        </Button>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="h-full pb-20"
          >
            <VideoCard
              item={items[currentIndex]}
              isFullScreen
              autoPlay
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Indicators */}
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-2">
          {items.map((_, index) => (
            <div
              key={index}
              className={`h-1 w-1 rounded-full transition-all ${
                index === currentIndex ? 'bg-primary-foreground h-4' : 'bg-primary-foreground/40'
              }`}
            />
          ))}
        </div>

        {/* Navigation Hints */}
        {currentIndex > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-20 left-1/2 -translate-x-1/2 text-primary-foreground/60"
          >
            <ChevronUp className="h-6 w-6 animate-bounce" />
          </motion.div>
        )}
        {currentIndex < items.length - 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-28 left-1/2 -translate-x-1/2 text-primary-foreground/60"
          >
            <ChevronDown className="h-6 w-6 animate-bounce" />
          </motion.div>
        )}
      </div>

      {/* Bottom Nav - always visible */}
      <BottomNav />
    </div>
  );
}
