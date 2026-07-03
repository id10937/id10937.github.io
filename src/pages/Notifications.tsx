import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Bookmark, MessageCircle, TrendingUp, Sparkles, ArrowLeft } from 'lucide-react';
import { BottomNav } from '@/components/layout/BottomNav';
import { useFeed } from '@/contexts/FeedContext';

const ICONS = { interest: Heart, save: Bookmark, message: MessageCircle, trending: TrendingUp, ai: Sparkles };

export default function Notifications() {
  const { feedItems } = useFeed();
  const sample = feedItems.slice(0, 6);

  const notes = sample.map((s, i) => {
    const types = ['interest', 'save', 'message', 'trending', 'ai', 'interest'] as const;
    const type = types[i % types.length];
    const text: Record<string, string> = {
      interest: `An investor showed interest in ${s.name}`,
      save: `${s.name} was saved to a portfolio`,
      message: `New message about ${s.name}`,
      trending: `${s.name} is trending in ${s.industry}`,
      ai: `AI score updated for ${s.name} — ${s.aiAnalysis?.score ?? 80}/100`,
    };
    const time = ['2m', '18m', '1h', '3h', '1d', '2d'][i];
    return { id: s.id, type, text: text[type], time, thumb: s.thumbnailUrl };
  });

  return (
    <div className="min-h-[100dvh] bg-background pb-28 lg:pl-60">
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-lg items-center gap-3 px-4 h-14">
          <Link to="/home" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/[0.08]">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-[17px] font-semibold tracking-tight">Notifications</h1>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4 py-4">
        <div className="rounded-3xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.08] overflow-hidden divide-y divide-white/[0.06]">
          {notes.map((n, i) => {
            const Icon = ICONS[n.type];
            return (
              <motion.div
                key={n.id + i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={`/startup/${n.id}`} className="flex items-center gap-3 px-4 py-3.5 hover:bg-white/[0.03] transition-colors">
                  <div className="relative shrink-0">
                    <img src={n.thumb} alt="" className="h-11 w-11 rounded-xl object-cover ring-1 ring-white/10" />
                    <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary ring-2 ring-background">
                      <Icon className="h-3 w-3 text-primary-foreground" />
                    </span>
                  </div>
                  <p className="flex-1 min-w-0 text-[14px] text-foreground/90 leading-snug">{n.text}</p>
                  <span className="shrink-0 text-xs text-muted-foreground">{n.time}</span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
