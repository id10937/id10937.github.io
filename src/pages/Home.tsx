import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bookmark, Bell, Search, SlidersHorizontal, ArrowUpRight, Sparkles, Compass } from 'lucide-react';
import { VideoCard } from '@/components/feed/VideoCard';
import { FeedToggle } from '@/components/feed/FeedToggle';
import { FilterChips } from '@/components/feed/FilterChips';
import { BottomNav } from '@/components/layout/BottomNav';
import { useFeed } from '@/contexts/FeedContext';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const CHIPS = ['All', 'Trending', 'New', 'Top Rated', 'Featured'];

function RightRail() {
  const { filteredItems } = useFeed();
  const ranked = [...filteredItems]
    .sort((a, b) => (b.aiAnalysis?.score || 0) - (a.aiAnalysis?.score || 0))
    .slice(0, 5);
  const suggested = filteredItems.slice(0, 4);

  return (
    <aside className="hidden xl:block sticky top-0 h-[100dvh] overflow-y-auto scrollbar-hide py-6 pl-2 space-y-4">
      {/* Featured startups */}
      <div className="rounded-3xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.08] p-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[17px] font-semibold tracking-tight">Featured startups</h3>
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mt-0.5">This week</p>
          </div>
          <Link to="/ai-overview" aria-label="All featured" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-4 space-y-3">
          {ranked.map((s, i) => (
            <Link key={s.id} to={`/startup/${s.id}`} className="flex items-center gap-3 group">
              <span className="w-5 text-xs font-semibold tabular-nums text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              <img src={s.thumbnailUrl} alt={s.name} className="h-9 w-9 rounded-xl object-cover ring-1 ring-white/10" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate group-hover:text-primary transition-colors">{s.name}</div>
                <div className="text-xs text-muted-foreground truncate">{s.industry}</div>
              </div>
            </Link>
          ))}
        </div>
        <Link to="/ai-overview" className="mt-4 block w-full text-center text-sm font-semibold text-primary hover:underline">See all featured</Link>
      </div>

      {/* Suggested */}
      <div className="rounded-3xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.08] p-5">
        <h3 className="flex items-center gap-2 text-[17px] font-semibold tracking-tight">
          <Sparkles className="h-4 w-4 text-primary" />
          Suggested for you
        </h3>
        <div className="mt-4 space-y-3">
          {suggested.map((s) => (
            <div key={s.id} className="flex items-center gap-3">
              <img src={s.thumbnailUrl} alt={s.name} className="h-9 w-9 rounded-xl object-cover ring-1 ring-white/10" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate">{s.name}</div>
                <div className="text-xs text-muted-foreground truncate">{s.description}</div>
              </div>
              <Link to={`/startup/${s.id}`} className="shrink-0 rounded-full bg-white/[0.05] border border-white/[0.08] px-3.5 py-1.5 text-xs font-medium hover:bg-white/[0.1] transition-colors">
                View
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 px-2 text-xs text-muted-foreground">
        <a href="#" className="hover:text-foreground">About</a>
        <a href="#" className="hover:text-foreground">Help</a>
        <a href="#" className="hover:text-foreground">Privacy</a>
        <a href="#" className="hover:text-foreground">Terms</a>
        <span className="w-full pt-1">© 2026 FundX</span>
      </div>
    </aside>
  );
}

const CHIP_FILTERS: Record<string, Parameters<ReturnType<typeof useFeed>['setFilters']>[0]> = {
  All: { sortBy: 'recent', aiRating: [] },
  Trending: { sortBy: 'trending', aiRating: [] },
  New: { sortBy: 'recent', aiRating: [] },
  'Top Rated': { sortBy: 'mostSaved', aiRating: [] },
  Featured: { sortBy: 'trending', aiRating: ['high'] },
};

export default function Home() {
  const { filteredItems, followingItems, isFollowingMode, hasActiveFilters, setFilters, searchQuery, setSearchQuery } = useFeed();
  const { user } = useAuth();
  const [showFilters, setShowFilters] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [chip, setChip] = useState('All');

  const selectChip = (c: string) => {
    setChip(c);
    setFilters(CHIP_FILTERS[c]);
  };

  const displayItems = isFollowingMode ? followingItems : filteredItems;
  const featured = displayItems[0];
  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="min-h-[100dvh] bg-background pb-28 lg:pb-0 lg:pl-60">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-6 px-4 xl:grid-cols-[1fr_340px]">
        {/* Center column */}
        <main className="min-w-0 py-5 lg:py-6">
          {/* Greeting */}
          <div className="mb-6 flex flex-col items-start gap-3">
            <div className="flex w-full items-center justify-between">
              <div className="h-14 w-14 rounded-full ring-2 ring-primary/40 overflow-hidden flex items-center justify-center bg-white/[0.05]">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                ) : (
                  <span className="text-xl font-bold text-primary">{user?.name?.charAt(0) || 'U'}</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowSearch((v) => !v)}
                  aria-label="Search"
                  className={cn(
                    'h-10 w-10 rounded-full border flex items-center justify-center transition-colors',
                    showSearch ? 'bg-primary text-primary-foreground border-primary' : 'bg-white/[0.05] border-white/[0.08] text-foreground/80 hover:bg-white/[0.1]',
                  )}
                >
                  <Search className="h-[18px] w-[18px]" />
                </button>
                <Link to="/saved" aria-label="Saved" className="h-10 w-10 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-foreground/80 hover:bg-white/[0.1] transition-colors">
                  <Bookmark className="h-[18px] w-[18px]" />
                </Link>
                <Link to="/notifications" aria-label="Notifications" className="relative h-10 w-10 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-foreground/80 hover:bg-white/[0.1] transition-colors">
                  <Bell className="h-[18px] w-[18px]" />
                  <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
                </Link>
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight">Hi, {firstName}</h1>

            <AnimatePresence>
              {showSearch && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="w-full overflow-hidden"
                >
                  <div className="flex items-center gap-2 rounded-full bg-white/[0.05] border border-white/[0.08] px-4 h-11 mt-1">
                    <Search className="h-4 w-4 text-muted-foreground shrink-0" />
                    <input
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search startups, founders, industries..."
                      className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery('')} className="text-xs text-muted-foreground hover:text-foreground">
                        Clear
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Toggle + Filters */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <FeedToggle />
            {!isFollowingMode && (
              <button
                onClick={() => setShowFilters((v) => !v)}
                className={cn(
                  'flex shrink-0 items-center gap-2 rounded-full px-4 h-10 text-sm font-medium transition-all border',
                  hasActiveFilters ? 'bg-primary text-primary-foreground border-primary' : 'bg-white/[0.05] text-foreground/80 border-white/[0.08] hover:bg-white/[0.1]',
                )}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
            )}
          </div>

          {/* Filter chips row */}
          {!isFollowingMode && (
            <div className="mb-5 flex flex-wrap gap-2">
              {CHIPS.map((c) => (
                <button
                  key={c}
                  onClick={() => selectChip(c)}
                  className={cn(
                    'px-4 h-9 rounded-full text-sm font-medium transition-all',
                    chip === c ? 'bg-primary text-primary-foreground' : 'bg-white/[0.05] text-foreground/80 border border-white/[0.08] hover:bg-white/[0.1]',
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          <AnimatePresence>
            {showFilters && !isFollowingMode && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="mb-5 overflow-hidden"
              >
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4">
                  <FilterChips />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Featured card */}
          {featured && !isFollowingMode && (
            <div className="mb-6">
              <Link
                to={`/startup/${featured.id}`}
                className="relative block overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-primary/15 via-white/[0.03] to-transparent p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">Featured</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.05] border border-white/[0.08] px-3 py-1 text-xs">
                    See all <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
                <h2 className="mt-3 text-3xl font-bold tracking-tight">{featured.name}</h2>
                <p className="mt-2 max-w-md text-[15px] text-muted-foreground leading-snug line-clamp-2">{featured.description}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  <span>{featured.industry}</span><span>·</span>
                  <span>{featured.stage}</span><span>·</span>
                  <span>{featured.location}</span>
                </div>
              </Link>
            </div>
          )}

          {/* Feed */}
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-tight">{isFollowingMode ? 'Following' : 'Recently posted'}</h2>
          </div>
          <div className="space-y-4">
            {displayItems.map((item, index) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index * 0.06, 0.4) }}>
                <VideoCard item={item} />
              </motion.div>
            ))}
          </div>

          {displayItems.length === 0 && (
            <div className="py-16 text-center">
              <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.03] ring-1 ring-white/[0.08]">
                <Compass className="h-7 w-7 text-primary" strokeWidth={1.75} />
              </div>
              <h2 className="text-lg font-semibold text-foreground">{isFollowingMode ? 'Nothing here yet' : 'No matches'}</h2>
              <p className="mx-auto mt-1.5 max-w-xs text-sm text-muted-foreground">
                {isFollowingMode ? 'Follow a few startups and their new pitches show up here.' : 'Loosen your filters to see more of the feed.'}
              </p>
            </div>
          )}
        </main>

        <RightRail />
      </div>

      <BottomNav />
    </div>
  );
}
