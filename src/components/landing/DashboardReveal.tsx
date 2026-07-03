import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';

/* ---------- chart geometry ---------- */
const SERIES = [0.16, 0.21, 0.19, 0.29, 0.34, 0.3, 0.43, 0.5, 0.46, 0.61, 0.67, 0.74, 0.88];
const VB_W = 640;
const VB_H = 240;
const PAD_X = 18;
const PAD_T = 22;
const PAD_B = 26;

function points() {
  const n = SERIES.length;
  const innerW = VB_W - PAD_X * 2;
  const innerH = VB_H - PAD_T - PAD_B;
  return SERIES.map((v, i) => ({
    x: PAD_X + (i * innerW) / (n - 1),
    y: PAD_T + innerH - v * innerH,
  }));
}

function smoothLine(pts: { x: number; y: number }[]) {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const mx = (p0.x + p1.x) / 2;
    d += ` C ${mx} ${p0.y}, ${mx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

const PTS = points();
const LINE_D = smoothLine(PTS);
const AREA_D = `${LINE_D} L ${PTS[PTS.length - 1].x} ${VB_H - PAD_B} L ${PTS[0].x} ${VB_H - PAD_B} Z`;
const LAST = PTS[PTS.length - 1];

/* ---------- count-up bound to scroll ---------- */
function useNum(p: MotionValue<number>, range: [number, number], to: number, fmt: (n: number) => string) {
  const v = useTransform(p, range, [0, to], { clamp: true });
  return useTransform(v, fmt);
}

const ALLOC = [
  { label: 'Equities', pct: 42, tone: 'hsl(222 66% 60%)' },
  { label: 'Crypto', pct: 23, tone: 'hsl(224 60% 48%)' },
  { label: 'Bonds', pct: 18, tone: 'hsl(210 28% 56%)' },
  { label: 'Cash', pct: 17, tone: 'hsl(0 0% 64%)' },
];

const TXNS = [
  { name: 'Aster Ventures', note: 'Buy · 320 sh', amt: '+$12,400', up: true },
  { name: 'Northwind ETF', note: 'Sell · 84 sh', amt: '-$3,180', up: false },
  { name: 'Meridian Fund', note: 'Buy · 150 sh', amt: '+$8,250', up: true },
  { name: 'Tideline', note: 'Dividend', amt: '+$412', up: true },
];

function AllocBar({ p, a, index }: { p: MotionValue<number>; a: (typeof ALLOC)[number]; index: number }) {
  const reduced = useReducedMotion();
  const at = 0.28 + index * 0.06;
  const grow = useTransform(p, [at, at + 0.18], [0, 1], { clamp: true });
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[11px]">
        <span className="text-white/60">{a.label}</span>
        <span className="tnum text-white/40">{a.pct}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          style={{
            scaleX: reduced ? a.pct / 100 : grow,
            transformOrigin: 'left',
            width: `${a.pct}%`,
            background: a.tone,
          }}
          className="h-full rounded-full"
        />
      </div>
    </div>
  );
}

function TxnRow({ p, t, index }: { p: MotionValue<number>; t: (typeof TXNS)[number]; index: number }) {
  const reduced = useReducedMotion();
  const at = 0.54 + index * 0.05;
  const o = useTransform(p, [at, at + 0.1], [0, 1], { clamp: true });
  const x = useTransform(p, [at, at + 0.1], [12, 0], { clamp: true });
  return (
    <motion.div
      style={{ opacity: reduced ? 1 : o, x: reduced ? 0 : x }}
      className="flex items-center gap-3 rounded-lg px-2 py-1.5"
    >
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
          t.up ? 'bg-emerald-400/10 text-emerald-300' : 'bg-rose-400/10 text-rose-300'
        }`}
      >
        {t.up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display truncate text-xs font-medium text-foreground">{t.name}</p>
        <p className="truncate text-[10px] text-white/40">{t.note}</p>
      </div>
      <span className={`tnum text-xs font-semibold ${t.up ? 'text-emerald-300' : 'text-rose-300'}`}>
        {t.amt}
      </span>
    </motion.div>
  );
}

function Panel({
  p,
  at,
  className = '',
  children,
}: {
  p: MotionValue<number>;
  at: number;
  className?: string;
  children: React.ReactNode;
}) {
  const opacity = useTransform(p, [at, at + 0.12], [0, 1], { clamp: true });
  const y = useTransform(p, [at, at + 0.12], [26, 0], { clamp: true });
  const scale = useTransform(p, [at, at + 0.12], [0.97, 1], { clamp: true });
  return (
    <motion.div style={{ opacity, y, scale }} className={className}>
      {children}
    </motion.div>
  );
}

