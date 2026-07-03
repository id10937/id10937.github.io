import { motion, useInView, animate } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowDown, ChevronRight } from 'lucide-react';

/*
 * FundX landing — alethia.earth-inspired editorial system:
 * near-black canvas, massive light-weight headlines, mono chips + data
 * annotations with targeting reticles, bracketed card labels, pill buttons
 * with arrow circles, alternating dark/light sections. One responsive
 * component used at every width (native scroll everywhere).
 */

const INK = '#06080c';        // page black
const PAPER = '#e9eae6';      // light section
const SIGNAL = '#bcd4ff';     // chip / accent (alethia-lime equivalent)
const BLUE = '#2e6bfa';

const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

function Chip({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className="inline-block px-2 py-1 font-mono text-[0.68rem] font-medium uppercase tracking-[0.08em]"
      style={{ background: dark ? INK : SIGNAL, color: dark ? SIGNAL : INK }}
    >
      {children}
    </span>
  );
}

/** targeting reticle box with mono annotation, alethia-style */
function Reticle({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`pointer-events-none absolute ${className}`}>
      <div className="relative h-20 w-24 border border-white/25 lg:h-28 lg:w-36">
        <span className="absolute -left-px -top-px h-2 w-2 border-l-2 border-t-2 border-white/70" />
        <span className="absolute -right-px -top-px h-2 w-2 border-r-2 border-t-2 border-white/70" />
        <span className="absolute -bottom-px -left-px h-2 w-2 border-b-2 border-l-2 border-white/70" />
        <span className="absolute -bottom-px -right-px h-2 w-2 border-b-2 border-r-2 border-white/70" />
      </div>
      <div className="mt-1.5 inline-block px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wide" style={{ background: SIGNAL, color: INK }}>
        {label}
      </div>
    </div>
  );
}

function PillButton({ children, onClick, invert = false }: { children: React.ReactNode; onClick: () => void; invert?: boolean }) {
  return (
    <button
      onClick={onClick}
      className="group inline-flex items-center gap-3 rounded-full border py-2 pl-5 pr-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-colors"
      style={invert
        ? { borderColor: 'rgba(0,0,0,0.35)', color: INK }
        : { borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }}
    >
      {children}
      <span className="flex h-8 w-8 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5" style={{ background: SIGNAL }}>
        <ChevronRight className="h-4 w-4" style={{ color: INK }} />
      </span>
    </button>
  );
}

function CountUp({ to, suffix = '', prefix = '', decimals = 0 }: { to: number; suffix?: string; prefix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: v => setVal(v) });
    return () => controls.stop();
  }, [inView, to]);
  return <span ref={ref}>{prefix}{val.toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}{suffix}</span>;
}

