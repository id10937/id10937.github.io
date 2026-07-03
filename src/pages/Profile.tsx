import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  User, Mail, Shield, LogOut, Settings, ChevronRight, Sparkles,
  Bell, Lock, TrendingUp, Bookmark, Eye, Edit2,
  MapPin, Users, Video, ExternalLink,
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { BottomNav } from '@/components/layout/BottomNav';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useAuth } from '@/contexts/AuthContext';
import { useFeed } from '@/contexts/FeedContext';

const industries = ['FinTech', 'HealthTech', 'AI', 'CleanTech', 'EdTech', 'E-commerce'];
const stages = ['Pre-seed', 'Seed', 'Series A', 'Series B'];

/* Exact deployed component classes (investfundx.lovable.app) */
const PCARD =
  'rounded-3xl overflow-hidden bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6),0_0_40px_-10px_hsl(var(--primary)/0.15),inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:border-primary/30';
const SECTION_TITLE = 'text-[15px] font-semibold leading-snug tracking-tight text-foreground flex items-center gap-2';
const PILL_ON = 'px-3.5 h-10 rounded-full text-sm font-medium transition-all bg-primary text-primary-foreground';
const PILL_OFF =
  'px-3.5 h-10 rounded-full text-sm font-medium transition-all bg-white/[0.05] text-foreground/80 border border-white/[0.08] hover:bg-white/[0.1]';

// Mock founder's startup data
const founderStartup = {
  name: 'TechVenture',
  description:
    'AI-powered platform revolutionizing how startups connect with investors through smart matching algorithms',
  industry: 'AI',
  stage: 'Seed',
  location: 'Cairo, Egypt',
  thumbnailUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=600&fit=crop',
  stats: { views: '12.4K', likes: '1.8K', saves: '423', interests: '156' },
  team: [
    { name: 'You', role: 'CEO & Founder' },
    { name: 'Alex Kim', role: 'CTO' },
  ],
};

