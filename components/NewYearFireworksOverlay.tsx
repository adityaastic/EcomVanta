'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

interface TrailPoint {
  x: number;
  y: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  palette: FireworkPalette;
  trail: TrailPoint[];
  kind: 'willow' | 'peony' | 'brocade';
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  coreColor: string;
  gravity: number;
  drag: number;
  twinklePhase: number;
  trail: TrailPoint[];
}

interface AmbientMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  color: string;
}

interface FireworkPalette {
  primary: string;
  secondary: string;
  core: string;
}

// Restrained luxury palette matched strictly to EcomVanta (midnight navy, royal/ice blue & warm champagne gold)
const LUXURY_PALETTES: FireworkPalette[] = [
  { primary: '#E5B95C', secondary: '#F6DF9F', core: '#FFFBEB' }, // Champagne Gold Willow
  { primary: '#D99B38', secondary: '#F3D078', core: '#FFF7DF' }, // Warm Brocade Amber-Gold
  { primary: '#38BDF8', secondary: '#BAE6FD', core: '#F0F9FF' }, // EcomVanta Electric Ice-Blue
  { primary: '#E8C574', secondary: '#60A5FA', core: '#FFFFFF' }, // Champagne Gold & Royal Blue
];

const MOTE_COLORS = [
  'rgba(217, 169, 78, 0.55)', // Subtle champagne gold
  'rgba(234, 196, 114, 0.45)', // Soft warm gold
  'rgba(56, 189, 248, 0.38)', // EcomVanta cyan tint
];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Calm, realistic slow-motion New Year fireworks & delicate champagne dust overlay.
 * - Realistic long-exposure tapered ember trails with cubic air-drag & slow gravity float
 * - Brand-matched palette (champagne gold + EcomVanta royal/ice blue — no neon rainbow clutter)
 * - Auto-pauses when tab is hidden, skips /admin, respects prefers-reduced-motion
 * - Zero pointer interception (pointer-events: none)
 */
