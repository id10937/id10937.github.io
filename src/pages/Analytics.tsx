import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Eye, Heart, Bookmark, MessageCircle, TrendingUp, Users, Clock, ArrowUp, ArrowDown } from 'lucide-react';
import ViewsAreaChart from '@/components/charts/ViewsAreaChart';

const stats = [
  { label: 'Total Views', value: '12.4K', change: '+23%', isPositive: true, icon: Eye },
  { label: 'Likes', value: '1,847', change: '+18%', isPositive: true, icon: Heart },
  { label: 'Saves', value: '423', change: '+12%', isPositive: true, icon: Bookmark },
  { label: 'Interests', value: '156', change: '+45%', isPositive: true, icon: MessageCircle },
];

const recentInvestors = [
  { name: 'Alex Chen', company: 'Sequoia Capital', time: '2 hours ago', action: 'showed interest' },
  { name: 'Sarah Liu', company: 'a16z', time: '5 hours ago', action: 'saved your pitch' },
  { name: 'Michael Park', company: 'Accel', time: '1 day ago', action: 'liked your pitch' },
  { name: 'Emma Wilson', company: 'Lightspeed', time: '2 days ago', action: 'showed interest' },
];

const weeklyData = [
  { day: 'Mon', views: 120 },
  { day: 'Tue', views: 180 },
  { day: 'Wed', views: 240 },
  { day: 'Thu', views: 200 },
  { day: 'Fri', views: 320 },
  { day: 'Sat', views: 280 },
  { day: 'Sun', views: 350 },
];

export default function Analytics() {
  const maxViews = Math.max(...weeklyData.map(d => d.views));

  return (
    <div className="min-h-[100dvh] cosmic-bg pb-28 lg:pl-60">
      <Header title="Analytics" />

      <main className="mx-auto max-w-lg px-4 py-6">
        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-3 mb-6"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-4 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className="h-5 w-5 text-primary" />
                  <span className={`text-xs font-medium flex items-center gap-1 ${stat.isPositive ? 'text-success' : 'text-destructive'}`}>
                    {stat.isPositive ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                    {stat.change}
                  </span>
                </div>
                <div className="font-display tnum text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Weekly Views Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.2)] mb-6"
        >
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Weekly Views
          </h3>
          <ViewsAreaChart data={weeklyData} />
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
        >
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Investor Activity
          </h3>
          <div className="space-y-4">
            {recentInvestors.map((investor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="flex items-center gap-3"
              >
                <div className="h-10 w-10 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center">
                  <span className="text-sm font-semibold text-muted-foreground">
                    {investor.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{investor.name}</span>
                    <span className="text-muted-foreground"> {investor.action}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{investor.company}</p>
                </div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {investor.time}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
}
