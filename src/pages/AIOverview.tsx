import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Brain, TrendingUp, AlertTriangle, Star, BarChart3 } from 'lucide-react';
import { useFeed } from '@/contexts/FeedContext';
import { Link } from 'react-router-dom';

export default function AIOverview() {
  const { feedItems } = useFeed();

  // Sort by AI score
  const rankedStartups = [...feedItems]
    .filter(item => item.aiAnalysis)
    .sort((a, b) => (b.aiAnalysis?.score || 0) - (a.aiAnalysis?.score || 0));

  const topStartups = rankedStartups.slice(0, 5);

  return (
    <div className="min-h-[100dvh] cosmic-bg pb-28 lg:pl-60">
      <Header title="AI Overview" />

      <main className="mx-auto max-w-lg px-4 py-6">
        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl gradient-primary p-6 text-primary-foreground mb-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20 backdrop-blur-sm">
              <Brain className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">AI Investment Insights</h1>
              <p className="text-primary-foreground/80 text-sm">Powered by advanced analysis</p>
            </div>
          </div>
          <p className="text-primary-foreground/90 text-sm">
            Our AI analyzes startup fundamentals, market potential, team strength, and traction metrics to provide actionable investment insights.
          </p>
        </motion.div>

        {/* Top Ranked */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Top Ranked Startups
          </h2>

          <div className="space-y-3">
            {topStartups.map((startup, index) => (
              <Link key={startup.id} to={`/startup/${startup.id}`}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card shadow-card hover:shadow-lg transition-shadow"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-accent text-primary-foreground font-bold">
                    {index + 1}
                  </div>
                  <img
                    src={startup.thumbnailUrl}
                    alt={startup.name}
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">{startup.name}</h3>
                    <p className="text-sm text-muted-foreground">{startup.industry} • {startup.stage}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-display tnum text-xl font-bold text-electric">{startup.aiAnalysis?.score}</div>
                    <div className="text-xs text-muted-foreground">AI Score</div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Insights Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 grid grid-cols-2 gap-4"
        >
          <div className="rounded-xl bg-card p-4 shadow-card">
            <div className="flex items-center gap-2 mb-2">
              <Star className="h-5 w-5 text-warning" />
              <span className="font-semibold text-foreground">Avg Score</span>
            </div>
            <div className="text-2xl font-bold gradient-text">
              {Math.round(rankedStartups.reduce((acc, s) => acc + (s.aiAnalysis?.score || 0), 0) / rankedStartups.length)}
            </div>
          </div>
          <div className="rounded-xl bg-card p-4 shadow-card">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="h-5 w-5 text-success" />
              <span className="font-semibold text-foreground">Analyzed</span>
            </div>
            <div className="text-2xl font-bold gradient-text">{rankedStartups.length}</div>
          </div>
        </motion.div>

        {/* Investment Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 rounded-xl bg-card p-5 shadow-card"
        >
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            Key Observations
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              HealthTech and FinTech sectors show strongest growth potential this quarter
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Series A startups with 50K+ users demonstrate 3x better outcomes
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              AI-focused startups command 40% higher valuations on average
            </li>
          </ul>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
}
