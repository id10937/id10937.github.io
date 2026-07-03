import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Starfield from '@/components/landing/Starfield';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404: route not found:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden cosmic-bg px-6 text-center">
      <Starfield />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/15 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] ring-1 ring-white/[0.1]">
          <Compass className="h-7 w-7 text-electric" strokeWidth={1.75} />
        </div>
        <p className="font-display text-7xl font-bold tracking-tight text-foreground sm:text-8xl">404</p>
        <h1 className="font-display mt-3 text-2xl font-semibold text-foreground">
          This page drifted off course
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm text-white/55">
          The link is broken or the page moved. Let's get you back to the feed.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/home" className="w-full sm:w-auto">
            <Button size="lg" className="gradient-accent group w-full rounded-full sm:w-auto">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to home
            </Button>
          </Link>
          <Link to="/" className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              className="w-full rounded-full border-white/10 bg-white/[0.03] hover:bg-white/[0.07] sm:w-auto"
            >
              Go to landing
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
