'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, PartyPopper, Sparkles } from 'lucide-react';

// Target: January 1, 2027 00:00:00 IST
const NEW_YEAR_2027_TS = new Date('2027-01-01T00:00:00+05:30').getTime();

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isNewYear: boolean;
}

function getNewYearCountdown(): CountdownState {
  const diff = NEW_YEAR_2027_TS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isNewYear: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isNewYear: false,
  };
}

export function NewYearMarqueeRibbon() {
  const items = Array.from({ length: 6 });

  return (
    <div
      aria-label="Happy New Year 2027 Celebration"
      className="relative w-full overflow-hidden bg-gradient-to-r from-[#060E1F] via-[#0B1F42] to-[#060E1F] text-white border-y border-amber-400/40 shadow-[0_6px_24px_rgba(8,19,37,0.22)]"
    >
      <div className="py-2.5 animate-ny-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {items.map((_, i) => (
              <div
                key={`${dup}-${i}`}
                className="flex items-center gap-4 px-6 text-xs sm:text-sm font-extrabold tracking-wide whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-slate-950 font-black uppercase text-[10px] sm:text-[11px] shadow-xs">
                  <Sparkles className="w-3 h-3" />
                  HAPPY NEW YEAR 2027
                </span>
                <span className="text-amber-100">
                  Wishing All Brand Founders &amp; Sellers Record-Breaking Growth in 2027!
                </span>
                <span className="text-cyan-300 font-black">
                  Scale Amazon • Flipkart • Blinkit • Myntra • Shopify
                </span>
                <span className="text-amber-400">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

interface NewYearCelebrationBannerProps {
  onOpenPopup?: () => void;
}

export function NewYearCelebrationBanner({ onOpenPopup }: NewYearCelebrationBannerProps) {
  const [countdown, setCountdown] = useState<CountdownState | null>(null);

  useEffect(() => {
    setCountdown(getNewYearCountdown());
    const id = window.setInterval(() => {
      setCountdown(getNewYearCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const display = countdown || {
    days: 1,
    hours: 6,
    minutes: 55,
    seconds: 0,
    isNewYear: false,
  };

  const handleTriggerFireworks = () => {
    window.dispatchEvent(new CustomEvent('ev-launch-fireworks', { detail: { count: 5 } }));
  };

  const units = [
    { label: 'Days', value: display.days },
    { label: 'Hours', value: display.hours },
    { label: 'Mins', value: display.minutes },
    { label: 'Secs', value: display.seconds },
  ];

  return (
    <section className="relative py-8 sm:py-12 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#050B18] via-[#0B1D3B] to-[#081325] border border-amber-400/45 shadow-[0_24px_65px_-16px_rgba(8,19,37,0.55)] p-6 sm:p-10 lg:p-12">
          {/* Ambient Golden & Cyan Night-Sky Glows */}
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#00C2FF]/15 blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[220px] rounded-full bg-[#0066FF]/10 blur-3xl pointer-events-none" />

          {/* Decorative Animated SVG Firework Starbursts inside the banner */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="hidden md:block absolute -top-6 right-8 lg:right-16 w-40 h-40 opacity-50 pointer-events-none select-none ny-starburst-spin"
          >
            {Array.from({ length: 16 }).map((_, idx) => {
              const angle = (idx * 360) / 16;
              return (
                <g key={idx} transform={`rotate(${angle} 110 110)`}>
                  <line
                    x1="110"
                    y1="94"
                    x2="110"
                    y2={idx % 2 === 0 ? '24' : '46'}
                    stroke={idx % 2 === 0 ? '#FDE047' : '#38BDF8'}
                    strokeWidth={idx % 2 === 0 ? '2.2' : '1.4'}
                    strokeLinecap="round"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="110"
                    cy={idx % 2 === 0 ? '18' : '40'}
                    r={idx % 2 === 0 ? '3.5' : '2.2'}
                    fill={idx % 2 === 0 ? '#FACC15' : '#FB7185'}
                  />
                </g>
              );
            })}
            <circle cx="110" cy="110" r="6" fill="#FEF08A" />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="hidden lg:block absolute -bottom-8 left-6 w-32 h-32 opacity-35 pointer-events-none select-none ny-starburst-pulse"
          >
            {Array.from({ length: 12 }).map((_, idx) => {
              const angle = (idx * 360) / 12;
              return (
                <g key={idx} transform={`rotate(${angle} 90 90)`}>
                  <line
                    x1="90"
                    y1="76"
                    x2="90"
                    y2="24"
                    stroke={idx % 2 === 0 ? '#FACC15' : '#C084FC'}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="90" cy="18" r="3" fill="#FEF08A" />
                </g>
              );
            })}
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Celebration Copy */}
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-300/40 text-amber-200 text-xs font-black tracking-widest uppercase">
                <PartyPopper className="w-4 h-4 text-amber-300 shrink-0" />
                <span>New Year Celebration • Welcome 2027</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black !text-white leading-[1.1] tracking-tight">
                Cheers to a{' '}
                <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
                  Happy New Year 2027!
                </span>
              </h2>

              <p className="text-slate-200/90 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                From all of us at <strong className="text-amber-200">EcomVanta</strong>, wishing your brand unstoppable orders, record ROAS, and category leadership across Amazon, Flipkart, Blinkit, Zepto, Myntra &amp; Shopify in 2027.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={handleTriggerFireworks}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 text-slate-950 font-black text-sm shadow-[0_10px_28px_rgba(250,204,21,0.35)] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Burst Fireworks!</span>
                </button>

                {onOpenPopup && (
                  <button
                    type="button"
                    onClick={onOpenPopup}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm transition-all cursor-pointer"
                  >
                    <span>Plan Your 2027 Growth Strategy</span>
                    <ArrowRight className="w-4 h-4 text-amber-300" />
                  </button>
                )}
              </div>
            </div>

            {/* Right Live 2027 Countdown / Celebration Badge */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
              <div className="w-full max-w-md rounded-3xl bg-white/[0.06] backdrop-blur-md border border-amber-300/30 p-6 text-center shadow-2xl">
                <p className="text-[11px] font-black uppercase tracking-[0.22em] text-amber-300 mb-3">
                  {display.isNewYear ? '🎉 Welcome To 2027 🎉' : '✨ Countdown to 2027 ✨'}
                </p>

                {display.isNewYear ? (
                  <div className="py-3 space-y-2">
                    <p className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-amber-200 via-yellow-300 to-cyan-300 bg-clip-text text-transparent">
                      2027 IS HERE!
                    </p>
                    <p className="text-xs text-slate-200 font-semibold">
                      May this year bring 10X growth &amp; prosperity to your brand.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-4 gap-2 sm:gap-3">
                    {units.map((u) => (
                      <div
                        key={u.label}
                        className="rounded-2xl bg-[#050C1B]/85 border border-amber-300/30 py-3 px-1.5 shadow-inner"
                      >
                        <div className="text-2xl sm:text-3xl font-black text-white tabular-nums leading-none">
                          {String(u.value).padStart(2, '0')}
                        </div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300/90 mt-1.5">
                          {u.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-cyan-200 font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>New Year. New Milestones. Bigger Scale.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
