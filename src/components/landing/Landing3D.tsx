import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useMemo, useRef, useEffect, useState, Suspense } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, ChevronRight } from 'lucide-react';

/*
 * Noomo-style WebGL landing for FundX: a fixed three.js scene (starfield,
 * wireframe globe, rocket flying a scroll-driven flight path with an exhaust
 * trail) behind chaptered DOM content. The page uses NATIVE scroll — the scene
 * reads window.scrollY each frame — so touch scrolling works on iOS.
 */

const BLUE = '#2e6bfa';
const SIGNAL = '#bcd4ff';
const INK = '#06080c';

/* ─────────────── scroll progress (0..1), read per-frame ─────────────── */
function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}

/* keyframe lerp helper: keys = [t, x, y, z][] sorted by t */
function keyLerp(out: THREE.Vector3, keys: number[][], t: number) {
  let a = keys[0], b = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (t >= keys[i][0] && t <= keys[i + 1][0]) { a = keys[i]; b = keys[i + 1]; break; }
  }
  const span = b[0] - a[0] || 1;
  const k = Math.min(1, Math.max(0, (t - a[0]) / span));
  const e = k * k * (3 - 2 * k); // smoothstep
  out.set(a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e, a[3] + (b[3] - a[3]) * e);
  return out;
}

/* ─────────────── globe ─────────────── */
const GLOBE_KEYS = [
  [0.0, 2.3, -0.2, -1.4],
  [0.22, 0.0, -0.4, -1.8],
  [0.45, -2.0, -0.4, -2.2],
  [0.7, 0.0, -1.2, -2.6],
  [1.0, 0.0, -4.2, -3.0],
];
function Globe() {
  const ref = useRef<THREE.Group>(null!);
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    const t = scrollProgress();
    ref.current.rotation.y += dt * 0.12;
    ref.current.position.copy(keyLerp(v, GLOBE_KEYS, t));
    const s = 1 + Math.sin(t * Math.PI) * 0.25;
    ref.current.scale.setScalar(s);
  });
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[1.55, 28, 28]} />
        <meshBasicMaterial color={BLUE} wireframe transparent opacity={0.32} />
      </mesh>
      <mesh scale={0.985}>
        <sphereGeometry args={[1.55, 32, 32]} />
        <meshBasicMaterial color={'#04060b'} />
      </mesh>
      {/* equator ring */}
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.1, 0.008, 8, 80]} />
        <meshBasicMaterial color={SIGNAL} transparent opacity={0.5} />
      </mesh>
      {/* city lights */}
      {Array.from({ length: 14 }).map((_, i) => {
        const phi = (i * 2.4) % Math.PI, theta = i * 1.7;
        const r = 1.56;
        return (
          <mesh key={i} position={[r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)]}>
            <sphereGeometry args={[0.018, 6, 6]} />
            <meshBasicMaterial color={SIGNAL} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ─────────────── rocket + exhaust ─────────────── */
function Rocket() {
  const group = useRef<THREE.Group>(null!);
  const trail = useRef<THREE.Points>(null!);
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(4.4, -1.2, -1.6),
    new THREE.Vector3(2.6, 1.4, -0.6),
    new THREE.Vector3(0.4, 1.9, -1.2),
    new THREE.Vector3(-1.6, 0.6, -0.4),
    new THREE.Vector3(-0.4, -1.1, 0.4),
    new THREE.Vector3(1.8, -0.5, 0.8),
    new THREE.Vector3(2.6, 1.0, 0.2),
    new THREE.Vector3(0.2, 2.4, -0.2),
    new THREE.Vector3(-2.6, 2.9, -0.8),
    new THREE.Vector3(-5.2, 4.2, -1.6),
  ], false, 'catmullrom', 0.6), []);

  const TRAIL_N = 90;
  const positions = useMemo(() => new Float32Array(TRAIL_N * 3), []);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const tan = useMemo(() => new THREE.Vector3(), []);
  const head = useRef(0);

  useFrame(() => {
    const t = scrollProgress();
    const ct = Math.min(0.999, t * 1.02);
    curve.getPointAt(ct, pos);
    curve.getTangentAt(ct, tan);
    group.current.position.copy(pos);
    const look = pos.clone().add(tan);
    group.current.lookAt(look);
    // exhaust trail: ring buffer of past positions
    const i3 = (head.current % TRAIL_N) * 3;
    positions[i3] = pos.x - tan.x * 0.35;
    positions[i3 + 1] = pos.y - tan.y * 0.35;
    positions[i3 + 2] = pos.z - tan.z * 0.35;
    head.current++;
    if (trail.current) {
      (trail.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
  });

  return (
    <>
      <group ref={group} scale={0.85}>
        {/* rocket built from primitives, oriented along +Z */}
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh position={[0, 0.32, 0]}>
            <coneGeometry args={[0.11, 0.26, 20]} />
            <meshStandardMaterial color={BLUE} metalness={0.35} roughness={0.35} emissive={BLUE} emissiveIntensity={0.22} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.105, 0.13, 0.46, 20]} />
            <meshStandardMaterial color="#e8ecf4" metalness={0.55} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.1, 0.11]}>
            <sphereGeometry args={[0.035, 10, 10]} />
            <meshBasicMaterial color={SIGNAL} />
          </mesh>
          {[0, 1, 2, 3].map(i => (
            <mesh key={i} position={[Math.cos((i * Math.PI) / 2) * 0.13, -0.2, Math.sin((i * Math.PI) / 2) * 0.13]}
              rotation={[0, -(i * Math.PI) / 2, 0]}>
              <boxGeometry args={[0.022, 0.18, 0.1]} />
              <meshStandardMaterial color={BLUE} metalness={0.4} roughness={0.4} />
            </mesh>
          ))}
          <mesh position={[0, -0.29, 0]}>
            <coneGeometry args={[0.07, 0.12, 14]} />
            <meshBasicMaterial color="#ffb35c" />
          </mesh>
          <pointLight position={[0, -0.42, 0]} color="#ff9a3d" intensity={2.2} distance={2.4} />
        </group>
      </group>
      <points ref={trail}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#ffb35c" size={0.05} transparent opacity={0.75} blending={THREE.AdditiveBlending} depthWrite={false} sizeAttenuation />
      </points>
    </>
  );
}

