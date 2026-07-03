import { useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';

/* ----------------------------------------------------------------------------
   The rocket flies a tilted elliptical orbit around a rotating globe, driven
   entirely by scroll progress through the section. Depth is faked by scaling
   and re-stacking the rocket as it passes in front of / behind the planet.
---------------------------------------------------------------------------- */

const ORBITS = 2.4; // how many times the rocket loops the globe across the section
const START = -Math.PI / 2; // begin at the top of the orbit

interface Milestone {
  t: number; // scroll progress where this beat peaks
  pos: string; // tailwind position around the globe
  kicker: string;
  title: string;
  body: string;
}

const MILESTONES: Milestone[] = [
  {
    t: 0.16,
    pos: 'top-[8%] left-[4%] md:left-[8%] text-left',
    kicker: '01 — Discover',
    title: 'Sixty-second pitches',
    body: 'Swipe a feed of founder videos. Signal over noise, no warm intro required.',
  },
  {
    t: 0.42,
    pos: 'top-[14%] right-[4%] md:right-[8%] text-right',
    kicker: '02 — Analyze',
    title: 'Diligence on tap',
    body: 'Traction, team, and risk surfaced the moment a pitch lands in front of you.',
  },
  {
    t: 0.68,
    pos: 'bottom-[16%] left-[4%] md:left-[8%] text-left',
    kicker: '03 — Connect',
    title: 'Skip the cold email',
    body: 'Tap interested and open a line straight to the founder. Both sides opt in.',
  },
  {
    t: 0.92,
    pos: 'bottom-[8%] right-[4%] md:right-[8%] text-right',
    kicker: '04 — Fund',
    title: 'Move at founder speed',
    body: 'Track conversations to term sheet without leaving the orbit.',
  },
];

/** Smooth opacity/translate for a milestone as the rocket sweeps past its beat. */
function useBeat(progress: MotionValue<number>, t: number) {
  const span = 0.13;
  const opacity = useTransform(
    progress,
    [t - span, t - span * 0.4, t + span * 0.4, t + span],
    [0, 1, 1, 0],
  );
  const y = useTransform(
    progress,
    [t - span, t, t + span],
    [28, 0, -28],
  );
  return { opacity, y };
}

function MilestoneCard({
  progress,
  m,
}: {
  progress: MotionValue<number>;
  m: Milestone;
}) {
  const { opacity, y } = useBeat(progress, m.t);
  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute z-40 max-w-[15rem] sm:max-w-[17rem] ${m.pos}`}
    >
      <p className="font-display text-xs font-medium uppercase tracking-[0.22em] text-[#cecafb]">
        {m.kicker}
      </p>
      <h3 className="font-display mt-2 text-xl font-semibold text-foreground sm:text-2xl">
        {m.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-white/55">{m.body}</p>
    </motion.div>
  );
}

function Rocket() {
  return (
    <svg width="56" height="84" viewBox="0 0 56 84" fill="none" aria-hidden="true">
      {/* exhaust flame (points down, opposite the nose) */}
      <g className="flame">
        <path
          d="M28 62 C20 70 22 80 28 84 C34 80 36 70 28 62 Z"
          fill="url(#flameOuter)"
        />
        <path
          d="M28 64 C23 70 24 77 28 80 C32 77 33 70 28 64 Z"
          fill="url(#flameInner)"
        />
      </g>

      {/* body */}
      <path
        d="M28 2 C40 14 44 30 44 44 C44 52 40 58 28 62 C16 58 12 52 12 44 C12 30 16 14 28 2 Z"
        fill="url(#bodyGrad)"
        stroke="hsl(210 40% 98% / 0.85)"
        strokeWidth="1.2"
      />
      {/* window */}
      <circle cx="28" cy="30" r="7" fill="hsl(0 0% 6%)" stroke="#cecafb" strokeWidth="1.5" />
      <circle cx="28" cy="30" r="3.2" fill="#cecafb" />
      {/* fins */}
      <path d="M12 44 C6 50 4 58 8 62 L12 56 Z" fill="url(#finGrad)" />
      <path d="M44 44 C50 50 52 58 48 62 L44 56 Z" fill="url(#finGrad)" />
      {/* nose tip highlight */}
      <path d="M28 2 C33 7 36 15 37 22 C33 12 30 7 28 4 Z" fill="hsl(210 40% 98% / 0.5)" />

      <defs>
        <linearGradient id="bodyGrad" x1="12" y1="2" x2="44" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f5f8ff" />
          <stop offset="0.5" stopColor="#cdd9ef" />
          <stop offset="1" stopColor="#8fa6cc" />
        </linearGradient>
        <linearGradient id="finGrad" x1="0" y1="44" x2="0" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#cecafb" />
          <stop offset="1" stopColor="#9a92d0" />
        </linearGradient>
        <linearGradient id="flameOuter" x1="28" y1="62" x2="28" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="hsl(24 95% 60%)" />
          <stop offset="1" stopColor="hsl(24 95% 60% / 0)" />
        </linearGradient>
        <linearGradient id="flameInner" x1="28" y1="64" x2="28" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff6e0" />
          <stop offset="1" stopColor="hsl(38 95% 62% / 0)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Globe() {
  return (
    <div className="relative h-[44vw] max-h-[420px] min-h-[220px] w-[44vw] min-w-[220px] max-w-[420px]">
      {/* atmosphere bloom */}
      <div className="absolute -inset-10 rounded-full bg-white/5 blur-3xl" />
      {/* sphere */}
      <div className="absolute inset-0 overflow-hidden rounded-full ring-1 ring-white/15 shadow-[0_0_80px_-10px_hsl(0_0%_0%/0.8)]">
        {/* base shading */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(120% 120% at 28% 22%, hsl(0 0% 18%) 0%, hsl(0 0% 9%) 45%, hsl(0 0% 3%) 78%)',
          }}
        />
        {/* rotating lat/long grid */}
        <div className="globe-grid absolute inset-0 rounded-full opacity-70" />
        {/* terminator / shadow on the far side */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(120% 120% at 72% 78%, transparent 40%, hsl(0 0% 0% / 0.9) 100%)',
          }}
        />
        {/* specular highlight */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(28% 24% at 30% 24%, hsl(0 0% 92% / 0.35) 0%, transparent 70%)',
          }}
        />
      </div>
      {/* crisp atmosphere rim */}
      <div className="pointer-events-none absolute -inset-px rounded-full ring-1 ring-inset ring-[#cecafb]/20" />
    </div>
  );
}

export default function RocketGlobe() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const geom = useRef({ rx: 320, ry: 132 });
  const [, force] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // soften the scroll so the rocket coasts rather than snaps to the wheel
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  useLayoutEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const rx = Math.min(w * 0.34, 360);
      geom.current = { rx, ry: rx * 0.42 };
      force((n) => n + 1); // re-evaluate transforms with fresh geometry
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const angle = (t: number) => START + t * ORBITS * Math.PI * 2;

  const x = useTransform(p, (t) => Math.cos(angle(t)) * geom.current.rx);
  const y = useTransform(p, (t) => Math.sin(angle(t)) * geom.current.ry);
  const rotate = useTransform(p, (t) => {
    const a = angle(t);
    const vx = -Math.sin(a) * geom.current.rx;
    const vy = Math.cos(a) * geom.current.ry;
    return (Math.atan2(vy, vx) * 180) / Math.PI + 90;
  });
  const scale = useTransform(p, (t) => {
    const depth = Math.sin(angle(t)); // +1 front (bottom), -1 behind (top)
    return 0.6 + ((depth + 1) / 2) * 0.55;
  });
  const zIndex = useTransform(p, (t) => (Math.sin(angle(t)) < 0 ? 5 : 30));
  const rocketGlow = useTransform(scale, [0.6, 1.15], [0.35, 0.9]);

  // overall launch-progress bar
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // gentle parallax drift of the whole rig as you enter/leave
  const rigY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: reduced ? 'auto' : '340vh' }}
      aria-label="How FundX works"
    >
      <div className="sticky top-0 flex h-[100dvh] items-center justify-center overflow-hidden">
        {/* orbit ring */}
        <svg
          className="pointer-events-none absolute z-0"
          width="100%"
          height="100%"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <ellipse
            cx="500"
            cy="500"
            rx="430"
            ry="190"
            fill="none"
            stroke="hsl(0 0% 100% / 0.15)"
            strokeWidth="1.5"
            strokeDasharray="3 9"
          />
        </svg>

        <motion.div
          style={{ y: reduced ? 0 : rigY }}
          className="relative flex items-center justify-center"
        >
          <div className="relative z-10">
            <Globe />
          </div>

          {/* rocket orbiting layer — origin pinned to globe centre */}
          {!reduced && (
            <motion.div style={{ zIndex }} className="absolute left-1/2 top-1/2">
              <motion.div style={{ x, y, rotate, scale }}>
                <motion.div
                  style={{ opacity: rocketGlow }}
                  className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cecafb]/20 blur-2xl"
                />
                <div className="-translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_18px_hsl(263_48%_82%/0.5)]">
                  <Rocket />
                </div>
              </motion.div>
            </motion.div>
          )}
        </motion.div>

        {MILESTONES.map((m) => (
          <MilestoneCard key={m.title} progress={p} m={m} />
        ))}

        {/* launch progress */}
        <div className="absolute bottom-8 left-1/2 z-40 w-44 -translate-x-1/2">
          <div className="flex items-center justify-between pb-2 font-display text-[10px] uppercase tracking-[0.22em] text-white/40">
            <span>Launch</span>
            <span>Orbit</span>
          </div>
          <div className="h-px w-full bg-white/10">
            <motion.div
              style={{ scaleX: barScale }}
              className="h-px w-full origin-left bg-[#cecafb]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