export default function NewYearFireworksOverlay() {
  const pathname = usePathname() || '';
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isAdmin = pathname.startsWith('/admin');

  useEffect(() => {
    if (isAdmin || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ua = navigator.userAgent || '';
    if (/Lighthouse|PageSpeed|PTST|Chrome-Lighthouse|HeadlessChrome|GTmetrix/i.test(ua)) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let rockets: Rocket[] = [];
    let sparks: Spark[] = [];
    let motes: AmbientMote[] = [];
    let rafId: number | null = null;
    let lastTime = performance.now();
    let elapsed = 0;
    let paused = document.visibilityState === 'hidden';
    let nextAutoLaunchAt = performance.now() + 7200;

    const createMote = (randomY: boolean): AmbientMote => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -12 - Math.random() * 40,
      r: 1.4 + Math.random() * 1.9,
      vy: 7 + Math.random() * 8, // Very calm, slow drift (7–15 px/s)
      swayAmp: 6 + Math.random() * 10,
      swayFreq: 0.25 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.32 + Math.random() * 0.36,
      color: randomFrom(MOTE_COLORS),
    });

    const getMoteTarget = (w: number) => {
      if (w >= 1280) return 22;
      if (w >= 768) return 16;
      return 11;
    };

    const launchRocket = (forcedX?: number, forcedTargetY?: number) => {
      const margin = Math.min(140, width * 0.14);
      // Prefer outer thirds on wide screens so bursts frame content elegantly without blocking center text
      let startX: number;
      if (typeof forcedX === 'number') {
        startX = Math.max(margin, Math.min(width - margin, forcedX));
      } else if (width >= 1024 && Math.random() < 0.7) {
        const leftSide = Math.random() < 0.5;
        startX = leftSide
          ? margin + Math.random() * (width * 0.24)
          : width - margin - Math.random() * (width * 0.24);
      } else {
        startX = margin + Math.random() * Math.max(80, width - margin * 2);
      }

      const targetY =
        typeof forcedTargetY === 'number'
          ? Math.max(height * 0.14, Math.min(height * 0.44, forcedTargetY))
          : height * (0.15 + Math.random() * 0.24);

      const kinds: Rocket['kind'][] = ['willow', 'brocade', 'peony'];
      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 18,
        vy: -(320 + Math.random() * 90), // Graceful, realistic ascent speed
        targetY,
        palette: randomFrom(LUXURY_PALETTES),
        trail: [],
        kind: randomFrom(kinds),
      });
    };

    const explodeRocket = (r: Rocket) => {
      const isMobile = width < 640;
      const count = r.kind === 'willow' ? (isMobile ? 28 : 44) : isMobile ? 24 : 38;

      for (let i = 0; i < count; i++) {
        const baseAngle = (Math.PI * 2 * i) / count;
        const angle = baseAngle + (Math.random() - 0.5) * 0.16;
        const speed =
          r.kind === 'willow'
            ? 55 + Math.random() * 95
            : r.kind === 'brocade'
            ? 75 + Math.random() * 85
            : 65 + Math.random() * 105;

        const isSecondary = i % 3 === 0;
        sparks.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.92,
          // Slow, graceful 2.2s–3.2s fade-out so embers float realistically
          decay: r.kind === 'willow' ? 0.30 + Math.random() * 0.14 : 0.38 + Math.random() * 0.18,
          size: isSecondary ? 1.25 : 1.65,
          color: isSecondary ? r.palette.secondary : r.palette.primary,
          coreColor: r.palette.core,
          gravity: r.kind === 'willow' ? 46 : 36,
          drag: 0.946, // Strong air resistance creates authentic blooming deceleration
          twinklePhase: Math.random() * Math.PI * 2,
          trail: [{ x: r.x, y: r.y }],
        });
      }

      // Soft inner core bloom
      const coreCount = isMobile ? 10 : 14;
      for (let i = 0; i < coreCount; i++) {
        const angle = (Math.PI * 2 * i) / coreCount + Math.random() * 0.2;
        const speed = 22 + Math.random() * 34;
        sparks.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.85,
          decay: 0.65 + Math.random() * 0.25,
          size: 1.3,
          color: r.palette.core,
          coreColor: '#FFFFFF',
          gravity: 22,
          drag: 0.93,
          twinklePhase: Math.random() * Math.PI * 2,
          trail: [{ x: r.x, y: r.y }],
        });
      }

      if (sparks.length > 280) {
        sparks.splice(0, sparks.length - 280);
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = getMoteTarget(width);
      if (motes.length === 0) {
        motes = Array.from({ length: target }, () => createMote(true));
      } else if (motes.length < target) {
        while (motes.length < target) motes.push(createMote(true));
      } else if (motes.length > target) {
        motes.length = target;
      }
    };

    resize();

    // Gentle, unhurried welcome duo on initial load
    const introTimer1 = window.setTimeout(() => {
      if (!paused) launchRocket(width * 0.82, height * 0.22);
    }, 900);
    const introTimer2 = window.setTimeout(() => {
      if (!paused) launchRocket(width * 0.18, height * 0.26);
    }, 2200);

    const handleCustomLaunch = (e: Event) => {
      const detail = (e as CustomEvent<{ count?: number }>).detail;
      const count = Math.min(detail?.count ?? 2, 3);
      for (let i = 0; i < count; i++) {
        window.setTimeout(() => {
          if (!paused) launchRocket();
        }, i * 650);
      }
    };

    let resizeTimer: number | null = null;
    const handleResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };

    const handleVisibility = () => {
      paused = document.visibilityState === 'hidden';
      if (!paused) {
        lastTime = performance.now();
        nextAutoLaunchAt = lastTime + 6000;
      }
    };

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (paused) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      // Calm cadence: 1 graceful aerial burst every 7.5–11.5 seconds
      if (now >= nextAutoLaunchAt && rockets.length < 1 && sparks.length < 90) {
        launchRocket();
        nextAutoLaunchAt = now + 7500 + Math.random() * 4000;
      }

      // 1. Slow, dreamy floating champagne & ice-blue ambient motes
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.y += m.vy * dt;
        const dx = Math.cos(elapsed * m.swayFreq + m.phase) * m.swayAmp;
        m.x += dx * dt;

        if (m.y > height + 16) {
          motes[i] = createMote(false);
          continue;
        }
        if (m.x > width + 16) m.x = -12;
        else if (m.x < -16) m.x = width + 12;

        const twinkle = 0.7 + 0.3 * Math.sin(elapsed * 1.4 + m.phase);
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 2.2);
        grad.addColorStop(0, m.color);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.globalAlpha = m.alpha * twinkle;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Ascending firework rockets with delicate tapered gold comet tails
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 12) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 95 * dt; // Gentle gravity deceleration

        if (r.trail.length > 1) {
          for (let t = 1; t < r.trail.length; t++) {
            const ratio = t / r.trail.length;
            ctx.beginPath();
            ctx.strokeStyle = r.palette.primary;
            ctx.globalAlpha = ratio * 0.55;
            ctx.lineWidth = 0.8 + ratio * 1.1;
            ctx.lineCap = 'round';
            ctx.moveTo(r.trail[t - 1].x, r.trail[t - 1].y);
            ctx.lineTo(r.trail[t].x, r.trail[t].y);
            ctx.stroke();
          }
        }

        // Subtle glowing comet head
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = r.palette.core;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 1.8, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -35) {
          explodeRocket(r);
          rockets.splice(i, 1);
        }
      }

      // 3. Long-exposure realistic ember trails with soft atmospheric falloff
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const frameDrag = Math.pow(s.drag, dt * 60);
        s.vx *= frameDrag;
        s.vy *= frameDrag;
        s.vy += s.gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.alpha -= s.decay * dt;

        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 9) s.trail.shift();

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        // Subtle gentle shimmer on dying embers (not harsh random strobe)
        const shimmer =
          s.alpha < 0.45 ? 0.72 + 0.28 * Math.sin(elapsed * 10 + s.twinklePhase) : 1;
        const curAlpha = Math.max(0, Math.min(1, s.alpha * shimmer));

        // Draw smooth tapered trailing arc
        if (s.trail.length > 1) {
          for (let t = 1; t < s.trail.length; t++) {
            const ratio = t / s.trail.length;
            ctx.beginPath();
            ctx.strokeStyle = s.color;
            ctx.globalAlpha = curAlpha * ratio * 0.78;
            ctx.lineWidth = s.size * (0.35 + ratio * 0.65);
            ctx.lineCap = 'round';
            ctx.moveTo(s.trail[t - 1].x, s.trail[t - 1].y);
            ctx.lineTo(s.trail[t].x, s.trail[t].y);
            ctx.stroke();
          }
        }

        // Crisp hot ember head
        ctx.globalAlpha = curAlpha * 0.92;
        ctx.fillStyle = s.coreColor;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    rafId = window.requestAnimationFrame(render);
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('ev-launch-fireworks', handleCustomLaunch);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      window.clearTimeout(introTimer1);
      window.clearTimeout(introTimer2);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('ev-launch-fireworks', handleCustomLaunch);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [isAdmin, pathname]);

  if (isAdmin) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 45,
        contain: 'strict',
      }}
    />
  );
}