export default function DashboardReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 26, mass: 0.4 });

  const balance = useNum(p, [0.06, 0.5], 184260, (n) => `$${Math.round(n).toLocaleString()}`);
  const today = useNum(p, [0.12, 0.55], 2847, (n) => `+$${Math.round(n).toLocaleString()}`);
  const ret = useNum(p, [0.12, 0.55], 12.4, (n) => `+${n.toFixed(1)}%`);

  const draw = useTransform(p, [0.2, 0.78], [0, 1], { clamp: true });
  const areaOpacity = useTransform(p, [0.3, 0.7], [0, 1], { clamp: true });
  const dotOpacity = useTransform(p, [0.72, 0.82], [0, 1], { clamp: true });

  // frame assembles, then drifts up slightly as you leave
  const frameY = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [60, 0, 0, -50]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

  return (
    <section
      ref={ref}
      aria-label="The FundX terminal"
      style={{ height: reduced ? 'auto' : '280vh' }}
      className="relative"
    >
      <div className="sticky top-0 flex h-[100dvh] items-center overflow-hidden px-5">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-[11px] font-medium uppercase tracking-[0.28em] text-white/40">
                The terminal
              </p>
              <h2 className="font-display mt-3 max-w-xl text-balance text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
                Every position, drawn the moment it moves
              </h2>
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 sm:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs text-white/55">Live</span>
            </div>
          </div>

          <motion.div
            style={{ y: reduced ? 0 : frameY, opacity: reduced ? 1 : frameOpacity }}
            className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[linear-gradient(180deg,hsl(222_38%_9%/0.9),hsl(222_44%_6%/0.92))] shadow-[0_40px_120px_-40px_hsl(224_64%_26%/0.5)] backdrop-blur-2xl"
          >
            {/* window chrome */}
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="ml-3 font-display text-xs font-medium text-white/45">
                fundx · portfolio
              </span>
              <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] text-white/40">
                <Activity className="h-3 w-3" /> updated 4s ago
              </span>
            </div>

            <div className="grid gap-px bg-white/[0.05] lg:grid-cols-[1.6fr_1fr]">
              {/* left: balance + chart */}
              <div className="bg-[hsl(222_44%_6%/0.6)] p-6">
                <Panel p={p} at={0.04} className="flex items-baseline justify-between">
                  <div>
                    <p className="text-xs text-white/45">Total balance</p>
                    <motion.p className="tnum font-display mt-1 text-3xl font-semibold text-foreground sm:text-4xl">
                      {balance}
                    </motion.p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-2.5 py-1 text-emerald-300">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    <motion.span className="tnum text-xs font-semibold">{ret}</motion.span>
                  </div>
                </Panel>

                <div className="relative mt-6">
                  <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="w-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="dashFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(222 64% 56%)" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="hsl(222 64% 56%)" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* baseline grid */}
                    {[0.25, 0.5, 0.75].map((g) => (
                      <line
                        key={g}
                        x1={PAD_X}
                        x2={VB_W - PAD_X}
                        y1={PAD_T + (VB_H - PAD_T - PAD_B) * g}
                        y2={PAD_T + (VB_H - PAD_T - PAD_B) * g}
                        stroke="hsl(0 0% 100% / 0.05)"
                        strokeDasharray="2 7"
                      />
                    ))}
                    <motion.path d={AREA_D} fill="url(#dashFill)" style={{ opacity: areaOpacity }} />
                    <motion.path
                      d={LINE_D}
                      fill="none"
                      stroke="hsl(222 66% 64%)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      style={{ pathLength: reduced ? 1 : draw }}
                    />
                    <motion.circle
                      cx={LAST.x}
                      cy={LAST.y}
                      r="4.5"
                      fill="hsl(220 64% 72%)"
                      stroke="hsl(222 47% 6%)"
                      strokeWidth="2"
                      style={{ opacity: reduced ? 1 : dotOpacity }}
                    />
                  </svg>
                </div>

                <Panel p={p} at={0.16} className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/[0.05]">
                  <div className="bg-[hsl(222_44%_7%)] p-3">
                    <p className="text-[11px] text-white/40">Today</p>
                    <motion.p className="tnum font-display mt-0.5 text-sm font-semibold text-emerald-300">
                      {today}
                    </motion.p>
                  </div>
                  <div className="bg-[hsl(222_44%_7%)] p-3">
                    <p className="text-[11px] text-white/40">Positions</p>
                    <p className="tnum font-display mt-0.5 text-sm font-semibold text-foreground">14</p>
                  </div>
                  <div className="bg-[hsl(222_44%_7%)] p-3">
                    <p className="text-[11px] text-white/40">Cash</p>
                    <p className="tnum font-display mt-0.5 text-sm font-semibold text-foreground">$31,402</p>
                  </div>
                </Panel>
              </div>

              {/* right: allocation + transactions */}
              <div className="space-y-5 bg-[hsl(222_44%_6%/0.6)] p-6">
                <Panel p={p} at={0.24}>
                  <p className="text-xs text-white/45">Allocation</p>
                  <div className="mt-3 space-y-2.5">
                    {ALLOC.map((a, i) => (
                      <AllocBar key={a.label} p={p} a={a} index={i} />
                    ))}
                  </div>
                </Panel>

                <Panel p={p} at={0.5}>
                  <p className="text-xs text-white/45">Recent activity</p>
                  <div className="mt-3 space-y-1.5">
                    {TXNS.map((t, i) => (
                      <TxnRow key={t.name} p={p} t={t} index={i} />
                    ))}
                  </div>
                </Panel>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
