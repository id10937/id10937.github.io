import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Wallet, Sparkles, Brain } from 'lucide-react';
import { BottomNav } from '@/components/layout/BottomNav';
import { useFeed } from '@/contexts/FeedContext';

export default function Investments() {
  const { feedItems, savedItems } = useFeed();

  // Portfolio = saved + interested; fall back to top AI-ranked as a watchlist.
  const tracked = feedItems.filter((s) => s.isSaved || s.isInterested);
  const portfolio = tracked.length
    ? tracked
    : [...feedItems].sort((a, b) => (b.aiAnalysis?.score || 0) - (a.aiAnalysis?.score || 0)).slice(0, 5);

  const committed = portfolio.reduce((sum, s) => sum + Math.round(s.raisedAmount * 0.04), 0);
  const avgScore = Math.round(
    portfolio.reduce((sum, s) => sum + (s.aiAnalysis?.score || 0), 0) / Math.max(portfolio.length, 1),
  );

  const fmt = (n: number) => (n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(1)}M` : `$${(n / 1000).toFixed(0)}K`);

  const stats = [
    { label: 'Committed', value: fmt(committed), icon: Wallet },
    { label: 'Positions', value: String(portfolio.length), icon: TrendingUp },
    { label: 'Avg AI Score', value: String(avgScore), icon: Brain },
  ];

  return (
    <div className="min-h-[100dvh] bg-background pb-28 lg:pl-60">
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-lg items-center gap-3 px-4 h-14">
          <Link to="/home" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/[0.08]">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-[17px] font-semibold tracking-tight">Investments</h1>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4 py-4 space-y-4">
        {/* Summary */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-3 gap-3">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.08] p-4">
              <Icon className="h-5 w-5 text-primary" />
              <p className="tnum mt-2 text-xl font-bold tracking-tight">{value}</p>
              <p className="text-[11px] text-muted-foreground">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* Portfolio list */}
        <div className="rounded-3xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.08] overflow-hidden">
          <div className="px-4 pt-4 pb-3 border-b border-white/[0.06] flex items-center justify-between">
            <h2 className="text-[15px] font-semibold tracking-tight flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              {tracked.length ? 'Your portfolio' : 'Recommended watchlist'}
            </h2>
            <Link to="/ai-overview" className="text-[12px] text-primary hover:underline">AI insights</Link>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {portfolio.map((s, i) => {
              const pct = Math.min(100, Math.round((s.raisedAmount / s.fundingGoal) * 100));
              return (
                <motion.div key={s.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link to={`/startup/${s.id}`} className="flex items-center gap-3 px-4 py-3.5 hover:bg-white/[0.03] transition-colors">
                    <img src={s.thumbnailUrl} alt={s.name} className="h-11 w-11 rounded-xl object-cover ring-1 ring-white/10 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-[14px] truncate tracking-tight">{s.name}</p>
                        {s.aiAnalysis?.score != null && (
                          <span className="shrink-0 rounded-full bg-primary/15 text-primary border border-primary/25 px-2 py-0.5 text-[11px] font-semibold tnum">
                            {s.aiAnalysis.score}
                          </span>
                        )}
                      </div>
                      <p className="text-[12px] text-muted-foreground truncate">{s.industry} · {s.stage}</p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-[11px] text-muted-foreground tnum shrink-0">{pct}%</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
