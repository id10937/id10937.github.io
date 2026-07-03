import { Bell, User, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { FilterSheet } from '@/components/feed/FilterSheet';
import { Link } from 'react-router-dom';
import { SearchBar } from '@/components/feed/SearchBar';

interface HeaderProps {
  showFilters?: boolean;
  showSearch?: boolean;
  title?: string;
}

export function Header({ showSearch = false, title }: HeaderProps) {
  const { user } = useAuth();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-lg items-center justify-between gap-3 px-4">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex shrink-0 items-center"
          >
            <Link to="/home" className="font-display text-lg font-bold tracking-tight text-foreground">
              {title ? (
                <span className="text-foreground">{title}</span>
              ) : (
                <>
                  Fund<span className="text-electric">X</span>
                </>
              )}
            </Link>
          </motion.div>

          {showSearch && (
            <div className="flex flex-1 justify-end">
              <SearchBar />
            </div>
          )}

          <div className="flex shrink-0 items-center gap-0.5">
            <Link to="/saved" aria-label="Saved">
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-white/[0.07]">
                <Bookmark className="h-4 w-4" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              className="relative h-9 w-9 rounded-full hover:bg-white/[0.07]"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-electric ring-2 ring-background" />
            </Button>
            {user && (
              <Link to="/profile" className="ml-1" aria-label="Your profile">
                <div className="h-8 w-8 overflow-hidden rounded-xl bg-white/[0.06] ring-1 ring-white/[0.1] transition-transform active:scale-95">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                  )}
                </div>
              </Link>
            )}
          </div>
        </div>
      </header>

      <FilterSheet open={isFilterOpen} onOpenChange={setIsFilterOpen} />
    </>
  );
}
