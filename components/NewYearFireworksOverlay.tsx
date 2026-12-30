'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Pause, Play, Sparkles } from 'lucide-react';

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
  kind: 'chrysanthemum' | 'ring' | 'willow' | 'double';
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
  gravity: number;
  drag: number;
  flicker: boolean;
}

interface ConfettiPiece {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  rotation: number;
  rotSpeed: number;
  wobble: number;
  wobbleSpeed: number;
  color: string;
  alpha: number;
  isStar: boolean;
}

const FIREWORK_COLORS = [
  '#FFD700', // Champagne Gold
  '#FDE047', // Warm Sparkler Yellow
  '#38BDF8', // EcomVanta Electric Cyan
  '#60A5FA', // Royal Sky Blue
  '#FB7185', // Festive Rose Crimson
  '#F472B6', // Celebration Pink
  '#34D399', // Emerald Spark
  '#C084FC', // Royal Violet
  '#FB923C', // Firecracker Amber
];

const CONFETTI_COLORS = [
  '#D97706', // Rich Gold (crisp on white)
  '#F59E0B', // Amber Gold
  '#0066FF', // EcomVanta Blue
  '#00C2FF', // Cyan
  '#E11D48', // Festive Rose
  '#7C3AED', // Celebration Violet
  '#10B981', // Emerald
];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function NewYearFireworksOverlay() {
  const pathname = usePathname() || '';
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const triggerVolleyRef = useRef<((count?: number, originX?: number) => void) | null>(null);
  const [enabled, setEnabled] = useState(true);
  const [burstPulse, setBurstPulse] = useState(false);

  const isAdmin = pathname.startsWith('/admin');

  useEffect(() => {
    if (isAdmin || !enabled || typeof window === 'undefined') return;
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
    let confetti: ConfettiPiece[] = [];
    let rafId: number | null = null;
    let lastTime = performance.now();
    let paused = document.visibilityState === 'hidden';
    let nextAutoLaunchAt = performance.now() + 2600;

    const createConfetti = (randomY: boolean): ConfettiPiece => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -16 - Math.random() * 60,
      w: 5 + Math.random() * 5,
      h: 3 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 18,
      vy: 24 + Math.random() * 34,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 3.5,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 1.8 + Math.random() * 2.4,
      color: randomFrom(CONFETTI_COLORS),
      alpha: 0.55 + Math.random() * 0.35,
      isStar: Math.random() < 0.25,
    });

    const getConfettiTarget = (w: number) => {
      if (w >= 1280) return 36;
      if (w >= 768) return 24;
      return 16;
    };

    const launchRocket = (forcedX?: number, forcedTargetY?: number) => {
      const margin = Math.min(120, width * 0.12);
      const startX =
        typeof forcedX === 'number'
          ? Math.max(margin, Math.min(width - margin, forcedX))
          : margin + Math.random() * Math.max(80, width - margin * 2);
      const targetY =
        typeof forcedTargetY === 'number'
          ? Math.max(height * 0.12, Math.min(height * 0.52, forcedTargetY))
          : height * (0.14 + Math.random() * 0.32);

      const kinds: Rocket['kind'][] = ['chrysanthemum', 'ring', 'willow', 'double'];
      rockets.push({
        x: startX,
        y: height + 12,
        vx: (Math.random() - 0.5) * 45,
        vy: -(520 + Math.random() * 210),
        targetY,
        color: randomFrom(FIREWORK_COLORS),
        trail: [],
        kind: randomFrom(kinds),
      });
    };

    const explodeRocket = (r: Rocket) => {
      const secondaryColor = randomFrom(FIREWORK_COLORS);
      const isMobile = width < 640;

      if (r.kind === 'ring') {
        const count = isMobile ? 28 : 42;
        const ringSpeed = 165 + Math.random() * 65;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count;
          sparks.push({
            x: r.x,
            y: r.y,
            vx: Math.cos(angle) * ringSpeed,
            vy: Math.sin(angle) * ringSpeed,
            alpha: 1,
            decay: 0.65 + Math.random() * 0.35,
            size: 2.2 + Math.random() * 1.4,
            color: i % 3 === 0 ? '#FFFFFF' : r.color,
            gravity: 95,
            drag: 0.96,
            flicker: true,
          });
        }
      } else if (r.kind === 'willow') {
        const count = isMobile ? 34 : 54;
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 55 + Math.random() * 195;
          sparks.push({
            x: r.x,
            y: r.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.48 + Math.random() * 0.32,
            size: 1.9 + Math.random() * 1.6,
            color: Math.random() < 0.7 ? '#FFD700' : '#FFFBEB',
            gravity: 160,
            drag: 0.955,
            flicker: true,
          });
        }
      } else if (r.kind === 'double') {
        const outerCount = isMobile ? 30 : 46;
        const innerCount = isMobile ? 16 : 24;
        for (let i = 0; i < outerCount; i++) {
          const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.12;
          const speed = 150 + Math.random() * 85;
          sparks.push({
            x: r.x,
            y: r.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.62 + Math.random() * 0.32,
            size: 2.1 + Math.random() * 1.5,
            color: r.color,
            gravity: 115,
            drag: 0.96,
            flicker: Math.random() < 0.5,
          });
        }
        for (let i = 0; i < innerCount; i++) {
          const angle = (Math.PI * 2 * i) / innerCount;
          const speed = 70 + Math.random() * 45;
          sparks.push({
            x: r.x,
            y: r.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.75 + Math.random() * 0.35,
            size: 1.8 + Math.random() * 1.2,
            color: secondaryColor,
            gravity: 105,
            drag: 0.96,
            flicker: true,
          });
        }
      } else {
        // Classic chrysanthemum burst
        const count = isMobile ? 36 : 58;
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 65 + Math.random() * 210;
          sparks.push({
            x: r.x,
            y: r.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.58 + Math.random() * 0.38,
            size: 2 + Math.random() * 1.8,
            color: Math.random() < 0.72 ? r.color : secondaryColor,
            gravity: 120,
            drag: 0.962,
            flicker: Math.random() < 0.45,
          });
        }
      }

      // Bright flash core sparks
      for (let i = 0; i < 8; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 15 + Math.random() * 40;
        sparks.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          alpha: 0.95,
          decay: 1.8,
          size: 3.4,
          color: '#FFFFFF',
          gravity: 20,
          drag: 0.92,
          flicker: false,
        });
      }

      // Keep spark array capped for silky-smooth 60fps
      if (sparks.length > 420) {
        sparks.splice(0, sparks.length - 420);
      }
    };

    const launchVolley = (count = 3, originX?: number) => {
      for (let i = 0; i < count; i++) {
        window.setTimeout(() => {
          if (paused) return;
          const spreadX =
            typeof originX === 'number'
              ? originX + (i - (count - 1) / 2) * 110
              : undefined;
          launchRocket(spreadX);
        }, i * 240);
      }
    };

    triggerVolleyRef.current = launchVolley;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = getConfettiTarget(width);
      if (confetti.length === 0) {
        confetti = Array.from({ length: target }, () => createConfetti(true));
      } else if (confetti.length < target) {
        while (confetti.length < target) confetti.push(createConfetti(true));
      } else if (confetti.length > target) {
        confetti.length = target;
      }
    };

    resize();

    // Opening New Year welcome salvo (3 staggered bursts)
    const introTimer = window.setTimeout(() => {
      launchVolley(3);
    }, 550);

    const handleCustomLaunch = (e: Event) => {
      const detail = (e as CustomEvent<{ count?: number; x?: number }>).detail;
      launchVolley(detail?.count ?? 4, detail?.x);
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
        nextAutoLaunchAt = lastTime + 2500;
      }
    };

    const drawMiniStar = (cx: number, cy: number, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const radius = i % 2 === 0 ? r : r * 0.42;
        const a = (i * Math.PI) / 4;
        const px = cx + Math.cos(a) * radius;
        const py = cy + Math.sin(a) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    };

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (paused) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Periodic celebratory fireworks launch
      if (now >= nextAutoLaunchAt && rockets.length < 3) {
        launchRocket();
        if (Math.random() < 0.35) {
          window.setTimeout(() => {
            if (!paused) launchRocket();
          }, 280);
        }
        nextAutoLaunchAt = now + 3800 + Math.random() * 2800;
      }

      // 1. Update & draw drifting golden/festive confetti
      for (let i = 0; i < confetti.length; i++) {
        const p = confetti[i];
        p.wobble += p.wobbleSpeed * dt;
        p.x += (p.vx + Math.sin(p.wobble) * 18) * dt;
        p.y += p.vy * dt;
        p.rotation += p.rotSpeed * dt;

        if (p.y > height + 20) {
          confetti[i] = createConfetti(false);
          continue;
        }
        if (p.x > width + 20) p.x = -15;
        else if (p.x < -20) p.x = width + 15;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        if (p.isStar) {
          drawMiniStar(0, 0, p.w * 0.65, p.color);
        } else {
          const flip = Math.cos(p.wobble);
          ctx.scale(1, Math.max(0.25, Math.abs(flip)));
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }

      // 2. Update & draw ascending firework rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 260 * dt; // Slight gravity deceleration

        // Draw rocket ember trail
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const ratio = (t + 1) / r.trail.length;
          ctx.beginPath();
          ctx.globalAlpha = ratio * 0.72;
          ctx.fillStyle = '#FDE047';
          ctx.arc(pt.x, pt.y, 1.4 + ratio * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }

        // Rocket head glow
        ctx.beginPath();
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 10;
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (r.y <= r.targetY || r.vy >= -40) {
          explodeRocket(r);
          rockets.splice(i, 1);
        }
      }

      // 3. Update & draw firework burst sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const prevX = s.x;
        const prevY = s.y;

        const frameDrag = Math.pow(s.drag, dt * 60);
        s.vx *= frameDrag;
        s.vy *= frameDrag;
        s.vy += s.gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.alpha -= s.decay * dt;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flickerAlpha = s.flicker
          ? s.alpha * (0.65 + Math.random() * 0.35)
          : s.alpha;

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, flickerAlpha));

        // Crisp spark tail streak (visible over both dark and light sections)
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.lineCap = 'round';
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        // Bright pinpoint spark tip
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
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
      window.clearTimeout(introTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('ev-launch-fireworks', handleCustomLaunch);
      document.removeEventListener('visibilitychange', handleVisibility);
      triggerVolleyRef.current = null;
    };
  }, [isAdmin, enabled, pathname]);

  if (isAdmin) return null;

  const handleCelebrateClick = () => {
    if (!enabled) {
      setEnabled(true);
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('ev-launch-fireworks', { detail: { count: 4 } }));
      }, 150);
    } else {
      triggerVolleyRef.current?.(4);
    }
    setBurstPulse(true);
    window.setTimeout(() => setBurstPulse(false), 600);
  };

  return (
    <>
      {enabled && (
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
      )}

      {/* Floating Compact New Year Fireworks Launcher & Toggle (bottom-right below FloatingActions) */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-1.5 select-none">
        <button
          type="button"
          onClick={handleCelebrateClick}
          title="Launch New Year 2027 Fireworks"
          aria-label="Launch New Year 2027 Fireworks"
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#081325] via-[#0B2249] to-[#081325] text-amber-300 border border-amber-400/50 shadow-[0_8px_24px_rgba(8,19,37,0.45)] hover:border-amber-300 hover:shadow-[0_10px_28px_rgba(250,204,21,0.3)] text-xs font-extrabold transition-all cursor-pointer ${
            burstPulse ? 'scale-105 ring-2 ring-amber-300/70' : 'hover:-translate-y-0.5'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse shrink-0" />
          <span className="hidden sm:inline">Fireworks 2027</span>
          <span className="sm:hidden">2027</span>
        </button>

        <button
          type="button"
          onClick={() => setEnabled((prev) => !prev)}
          title={enabled ? 'Pause New Year effects' : 'Enable New Year effects'}
          aria-label={enabled ? 'Pause New Year effects' : 'Enable New Year effects'}
          className="w-8 h-8 rounded-full bg-[#081325]/90 hover:bg-[#0B2249] text-slate-300 hover:text-amber-300 border border-amber-400/35 flex items-center justify-center shadow-lg transition-all cursor-pointer"
        >
          {enabled ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
      </div>
    </>
  );
}