/* ─────────────── drifting data satellites ─────────────── */
function Satellites() {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const t = scrollProgress();
    ref.current.rotation.y = state.clock.elapsedTime * 0.03 + t * 2.2;
  });
  return (
    <group ref={ref}>
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (i / 5) * Math.PI * 2, r = 3.1 + (i % 2) * 0.5;
        return (
          <mesh key={i} position={[Math.cos(a) * r, (i - 2) * 0.5, Math.sin(a) * r - 1.4]}>
            <octahedronGeometry args={[0.055]} />
            <meshBasicMaterial color={SIGNAL} transparent opacity={0.85} />
          </mesh>
        );
      })}
    </group>
  );
}

function CameraRig() {
  useFrame(({ camera }) => {
    const t = scrollProgress();
    camera.position.x = Math.sin(t * Math.PI * 1.4) * 0.35;
    camera.position.y = 0.15 - t * 0.5;
    camera.position.z = 5.4 - Math.sin(t * Math.PI) * 0.5;
    camera.lookAt(0, -t * 1.2, -1.2);
  });
  return null;
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#020308']} />
      <fog attach="fog" args={['#020308', 7, 15]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 3, 5]} intensity={0.9} color="#9db8ff" />
      <Stars radius={90} depth={40} count={3200} factor={3.6} saturation={0} fade speed={0.7} />
      <Globe />
      <Rocket />
      <Satellites />
      <CameraRig />
    </>
  );
}

/* ─────────────── DOM building blocks ─────────────── */
const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-90px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block px-2 py-1 font-mono text-[0.66rem] font-medium uppercase tracking-[0.14em]" style={{ background: SIGNAL, color: INK }}>
      {children}
    </span>
  );
}