export default function Profile() {
  const { user, logout } = useAuth();
  const { savedItems } = useFeed();
  const navigate = useNavigate();

  const [selectedIndustries, setSelectedIndustries] = useState<string[]>(['FinTech', 'AI', 'HealthTech']);
  const [selectedStages, setSelectedStages] = useState<string[]>(['Seed', 'Series A']);
  const [notifications, setNotifications] = useState({
    newMatches: true,
    startupUpdates: true,
    trending: false,
  });

  useEffect(() => {
    if (!user) navigate('/auth');
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleIndustry = (industry: string) =>
    setSelectedIndustries((prev) =>
      prev.includes(industry) ? prev.filter((i) => i !== industry) : [...prev, industry],
    );

  const toggleStage = (stage: string) =>
    setSelectedStages((prev) =>
      prev.includes(stage) ? prev.filter((s) => s !== stage) : [...prev, stage],
    );

  if (!user) return null;

  /* ───────────────────────── Founder Profile ───────────────────────── */
  if (user.role === 'founder') {
    return (
      <div className="min-h-[100dvh] bg-background pb-28 lg:pl-60">
        <Header title="Startup" />

        <main className="mx-auto max-w-lg px-4 py-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            {/* Startup Header Card */}
            <div className={PCARD}>
              <div className="p-5">
                <div className="flex items-start gap-4">
                  <img
                    src={founderStartup.thumbnailUrl}
                    alt={founderStartup.name}
                    className="h-16 w-16 rounded-2xl object-cover ring-1 ring-white/10 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h1 className="font-semibold text-[17px] text-foreground leading-tight truncate tracking-tight">
                        {founderStartup.name}
                      </h1>
                      <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] shrink-0 fill-primary">
                        <path d="M12 2l2.39 1.73 2.95-.21.97 2.79 2.46 1.65-1.04 2.77 1.04 2.77-2.46 1.65-.97 2.79-2.95-.21L12 22l-2.39-1.73-2.95.21-.97-2.79L3.23 16l1.04-2.77L3.23 10.46l2.46-1.65.97-2.79 2.95.21L12 2z" />
                        <path d="M10.6 14.6l-2.6-2.6 1.4-1.4 1.2 1.2 3.8-3.8 1.4 1.4-5.2 5.2z" className="fill-background" />
                      </svg>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-primary/15 text-primary border border-primary/25">
                        {founderStartup.industry}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/[0.05] text-foreground/70 border border-white/[0.1]">
                        {founderStartup.stage}
                      </span>
                    </div>
                    <p className="text-[13px] text-muted-foreground mt-1.5 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {founderStartup.location}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[14px] text-muted-foreground leading-snug">{founderStartup.description}</p>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/[0.06]">
                  {[
                    ['Views', founderStartup.stats.views],
                    ['Likes', founderStartup.stats.likes],
                    ['Saves', founderStartup.stats.saves],
                    ['Interests', founderStartup.stats.interests],
                  ].map(([label, value]) => (
                    <div key={label} className="text-center">
                      <p className="tnum text-lg font-bold text-foreground tracking-tight">{value}</p>
                      <p className="text-[11px] text-muted-foreground">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className={PCARD}>
              <div className="divide-y divide-white/[0.06]">
                {[
                  { to: '/my-pitch', icon: Video, title: 'Edit Pitch', sub: 'Update video, description, details' },
                  { to: '/insights', icon: TrendingUp, title: 'View Insights', sub: 'Analytics, AI feedback, suggestions' },
                  { to: '/startup/1', icon: ExternalLink, title: 'View Public Profile', sub: 'See how investors see your startup' },
                ].map(({ to, icon: Icon, title, sub }) => (
                  <Link key={to} to={to} className="w-full flex items-center gap-4 px-4 py-3.5 hover:bg-white/[0.03] transition-colors">
                    <div className="h-10 w-10 rounded-xl bg-primary/15 ring-1 ring-primary/25 flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[14px] text-foreground">{title}</p>
                      <p className="text-[12px] text-muted-foreground">{sub}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Team */}
            <div className={PCARD}>
              <div className="px-4 pt-4 pb-3 border-b border-white/[0.06]">
                <h2 className={SECTION_TITLE}>
                  <Users className="h-4 w-4 text-primary" />
                  Team
                </h2>
              </div>
              <div className="p-4 space-y-3">
                {founderStartup.team.map((member, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-white/[0.05] ring-1 ring-white/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-semibold text-foreground/80">
                        {member.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[14px] text-foreground truncate">{member.name}</p>
                      <p className="text-[12px] text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                ))}
                <button className="w-full h-10 rounded-full text-sm font-medium text-primary hover:bg-white/[0.04] transition-colors mt-1">
                  + Add Team Member
                </button>
              </div>
            </div>

            {/* Account */}
            <div className={PCARD}>
              <div className="px-4 pt-4 pb-3 border-b border-white/[0.06]">
                <h2 className={SECTION_TITLE}>
                  <User className="h-4 w-4 text-primary" />
                  Account
                </h2>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-[14px] text-foreground/80">{user.email}</span>
                </div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-success/15 text-success border border-success/25 capitalize">
                  <Sparkles className="mr-1 h-3 w-3" />
                  {user.role}
                </span>
              </div>
            </div>

            {/* Notifications */}
            <div className={PCARD}>
              <div className="px-4 pt-4 pb-3 border-b border-white/[0.06]">
                <h2 className={SECTION_TITLE}>
                  <Bell className="h-4 w-4 text-primary" />
                  Notifications
                </h2>
              </div>
              <div className="divide-y divide-white/[0.06]">
                <div className="flex items-center justify-between px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="font-semibold text-[14px] text-foreground">Investor Interest</p>
                    <p className="text-[12px] text-muted-foreground">When investors show interest</p>
                  </div>
                  <Switch checked={notifications.newMatches} onCheckedChange={(c) => setNotifications((p) => ({ ...p, newMatches: c }))} />
                </div>
                <div className="flex items-center justify-between px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="font-semibold text-[14px] text-foreground">Weekly Reports</p>
                    <p className="text-[12px] text-muted-foreground">Analytics and insights summary</p>
                  </div>
                  <Switch checked={notifications.startupUpdates} onCheckedChange={(c) => setNotifications((p) => ({ ...p, startupUpdates: c }))} />
                </div>
              </div>
            </div>

            {/* Logout */}
            <Button
              variant="outline"
              className="w-full h-11 rounded-full border-destructive/30 text-destructive hover:bg-destructive/10 hover:border-destructive/50"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </motion.div>
        </main>

        <BottomNav />
      </div>
    );
  }

  /* ───────────────────────── Investor Profile ───────────────────────── */
  return (
    <div className="min-h-[100dvh] bg-background pb-28 lg:pl-60">
      <Header title="Profile" />

      <main className="mx-auto max-w-lg px-4 py-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          {/* Profile Header Card */}
          <div className={PCARD}>
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="relative shrink-0">
                  <div className="h-16 w-16 rounded-2xl bg-white/[0.05] ring-1 ring-white/10 flex items-center justify-center overflow-hidden">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-2xl font-bold text-primary">{user.name?.charAt(0).toUpperCase() || 'U'}</span>
                    )}
                  </div>
                  <button className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-primary flex items-center justify-center ring-2 ring-background">
                    <Edit2 className="h-3.5 w-3.5 text-primary-foreground" />
                  </button>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h1 className="font-semibold text-[17px] text-foreground leading-tight truncate tracking-tight">{user.name}</h1>
                    {user.verified && (
                      <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] shrink-0 fill-primary">
                        <path d="M12 2l2.39 1.73 2.95-.21.97 2.79 2.46 1.65-1.04 2.77 1.04 2.77-2.46 1.65-.97 2.79-2.95-.21L12 22l-2.39-1.73-2.95.21-.97-2.79L3.23 16l1.04-2.77L3.23 10.46l2.46-1.65.97-2.79 2.95.21L12 2z" />
                        <path d="M10.6 14.6l-2.6-2.6 1.4-1.4 1.2 1.2 3.8-3.8 1.4 1.4-5.2 5.2z" className="fill-background" />
                      </svg>
                    )}
                  </div>
                  <p className="text-[13px] text-muted-foreground truncate">{user.email}</p>
                  <p className="text-[13px] text-foreground/60 mt-0.5">Angel Investor • Cairo, Egypt</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-primary/15 text-primary border border-primary/25 capitalize">
                      <Sparkles className="mr-1 h-3 w-3" />
                      {user.role}
                    </span>
                    {user.verified && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-success/15 text-success border border-success/25">
                        <Shield className="mr-1 h-3 w-3" />
                        Verified Investor
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/[0.06]">
                <p className="text-[14px] text-muted-foreground leading-snug">
                  Passionate about backing early-stage startups in AI, FinTech, and HealthTech. Looking for
                  founders with bold visions and strong execution capabilities.
                </p>
              </div>
            </div>
          </div>

          {/* Investment Preferences */}
          <div className={PCARD}>
            <div className="px-4 pt-4 pb-3 border-b border-white/[0.06]">
              <h2 className={SECTION_TITLE}>
                <TrendingUp className="h-4 w-4 text-primary" />
                Investment Preferences
              </h2>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <p className="text-[12px] text-muted-foreground mb-2">Industries of Interest</p>
                <div className="flex flex-wrap gap-2">
                  {industries.map((industry) => (
                    <button key={industry} onClick={() => toggleIndustry(industry)} className={selectedIndustries.includes(industry) ? PILL_ON : PILL_OFF}>
                      {industry}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[12px] text-muted-foreground mb-2">Funding Stage Preference</p>
                <div className="flex flex-wrap gap-2">
                  {stages.map((stage) => (
                    <button key={stage} onClick={() => toggleStage(stage)} className={selectedStages.includes(stage) ? PILL_ON : PILL_OFF}>
                      {stage}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Interested Startups */}
          <div className={PCARD}>
            <div className="px-4 pt-4 pb-3 border-b border-white/[0.06] flex items-center justify-between">
              <h2 className={SECTION_TITLE}>
                <Bookmark className="h-4 w-4 text-primary" />
                Interested Startups
              </h2>
              <Link to="/saved">
                <Button variant="ghost" size="sm" className="text-[12px] text-primary h-8">
                  View All
                  <ChevronRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
            <div className="p-4">
              {savedItems.length > 0 ? (
                <div className="space-y-2.5">
                  {savedItems.slice(0, 3).map((item) => (
                    <Link key={item.id} to={`/startup/${item.id}`} className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                      <img src={item.thumbnailUrl} alt={item.name} className="h-12 w-12 rounded-xl object-cover ring-1 ring-white/10" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[14px] text-foreground truncate tracking-tight">{item.name}</p>
                        <p className="text-[12px] text-muted-foreground">{item.industry} • {item.stage}</p>
                      </div>
                      <div className="flex items-center gap-1 text-[12px] text-primary">
                        <Eye className="h-3 w-3" />
                        View
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <div className="h-12 w-12 rounded-full bg-white/[0.04] flex items-center justify-center mx-auto mb-3">
                    <Bookmark className="h-6 w-6 text-white/30" />
                  </div>
                  <p className="text-[14px] text-muted-foreground">No saved startups yet</p>
                  <p className="text-[12px] text-white/40 mt-1">Save startups to track them here</p>
                </div>
              )}
            </div>
          </div>

          {/* Notifications */}
          <div className={PCARD}>
            <div className="px-4 pt-4 pb-3 border-b border-white/[0.06]">
              <h2 className={SECTION_TITLE}>
                <Bell className="h-4 w-4 text-primary" />
                Notifications
              </h2>
            </div>
            <div className="divide-y divide-white/[0.06]">
              {[
                ['New Matching Startups', 'Get notified when new startups match your interests', 'newMatches'],
                ['Startup Updates', "Updates from startups you've saved", 'startupUpdates'],
                ['Trending Startups', 'Weekly digest of trending pitches', 'trending'],
              ].map(([title, sub, key]) => (
                <div key={key} className="flex items-center justify-between px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="font-semibold text-[14px] text-foreground">{title}</p>
                    <p className="text-[12px] text-muted-foreground">{sub}</p>
                  </div>
                  <Switch
                    checked={notifications[key as keyof typeof notifications]}
                    onCheckedChange={(c) => setNotifications((p) => ({ ...p, [key as string]: c }))}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Privacy & Settings */}
          <div className={PCARD}>
            <div className="px-4 pt-4 pb-3 border-b border-white/[0.06]">
              <h2 className={SECTION_TITLE}>
                <Lock className="h-4 w-4 text-primary" />
                Privacy & Settings
              </h2>
            </div>
            <div className="divide-y divide-white/[0.06]">
              {[
                { icon: Eye, title: 'Profile Visibility', sub: 'Control who can see your profile' },
                { icon: Settings, title: 'Account Settings', sub: 'Email, password, and security' },
              ].map(({ icon: Icon, title, sub }) => (
                <button key={title} className="w-full flex items-center gap-4 px-4 py-3.5 hover:bg-white/[0.03] transition-colors text-left">
                  <div className="h-10 w-10 rounded-xl bg-white/[0.05] ring-1 ring-white/10 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[14px] text-foreground">{title}</p>
                    <p className="text-[12px] text-muted-foreground">{sub}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>

          {/* Logout */}
          <Button
            variant="outline"
            className="w-full h-11 rounded-full border-destructive/30 text-destructive hover:bg-destructive/10 hover:border-destructive/50"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
}
