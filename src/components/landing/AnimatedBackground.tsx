import { useReducedMotion } from 'framer-motion';

/**
 * Minimal animated backdrop — slow-drifting lavender glow blobs over pure black,
 * plus a faint static grid. Very low opacity, GPU transforms only. Matches the
 * restrained tenbinlabs aesthetic (no neon, no harsh gradients).
 */
export default function AnimatedBackground() {
  const reduced = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" style={{ backgroundColor: '#060a14' }} aria-hidden="true">
      {/* grid */}
      <div className="absolute inset-0 bg-grid opacity-90" />

      {/* drifting glow blobs */}
      <div
        className={`absolute -left-[8%] top-[2%] h-[48vw] w-[48vw] rounded-full blur-[110px] ${reduced ? '' : 'blob-a'}`}
        style={{ background: 'radial-gradient(circle, rgba(47,91,224,0.30), transparent 68%)' }}
      />
      <div
        className={`absolute right-[0%] top-[30%] h-[40vw] w-[40vw] rounded-full blur-[110px] ${reduced ? '' : 'blob-b'}`}
        style={{ background: 'radial-gradient(circle, rgba(79,123,240,0.20), transparent 68%)' }}
      />
      <div
        className={`absolute bottom-[2%] left-[26%] h-[44vw] w-[44vw] rounded-full blur-[130px] ${reduced ? '' : 'blob-c'}`}
        style={{ background: 'radial-gradient(circle, rgba(47,91,224,0.16), transparent 70%)' }}
      />

      {/* vignette to keep edges deep */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 50% 0%, transparent 55%, rgba(0,0,0,0.6) 100%)' }} />
    </div>
  );
}