function Pill({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className="group inline-flex items-center gap-3 rounded-full border border-white/25 py-2 pl-5 pr-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white/50">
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
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: v => setVal(v) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{prefix}{val.toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}{suffix}</span>;
}

function Terminal() {
  const deals = [
    { sym: 'CM', name: 'CloudMind', meta: 'FINTECH · SERIES A', score: 92, chg: '+18.2%', up: true },
    { sym: 'NT', name: 'NeuraTech', meta: 'HEALTHTECH · SEED', score: 85, chg: '+11.4%', up: true },
    { sym: 'FB', name: 'FinBot', meta: 'FINTECH · SERIES B', score: 88, chg: '-9.7%', up: false },
    { sym: 'CS', name: 'CropSense', meta: 'AGRITECH · SEED', score: 82, chg: '+6.1%', up: true },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.14] bg-black/55 backdrop-blur-xl">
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
          <defs><linearGradient id="tg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={BLUE} stopOpacity="0.35" /><stop offset="100%" stopColor={BLUE} stopOpacity="0" /></linearGradient></defs>
          <path d="M0 66 L46 58 L92 62 L137 44 L183 48 L229 30 L274 34 L320 12 L320 84 L0 84 Z" fill="url(#tg3)" />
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

/* ─────────────── page ─────────────── */
export default function Landing3D() {
  const navigate = useNavigate();
  const go = () => navigate('/auth');

  return (
    <div className="relative w-full text-white" style={{ background: '#020308' }}>
      {/* fixed WebGL scene */}
      <div className="fixed inset-0 z-0">
        <Suspense fallback={null}>
          <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0.15, 5.4], fov: 50 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
            <Scene />
          </Canvas>
        </Suspense>
      </div>

      {/* nav */}
      <nav className="fixed inset-x-0 top-0 z-30 px-5 py-4 lg:px-10"
        style={{ background: 'linear-gradient(to bottom, rgba(2,3,8,0.85), transparent)' }}>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold tracking-tight">Fund<span style={{ color: BLUE }}>X</span></span>
          <div className="hidden gap-8 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-white/60 lg:flex">
            <span>How it works</span><span>Deal flow</span><span>Investors</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={go} className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-white/70">Sign in</button>
            <Pill onClick={go}>Get started</Pill>
          </div>
        </div>
        {/* same links on phone, compact second row */}
        <div className="mt-2 flex gap-6 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/50 lg:hidden">
          <span>How it works</span><span>Deal flow</span><span>Investors</span>
        </div>
      </nav>

      {/* chapters */}
      <main className="relative z-10">
        {/* 01 — hero */}
        <section className="flex min-h-[100dvh] flex-col justify-center px-5 pt-20 lg:px-10">
          <motion.div {...reveal}><Kicker>Live · 1,200+ startups in orbit</Kicker></motion.div>
          <motion.h1 {...reveal} className="mt-6 max-w-4xl text-[12.5vw] font-medium leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-8xl">
            Find the breakout before everyone else does.
          </motion.h1>
          <motion.div {...reveal} className="mt-9 flex flex-wrap items-center gap-4">
            <Pill onClick={go}>Get started free</Pill>
            <button onClick={go} className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-white/60 underline-offset-4 hover:underline">
              See how it works
            </button>
          </motion.div>
          <motion.div {...reveal} className="mt-20 flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/45">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" /> Scroll to launch
          </motion.div>
        </section>

        {/* 02 — intelligence */}
        <section className="flex min-h-[100dvh] flex-col justify-center px-5 lg:px-10">
          <motion.div {...reveal}><Kicker>The intelligence edge</Kicker></motion.div>
          <motion.h2 {...reveal} className="mt-6 max-w-3xl text-4xl font-medium leading-[1.06] tracking-[-0.02em] lg:text-6xl">
            Premium intelligence.<br />Real data.
          </motion.h2>
          <motion.p {...reveal} className="mt-6 max-w-md text-base leading-relaxed text-white/60">
            Sixty-second founder pitches, AI-scored on traction, team, and market — so you spot the signal before the crowd does.
          </motion.p>
          <div className="mt-12 grid max-w-2xl grid-cols-3 gap-6">
            {[
              { v: <CountUp to={1200} suffix="+" />, l: 'Startups raising' },
              { v: <CountUp to={3800} />, l: 'Investors deploying' },
              { v: <CountUp to={84.6} prefix="$" suffix="M" decimals={1} />, l: 'Committed' },
            ].map(({ v, l }) => (
              <motion.div {...reveal} key={l}>
                <div className="text-2xl font-medium tracking-tight lg:text-4xl" style={{ color: SIGNAL }}>{v}</div>
                <div className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-white/40">{l}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 03 — terminal */}
        <section className="flex min-h-[100dvh] items-center px-5 lg:px-10">
          <div className="grid w-full items-center gap-10 lg:grid-cols-2">
            <div>
              <motion.div {...reveal}><Kicker>The centerpiece</Kicker></motion.div>
              <motion.h2 {...reveal} className="mt-6 text-4xl font-medium leading-[1.06] tracking-[-0.02em] lg:text-6xl">
                Every deal.<br />Scored live.
              </motion.h2>
              <motion.p {...reveal} className="mt-6 max-w-sm text-base leading-relaxed text-white/60">
                The FundX Terminal ranks every raise in real time — AI scores, verified traction, and momentum you can act on.
              </motion.p>
            </div>
            <motion.div {...reveal} className="w-full max-w-xl lg:justify-self-end"><Terminal /></motion.div>
          </div>
        </section>

        {/* 04 — launch */}
        <section className="flex min-h-[100dvh] flex-col items-center justify-center px-5 text-center lg:px-10">
          <motion.div {...reveal}><Kicker>Ignition</Kicker></motion.div>
          <motion.h2 {...reveal} className="mt-6 max-w-4xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] lg:text-7xl">
            The deal you've been waiting for is live right now.
          </motion.h2>
          <motion.p {...reveal} className="mt-6 max-w-md text-base leading-relaxed text-white/60">
            No cold email. No decks. No guesswork. Direct intros the moment the signal is real.
          </motion.p>
        </section>

        {/* 05 — CTA */}
        <section className="flex min-h-[100dvh] flex-col items-center justify-center px-5 text-center lg:px-10">
          <motion.h2 {...reveal} className="max-w-3xl text-5xl font-medium leading-[1.02] tracking-[-0.03em] lg:text-8xl">
            Start finding breakouts today.
          </motion.h2>
          <motion.p {...reveal} className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-white/50">
            Join 3,800 investors already in orbit
          </motion.p>
          <motion.div {...reveal} className="mt-10"><Pill onClick={go}>Enter the app</Pill></motion.div>

          <footer className="absolute bottom-0 inset-x-0 flex flex-col gap-3 border-t border-white/[0.08] px-5 py-6 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/35 sm:flex-row sm:items-center sm:justify-between lg:px-10"
            style={{ background: 'rgba(2,3,8,0.6)' }}>
            <span>Fund<span style={{ color: BLUE }}>X</span> — built for founders and the people who back them</span>
            <span>© 2026 FundX</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
