import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { 
  Eye, Heart, Bookmark, MessageCircle, TrendingUp, Users, Clock, 
  ArrowUp, ArrowDown, Sparkles, Target, AlertTriangle, CheckCircle2,
  BarChart3, Zap, Lightbulb
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import ViewsAreaChart from '@/components/charts/ViewsAreaChart';

const stats = [
  { label: 'Total Views', value: '12.4K', change: '+23%', isPositive: true, icon: Eye },
  { label: 'Likes', value: '1,847', change: '+18%', isPositive: true, icon: Heart },
  { label: 'Saves', value: '423', change: '+12%', isPositive: true, icon: Bookmark },
  { label: 'Interests', value: '156', change: '+45%', isPositive: true, icon: MessageCircle },
];

const recentInvestors = [
  { name: 'Alex Chen', company: 'Sequoia Capital', time: '2 hours ago', action: 'showed interest', avatar: 'AC' },
  { name: 'Sarah Liu', company: 'a16z', time: '5 hours ago', action: 'saved your pitch', avatar: 'SL' },
  { name: 'Michael Park', company: 'Accel', time: '1 day ago', action: 'liked your pitch', avatar: 'MP' },
  { name: 'Emma Wilson', company: 'Lightspeed', time: '2 days ago', action: 'showed interest', avatar: 'EW' },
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

const aiFeedback = {
  overallScore: 82,
  categories: [
    { name: 'Clarity', score: 85, description: 'Message is clear and compelling' },
    { name: 'Traction', score: 72, description: 'Metrics could be more prominent' },
    { name: 'Market Fit', score: 88, description: 'Strong market opportunity shown' },
    { name: 'Team', score: 78, description: 'Consider highlighting team expertise' },
  ],
  suggestions: [
    'Lead with your strongest traction metric in the first 10 seconds',
    'Add a brief competitive differentiation statement',
    'Include a clear ask at the end of your pitch',
    'Show social proof or notable customers/partners',
  ],
  strengths: [
    'Compelling problem statement that resonates emotionally',
    'Clear and memorable value proposition',
    'Professional video and audio quality',
    'Confident and authentic delivery style',
  ],
  risks: [
    { area: 'Market Size', level: 'low', description: 'Large TAM with clear path to expansion' },
    { area: 'Competition', level: 'medium', description: 'Growing market with several players' },
    { area: 'Scalability', level: 'low', description: 'Tech-enabled model scales efficiently' },
    { area: 'Regulatory', level: 'high', description: 'May face compliance requirements' },
  ],
};

export default function Insights() {
  const maxViews = Math.max(...weeklyData.map(d => d.views));

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-success bg-success/20 border-success/30';
      case 'medium': return 'text-warning bg-warning/20 border-warning/30';
      case 'high': return 'text-destructive bg-destructive/20 border-destructive/30';
      default: return 'text-muted-foreground bg-white/5 border-white/10';
    }
  };

  return (
    <div className="min-h-[100dvh] cosmic-bg pb-28 lg:pl-60">
      <Header title="Insights" />

      <main className="mx-auto max-w-lg px-4 py-6 space-y-6">
        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-3"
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
          className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
        >
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Weekly Views
          </h3>
          <ViewsAreaChart data={weeklyData} />
        </motion.div>

        {/* AI Pitch Feedback */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
        >
          <div className="p-4 border-b border-white/[0.06]">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Pitch Feedback
            </h3>
          </div>

          <div className="p-4 space-y-5">
            {/* Overall Score */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <div className="relative">
                <svg className="h-16 w-16 -rotate-90">
                  <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="none" className="text-white/[0.05]" />
                  <circle
                    cx="32" cy="32" r="28"
                    stroke="currentColor" strokeWidth="6" fill="none"
                    strokeDasharray={175.93}
                    strokeDashoffset={175.93 - (175.93 * aiFeedback.overallScore) / 100}
                    className="text-primary"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display tnum text-lg font-bold text-foreground">{aiFeedback.overallScore}</span>
                </div>
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Pitch Quality Score</p>
                <p className="text-xs text-muted-foreground mt-1">Based on clarity, traction, market fit, and team presentation</p>
              </div>
            </div>

            {/* Category Scores */}
            <div className="space-y-3">
              {aiFeedback.categories.map((category) => (
                <div key={category.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{category.name}</span>
                    <span className="text-xs text-primary font-semibold">{category.score}%</span>
                  </div>
                  <Progress value={category.score} className="h-1.5" />
                  <p className="text-xs text-muted-foreground mt-1">{category.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Suggestions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
        >
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-warning" />
            Suggestions to Improve
          </h3>
          <div className="space-y-3">
            {aiFeedback.suggestions.map((suggestion, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="h-6 w-6 rounded-full bg-warning/20 flex items-center justify-center shrink-0">
                  <Zap className="h-3 w-3 text-warning" />
                </div>
                <p className="text-sm text-white/70">{suggestion}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Strengths */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
        >
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-success" />
            Strengths
          </h3>
          <div className="space-y-2">
            {aiFeedback.strengths.map((strength, index) => (
              <div key={index} className="flex items-start gap-2 text-sm text-white/70">
                <div className="h-1.5 w-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                {strength}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Risk Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
        >
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            Risk Assessment
          </h3>
          <div className="space-y-3">
            {aiFeedback.risks.map((risk, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{risk.area}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{risk.description}</p>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border capitalize ${getRiskColor(risk.level)}`}>
                  {risk.level}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Investor Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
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
                transition={{ delay: 0.8 + index * 0.05 }}
                className="flex items-center gap-3"
              >
                <div className="h-10 w-10 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center">
                  <span className="text-sm font-semibold text-muted-foreground">{investor.avatar}</span>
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
