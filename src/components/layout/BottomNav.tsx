import {
  Home as HomeIcon, PlaySquare, BarChart3, MessageCircle, User, Video,
  Bookmark, Bell, Compass, Rocket, type LucideIcon,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

interface NavItem {
  icon: LucideIcon;
  label: string;
  path: string;
}

// Compact set for the mobile bottom bar (max 5)
const mobileInvestor: NavItem[] = [
  { icon: HomeIcon, label: 'Home', path: '/home' },
  { icon: PlaySquare, label: 'Reels', path: '/reels' },
  { icon: MessageCircle, label: 'Chat', path: '/chat' },
  { icon: User, label: 'Profile', path: '/profile' },
];
const mobileFounder: NavItem[] = [
  { icon: HomeIcon, label: 'Home', path: '/home' },
  { icon: Video, label: 'Pitch', path: '/my-pitch' },
  { icon: BarChart3, label: 'Insights', path: '/insights' },
  { icon: MessageCircle, label: 'Chat', path: '/chat' },
  { icon: User, label: 'Profile', path: '/profile' },
];

// Full set for the desktop left sidebar
const deskInvestor: NavItem[] = [
  { icon: HomeIcon, label: 'For You', path: '/home' },
  { icon: PlaySquare, label: 'Reels', path: '/reels' },
  { icon: MessageCircle, label: 'Messages', path: '/chat' },
  { icon: Bookmark, label: 'Saved', path: '/saved' },
  { icon: Compass, label: 'AI Overview', path: '/ai-overview' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
  { icon: User, label: 'Profile', path: '/profile' },
];
const deskFounder: NavItem[] = [
  { icon: HomeIcon, label: 'For You', path: '/home' },
  { icon: Video, label: 'My Pitch', path: '/my-pitch' },
  { icon: BarChart3, label: 'Insights', path: '/insights' },
  { icon: MessageCircle, label: 'Messages', path: '/chat' },
  { icon: Bookmark, label: 'Saved', path: '/saved' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
  { icon: User, label: 'Profile', path: '/profile' },
];

export function BottomNav() {
  const location = useLocation();
  const { user } = useAuth();
  const isFounder = user?.role === 'founder';
  const mobileItems = isFounder ? mobileFounder : mobileInvestor;
  const deskItems = isFounder ? deskFounder : deskInvestor;

  return (
    <>
      {/* ───────── Desktop left sidebar ───────── */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col gap-1 border-r border-white/[0.06] bg-background px-3 py-6 lg:flex">
        <Link to="/" className="mb-6 flex items-center gap-2 px-3">
          <Rocket className="h-7 w-7 -rotate-45 text-primary" />
          <span className="text-2xl font-bold tracking-tight">FundX</span>
        </Link>

        <nav className="space-y-1">
          {deskItems.map(({ icon: Icon, label, path }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={label}
                to={path}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-4 rounded-xl px-3 py-2.5 text-[15px] font-semibold transition-all',
                  active ? 'bg-white/[0.06] text-foreground' : 'text-foreground/70 hover:bg-white/[0.04] hover:text-foreground',
                )}
              >
                <Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.2 : 1.9} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          to="/investments"
          className="mt-4 flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent px-5 py-3 text-[15px] font-semibold text-primary-foreground shadow-[0_8px_24px_-6px_hsl(var(--primary)/0.6)] transition-transform hover:scale-[1.02]"
        >
          Investments
        </Link>

        <Link to="/profile" className="mt-auto flex items-center gap-3 rounded-2xl px-2 py-2 hover:bg-white/[0.04] transition-colors">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white/[0.05] ring-1 ring-white/10 flex items-center justify-center">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
            ) : (
              <span className="text-sm font-bold text-primary">{user?.name?.charAt(0) || 'U'}</span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">{user?.name || 'Guest'}</div>
            <div className="truncate text-xs capitalize text-muted-foreground">{user?.role || 'visitor'}</div>
          </div>
        </Link>
      </aside>

      {/* ───────── Mobile bottom bar ───────── */}
      <nav className="fixed inset-x-4 bottom-4 z-[60] lg:hidden">
        <div className="mx-auto max-w-lg">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative rounded-full border border-white/[0.1] bg-background/60 px-2 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl"
          >
            <div className="relative flex items-center justify-around">
              {mobileItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    aria-label={item.label}
                    aria-current={isActive ? 'page' : undefined}
                    className="relative flex flex-1 flex-col items-center justify-center gap-0.5 px-2 py-1.5"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/[0.07] ring-1 ring-inset ring-primary/25"
                      />
                    )}
                    <motion.div whileTap={{ scale: 0.88 }} className="relative">
                      <Icon
                        className={cn('h-5 w-5 transition-colors duration-200', isActive ? 'text-primary drop-shadow-[0_0_8px_hsl(var(--primary)/0.6)]' : 'text-white/55')}
                        strokeWidth={isActive ? 2.2 : 1.9}
                      />
                    </motion.div>
                    <span className={cn('relative text-[9px] font-medium tracking-wide transition-colors', isActive ? 'text-foreground' : 'text-white/45')}>
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      </nav>
    </>
  );
}
