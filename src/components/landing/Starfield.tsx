import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number; // depth 0..1 (0 = far, 1 = near) — drives size, brightness, parallax
  tw: number; // twinkle phase
  tws: number; // twinkle speed
}

interface Shooting {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  len: number;
}

/**
 * Canvas starfield with three parallax depth layers, gentle drift, twinkle,
 * and the occasional shooting star. Honors prefers-reduced-motion by rendering
 * a single static frame. Pointer-events disabled — purely decorative backdrop.
 */
export default function Starfield({ density = 0.00016 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let stars: Star[] = [];
    let shooting: Shooting[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();
    let nextShoot = 2500 + Math.random() * 4000;

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor(w * h * density);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random(),
        tw: Math.random() * Math.PI * 2,
        tws: 0.4 + Math.random() * 1.4,
      }));
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        // slow upward drift, faster for nearer stars (parallax)
        if (!reduced) {
          s.y -= (0.04 + s.z * 0.12) * dt * 0.06;
          if (s.y < -2) s.y = h + 2;
          s.tw += s.tws * dt * 0.001;
        }
        const size = 0.4 + s.z * 1.6;
        const base = 0.35 + s.z * 0.55;
        const twinkle = reduced ? base : base * (0.55 + 0.45 * Math.sin(s.tw));
        ctx.beginPath();
        ctx.arc(s.x, s.y, size, 0, Math.PI * 2);
        // near stars carry a faint cyan-blue tint, far stars stay cool white
        const tint = s.z > 0.78;
        ctx.fillStyle = tint
          ? `rgba(150, 200, 255, ${twinkle})`
          : `rgba(226, 232, 245, ${twinkle})`;
        ctx.fill();
        if (s.z > 0.9 && !reduced) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, size * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(120, 180, 255, ${twinkle * 0.12})`;
          ctx.fill();
        }
      }

      // shooting stars
      if (!reduced) {
        nextShoot -= dt;
        if (nextShoot <= 0) {
          nextShoot = 4000 + Math.random() * 7000;
          const fromLeft = Math.random() > 0.5;
          const speed = 0.5 + Math.random() * 0.35;
          shooting.push({
            x: fromLeft ? -40 : w + 40,
            y: Math.random() * h * 0.5,
            vx: (fromLeft ? 1 : -1) * speed,
            vy: speed * 0.45,
            life: 0,
            len: 80 + Math.random() * 120,
          });
        }
        shooting = shooting.filter((sh) => sh.life < 1600);
        for (const sh of shooting) {
          sh.life += dt;
          sh.x += sh.vx * dt;
          sh.y += sh.vy * dt;
          const tailX = sh.x - sh.vx * sh.len;
          const tailY = sh.y - sh.vy * sh.len;
          const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
          const alpha = Math.max(0, 1 - sh.life / 1200);
          grad.addColorStop(0, `rgba(200, 225, 255, ${alpha})`);
          grad.addColorStop(1, 'rgba(200, 225, 255, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(sh.x, sh.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
        }
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(now - last, 48);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };

    resize();
    if (reduced) {
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  );
}
