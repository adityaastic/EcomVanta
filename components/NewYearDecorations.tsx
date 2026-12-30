'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * Delicate twinkling champagne-gold fairy light string draped neatly along the bottom
 * edge of the Header navbar or top edge of the Footer.
 * Pure SVG + GPU CSS opacity animation — zero layout shift, pointer-events: none.
 */
export function NewYearFairyLightGarland({
  variant = 'header',
}: {
  variant?: 'header' | 'footer';
}) {
  const bulbs = [
    { x: 40, y: 12, color: '#FACC15', delay: '0s' },
    { x: 110, y: 19, color: '#38BDF8', delay: '0.4s' },
    { x: 180, y: 14, color: '#FB7185', delay: '0.9s' },
    { x: 250, y: 9, color: '#FDE047', delay: '0.2s' },
    { x: 320, y: 17, color: '#C084FC', delay: '1.1s' },
    { x: 390, y: 20, color: '#FACC15', delay: '0.6s' },
    { x: 460, y: 12, color: '#34D399', delay: '0.1s' },
    { x: 530, y: 15, color: '#FDE047', delay: '0.8s' },
    { x: 600, y: 20, color: '#38BDF8', delay: '0.3s' },
    { x: 670, y: 13, color: '#FB7185', delay: '1.2s' },
    { x: 740, y: 9, color: '#FACC15', delay: '0.5s' },
    { x: 810, y: 18, color: '#FDE047', delay: '0.9s' },
    { x: 880, y: 19, color: '#C084FC', delay: '0.2s' },
    { x: 950, y: 11, color: '#38BDF8', delay: '0.7s' },
    { x: 1020, y: 16, color: '#FACC15', delay: '1.0s' },
    { x: 1090, y: 20, color: '#FB7185', delay: '0.4s' },
    { x: 1160, y: 12, color: '#34D399', delay: '0.8s' },
    { x: 1230, y: 10, color: '#FDE047', delay: '0.1s' },
    { x: 1300, y: 18, color: '#38BDF8', delay: '0.6s' },
    { x: 1370, y: 14, color: '#FACC15', delay: '1.1s' },
    { x: 1415, y: 9, color: '#FB7185', delay: '0.3s' },
  ];

  const isHeader = variant === 'header';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute left-0 right-0 w-full overflow-hidden ${
        isHeader ? '-bottom-[22px] h-[24px] z-40' : 'top-0 h-[28px] z-20'
      }`}
    >
      <svg
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        className="w-full h-full block"
        fill="none"
      >
        {/* Delicate scalloped golden festoon wire */}
        <path
          d="M0,3 Q120,24 240,5 T480,5 T720,5 T960,5 T1200,5 T1440,5"
          stroke={isHeader ? 'rgba(217, 119, 6, 0.45)' : 'rgba(250, 204, 21, 0.5)'}
          strokeWidth="1.25"
          fill="none"
        />
        {bulbs.map((b, i) => (
          <g
            key={i}
            className="ny-garland-bulb"
            style={{ animationDelay: b.delay }}
          >
            {/* Soft aura glow */}
            <circle cx={b.x} cy={b.y} r="6" fill={b.color} opacity="0.22" />
            {/* Bulb core */}
            <circle cx={b.x} cy={b.y} r="2.7" fill={b.color} />
            <circle cx={b.x - 0.6} cy={b.y - 0.6} r="0.9" fill="#FFFFFF" opacity="0.9" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Festive New Year 2027 Celebration Arch & Starburst Seam placed right above
 * the dark ContactSection — with golden bunting pennants, glowing 2027 emblem,
 * and animated firework starbursts. Auto-pauses off-screen via IntersectionObserver.
 */
export function NewYearCelebrationDivider() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pennants = [
    { x: 40, color: '#FACC15' },
    { x: 115, color: '#0066FF' },
    { x: 190, color: '#FB7185' },
    { x: 265, color: '#38BDF8' },
    { x: 340, color: '#FDE047' },
    { x: 415, color: '#C084FC' },
    { x: 1025, color: '#C084FC' },
    { x: 1100, color: '#FDE047' },
    { x: 1175, color: '#38BDF8' },
    { x: 1250, color: '#FB7185' },
    { x: 1325, color: '#0066FF' },
    { x: 1400, color: '#FACC15' },
  ];

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`relative w-full bg-gradient-to-b from-white via-amber-50/40 to-[#07101E] overflow-hidden select-none pointer-events-none pt-4 pb-2 ${
        isVisible ? 'ny-divider-active' : 'ny-divider-paused'
      }`}
    >
      {/* Top Celebration Bunting Flags */}
      <svg
        viewBox="0 0 1440 76"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-16 block"
        fill="none"
      >
        <path
          d="M0,10 Q360,54 720,18 Q1080,54 1440,10"
          stroke="rgba(217, 119, 6, 0.55)"
          strokeWidth="1.8"
        />
        {pennants.map((p, idx) => (
          <polygon
            key={idx}
            points={`${p.x - 18},22 ${p.x + 18},22 ${p.x},54`}
            fill={p.color}
            opacity="0.9"
          />
        ))}
      </svg>

      {/* Center Glowing "HAPPY NEW YEAR 2027" Emblem Pill */}
      <div className="relative z-10 flex items-center justify-center -mt-6 sm:-mt-8 pb-4 px-4">
        <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#081325] via-[#0F254A] to-[#081325] border border-amber-400/60 shadow-[0_10px_30px_rgba(250,204,21,0.25)]">
          <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping" />
          <span className="text-xs sm:text-sm font-black tracking-[0.2em] uppercase bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
            ✦ Celebrating Happy New Year 2027 ✦
          </span>
          <span className="w-2 h-2 rounded-full bg-cyan-300 animate-ping" />
        </div>
      </div>
    </div>
  );
}

/**
 * Ambient animated CSS/SVG golden firework starbursts nestled inside the dark Footer corners.
 * Pure CSS GPU transforms, auto-paused off-screen, pointer-events: none.
 */
export function FooterNewYearFireworks() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const renderBurst = (colorA: string, colorB: string, rays = 14) => (
    <svg viewBox="0 0 180 180" className="w-full h-full" fill="none">
      {Array.from({ length: rays }).map((_, idx) => {
        const angle = (idx * 360) / rays;
        const isMain = idx % 2 === 0;
        return (
          <g key={idx} transform={`rotate(${angle} 90 90)`}>
            <line
              x1="90"
              y1="78"
              x2="90"
              y2={isMain ? '18' : '38'}
              stroke={isMain ? colorA : colorB}
              strokeWidth={isMain ? '2.2' : '1.4'}
              strokeLinecap="round"
              strokeDasharray="5 5"
            />
            <circle
              cx="90"
              cy={isMain ? '12' : '32'}
              r={isMain ? '3.4' : '2.1'}
              fill={isMain ? colorA : '#FFFFFF'}
            />
          </g>
        );
      })}
      <circle cx="90" cy="90" r="5" fill="#FEF08A" />
    </svg>
  );

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden z-[1] ${
        isVisible ? 'ny-footer-bursts-active' : 'ny-footer-bursts-paused'
      }`}
    >
      {/* Left Golden/Cyan Firework Burst */}
      <div className="absolute -left-8 bottom-8 w-36 sm:w-48 h-36 sm:h-48 opacity-30 ny-starburst-pulse">
        {renderBurst('#FACC15', '#38BDF8', 16)}
      </div>

      {/* Right Champagne/Rose Firework Burst */}
      <div className="absolute right-4 sm:right-14 top-10 w-32 sm:w-44 h-32 sm:h-44 opacity-25 ny-starburst-spin">
        {renderBurst('#FDE047', '#FB7185', 14)}
      </div>

      {/* Subtle Floating 2027 Watermark Glow at Bottom-Right */}
      <div className="hidden lg:block absolute right-10 bottom-5 text-6xl font-black tracking-tighter text-amber-300/[0.08] select-none">
        2027
      </div>
    </div>
  );
}