function Orbits({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`}>
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        className="relative aspect-square w-full rounded-full border border-white/[0.09]">
        <div className="absolute inset-[10%] rounded-full border border-white/[0.06]" />
        <div className="absolute inset-[22%] rounded-full border" style={{ borderColor: 'rgba(46,107,250,0.25)' }} />
        <div className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full" style={{ background: SIGNAL, boxShadow: `0 0 10px ${SIGNAL}` }} />
      </motion.div>
    </div>
  );
}

function Terminal() {
  const deals = [
    { sym: 'CM', name: 'CloudMind', meta: 'FINTECH · SERIES A', score: 92, chg: '+18.2%', up: true },
    { sym: 'NT', name: 'NeuraTech', meta: 'HEALTHTECH · SEED', score: 85, chg: '+11.4%', up: true },
    { sym: 'FB', name: 'FinBot', meta: 'FINTECH · SERIES B', score: 88, chg: '-9.7%', up: false },
    { sym: 'CS', name: 'CropSense', meta: 'AGRITECH · SEED', score: 82, chg: '+6.1%', up: true },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.12] bg-black/50 backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.1em]">
        <span className="text-white/80">FundX Terminal</span>
        <span className="flex items-center gap-1.5" style={{ color: SIGNAL }}>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: SIGNAL }} />Live feed
        </span>
      </div>
      <div className="px-4 pt-4">
        <div className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-white/40">Portfolio value</div>
        <div className="mb-3 flex items-end gap-3">
          <span className="text-3xl font-light tracking-tight text-white lg:text-4xl">$2.84M</span>
          <span className="pb-1 font-mono text-xs" style={{ color: SIGNAL }}>+24.8%</span>
        </div>
        <svg viewBox="0 0 320 84" className="mb-4 h-20 w-full lg:h-24">
          <defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={BLUE} stopOpacity="0.35" /><stop offset="100%" stopColor={BLUE} stopOpacity="0" /></linearGradient></defs>
          <path d="M0 66 L46 58 L92 62 L137 44 L183 48 L229 30 L274 34 L320 12 L320 84 L0 84 Z" fill="url(#tg)" />
          <motion.path d="M0 66 L46 58 L92 62 L137 44 L183 48 L229 30 L274 34 L320 12" fill="none" stroke={SIGNAL} strokeWidth="1.5"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
        </svg>
      </div>
      <div className="px-4 pb-4">
        <div className="mb-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-white/40">Live deals</div>
        {deals.map((d, i) => (
          <motion.div key={d.name}
            initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="flex items-center gap-3 border-t border-white/[0.06] py-2.5 first:border-t-0">
            <div className="flex h-8 w-8 items-center justify-center border border-white/15 font-mono text-[0.65rem]" style={{ color: SIGNAL }}>{d.sym}</div>
            <div className="flex-1">
              <div className="text-sm text-white">{d.name}</div>
              <div className="font-mono text-[0.58rem] uppercase tracking-wide text-white/35">{d.meta}</div>
            </div>
            <span className="px-1.5 py-0.5 font-mono text-[0.65rem]" style={{ background: SIGNAL, color: INK }}>{d.score}</span>
            <span className={`w-14 text-right font-mono text-xs ${d.up ? 'text-white' : 'text-white/40'}`}>{d.chg}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Landing() {
  const navigate = useNavigate();
  const go = () => navigate('/auth');

  return (
    <div className="w-full overflow-x-hidden" style={{ background: INK, color: '#fff' }}>
      {/* ───────── NAV ───────── */}
      <nav className="sticky top-0 z-40 flex items-center justify-between border-b border-white/[0.07] px-5 py-4 backdrop-blur-xl lg:px-10" style={{ background: 'rgba(6,8,12,0.82)' }}>
        <span className="text-lg font-bold tracking-tight">Fund<span style={{ color: BLUE }}>X</span></span>
        <div className="hidden gap-8 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-white/60 lg:flex">
          <span>How it works</span><span>Deal flow</span><span>Investors</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={go} className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-white/70">Sign in</button>
          <PillButton onClick={go}>Get started</PillButton>
        </div>
      </nav>

      {/* ───────── HERO ───────── */}
      <section className="relative flex min-h-[92dvh] flex-col justify-between px-5 pb-10 pt-16 lg:px-10 lg:pt-24">
        <Orbits className="absolute right-[-30%] top-[8%] w-[520px] opacity-70 lg:right-[-6%] lg:w-[760px]" />
        <Reticle label="AI Score 92" className="right-6 top-[34%] hidden sm:block lg:right-[16%] lg:top-[22%]" />
        <Reticle label="Verified +18.2%" className="bottom-[30%] right-[40%] hidden lg:block" />

        <div className="relative max-w-5xl">
          <motion.h1 {...reveal}
            className="text-[13vw] font-light leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[5.6rem]">
            Where Founder<br />Ambition and Investor<br />Capital Meet
          </motion.h1>
          <motion.div {...reveal} className="mt-8">
            <PillButton onClick={go}>Get started</PillButton>
          </motion.div>
        </div>

        <div className="relative mt-16 flex flex-col gap-8 lg:mt-0 lg:flex-row lg:items-end lg:justify-between">
          <motion.p {...reveal} className="max-w-md text-base leading-relaxed text-white/70 lg:text-lg">
            Know your next investment—precisely. End-to-end deal intelligence powered by
            sixty-second pitches, AI scoring, and transparent data you can trust.
          </motion.p>
          <motion.div {...reveal} className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white/50">
            <ArrowDown className="h-3.5 w-3.5" /> Scroll to discover
          </motion.div>
        </div>
      </section>

      {/* mono data strip */}
      <div className="flex flex-wrap gap-x-8 gap-y-2 border-y border-white/[0.07] px-5 py-3 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/40 lg:px-10">
        <span>Verified traction +18.2%</span>
        <span>AI score 92 · CloudMind</span>
        <span>1,200+ startups in orbit</span>
        <span className="hidden sm:inline">$84.6M committed to date</span>
      </div>

      {/* ───────── STATEMENT (light) ───────── */}
      <section className="relative px-5 py-24 lg:px-10 lg:py-40" style={{ background: PAPER, color: INK }}>
        <div className="mb-10 font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.14em] opacity-50">
          Real-time,<br />AI-backed<br />deal intelligence
        </div>
        <motion.p {...reveal}
          className="mx-auto max-w-4xl text-3xl font-light leading-[1.18] tracking-[-0.02em] lg:text-5xl">
          Our Deal Intelligence translates raw founder pitches into verified,
          decision-ready metrics—so you can back winners, not just decks.
        </motion.p>
        <div className="mt-14 flex flex-wrap gap-3">
          <Chip dark>No cold email</Chip>
          <Chip dark>No decks</Chip>
          <Chip dark>No guesswork</Chip>
        </div>
      </section>

      {/* ───────── OUR PLATFORM (white cards) ───────── */}
      <section className="px-5 py-24 lg:px-10 lg:py-36" style={{ background: '#f4f4f1', color: INK }}>
        <motion.div {...reveal}><Chip>Our platform</Chip></motion.div>
        <motion.h2 {...reveal} className="mt-6 max-w-3xl text-4xl font-light leading-[1.06] tracking-[-0.03em] lg:text-7xl">
          Validating What Founders Do Naturally
        </motion.h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* investors card */}
          <motion.div {...reveal}
            className="group relative cursor-pointer overflow-hidden rounded-2xl p-6 lg:p-8"
            style={{ background: INK }} onClick={go}>
            <div className="mb-8 flex items-center justify-between">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em]" style={{ color: SIGNAL }}>[For Investors]</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full transition-transform group-hover:translate-x-1" style={{ background: SIGNAL }}>
                <ArrowRight className="h-4 w-4" style={{ color: INK }} />
              </span>
            </div>
            <Terminal />
          </motion.div>

          {/* founders card */}
          <motion.div {...reveal}
            className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl p-6 lg:p-8"
            style={{ background: '#0b1224' }} onClick={go}>
            <div className="mb-8 flex items-center justify-between">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em]" style={{ color: SIGNAL }}>[For Founders]</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full transition-transform group-hover:translate-x-1" style={{ background: SIGNAL }}>
                <ArrowRight className="h-4 w-4" style={{ color: INK }} />
              </span>
            </div>
            <div className="relative flex flex-1 flex-col justify-center py-10 text-white">
              <Orbits className="absolute right-[-20%] top-1/2 w-[380px] -translate-y-1/2 opacity-50" />
              <div className="relative">
                <div className="mb-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-white/40">Your pitch, working 24/7</div>
                <div className="text-3xl font-light leading-tight tracking-[-0.02em] lg:text-4xl">
                  Sixty seconds of video.<br />In front of 3,800 investors.
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Chip>Pitch live in minutes</Chip>
                  <Chip>AI feedback included</Chip>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───────── FIRST (black manifesto) ───────── */}
      <section className="relative px-5 py-28 lg:px-10 lg:py-44" style={{ background: '#000' }}>
        <Orbits className="absolute left-1/2 top-1/2 w-[560px] -translate-x-1/2 -translate-y-1/2 opacity-30 lg:w-[820px]" />
        <motion.div {...reveal}><Chip>AI-scored deal flow</Chip></motion.div>
        <motion.h2 {...reveal} className="relative mt-6 max-w-4xl text-3xl font-light leading-[1.12] tracking-[-0.02em] lg:text-6xl">
          We're the first to bring AI-scored, sixty-second video pitches—trusted by
          thousands of investors—to venture deal flow.
        </motion.h2>

        <div className="relative mt-16 grid max-w-3xl grid-cols-3 gap-6">
          {[
            { v: <CountUp to={1200} suffix="+" />, l: 'Startups raising' },
            { v: <CountUp to={3800} />, l: 'Investors deploying' },
            { v: <CountUp to={84.6} prefix="$" suffix="M" decimals={1} />, l: 'Committed' },
          ].map(({ v, l }) => (
            <motion.div {...reveal} key={l}>
              <div className="text-3xl font-light tracking-tight lg:text-5xl" style={{ color: SIGNAL }}>{v}</div>
              <div className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/40">{l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ───────── INTEGRITY ───────── */}
      <section className="px-5 py-24 text-center lg:py-40" style={{ background: INK }}>
        <motion.div {...reveal} className="mb-8 flex flex-wrap justify-center gap-3">
          <Chip>No spreadsheets</Chip>
          <Chip>No guesswork</Chip>
        </motion.div>
        <motion.h2 {...reveal} className="mx-auto max-w-4xl text-4xl font-light leading-[1.08] tracking-[-0.03em] lg:text-7xl">
          Just Real, Measured Signal Delivered with Integrity.
        </motion.h2>
        <motion.div {...reveal} className="mt-12">
          <PillButton onClick={go}>Enter the app</PillButton>
        </motion.div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer className="border-t border-white/[0.08] px-5 py-10 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-2xl font-bold tracking-tight">Fund<span style={{ color: BLUE }}>X</span></div>
            <div className="mt-2 max-w-xs font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.1em] text-white/35">
              Built for founders and the people who back them.
            </div>
          </div>
          <div className="flex gap-8 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-white/45">
            <button onClick={go}>Sign in</button>
            <button onClick={go}>Get started</button>
            <span>© 2026 FundX</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
