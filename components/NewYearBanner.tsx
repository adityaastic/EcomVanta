'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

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
  const items = [
    'Wishing All Brand Founders & Marketplace Sellers a Prosperous New Year 2027',
    'Scale Smarter Across Amazon, Flipkart, Blinkit, Zepto, Myntra & Shopify in 2027',
    'New Year 2027 — Built for Higher ROAS, Stronger Listings & Sustainable Brand Growth',
    'Thank You to Our 500+ Partner Brands for an Extraordinary Year Together',
  ];

  return (
    <div
      aria-label="Happy New Year 2027"
      className="relative w-full overflow-hidden bg-[#081325] text-slate-200 border-y border-slate-800/90"
    >
      <div className="py-2.5 animate-ny-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {items.map((text, i) => (
              <div
                key={`${dup}-${i}`}
                className="flex items-center gap-4 px-7 text-xs font-medium tracking-wide whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E5C17B]/12 border border-[#E5C17B]/35 text-[#F3D382] text-[10px] font-bold tracking-[0.14em] uppercase">
                  New Year 2027
                </span>
                <span className="text-slate-200/95">{text}</span>
                <span className="w-1 h-1 rounded-full bg-[#00C2FF]/70 shrink-0" />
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
    minutes: 30,
    seconds: 0,
    isNewYear: false,
  };

  const handleCelebrate = () => {
    window.dispatchEvent(new CustomEvent('ev-launch-fireworks', { detail: { count: 2 } }));
  };

  const units = [
    { label: 'Days', value: display.days },
    { label: 'Hours', value: display.hours },
    { label: 'Minutes', value: display.minutes },
    { label: 'Seconds', value: display.seconds },
  ];

  return (
    <section className="relative py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2rem] overflow-hidden bg-[#07101E] border border-slate-800/90 shadow-[0_24px_60px_-20px_rgba(8,19,37,0.5)]">
          {/* Real DSLR long-exposure midnight-navy champagne & blue fireworks backdrop */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/new-year/fireworks-backdrop.jpg"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-right opacity-90 pointer-events-none select-none animate-ny-kenburns"
          />

          {/* Smooth architectural navy gradient so left typography stays crisp & calm */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#07101E] via-[#07101E]/85 to-[#07101E]/25 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E5C17B]/45 to-transparent pointer-events-none"
          />

          <div className="relative z-10 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Message */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-[#E5C17B]/35 text-[#F3D382] text-[11px] font-bold tracking-[0.16em] uppercase backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5C17B]" />
                <span>Welcome 2027 • EcomVanta</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-black !text-white leading-[1.12] tracking-tight">
                Wishing You a{' '}
                <span className="text-[#F3D382]">Happy New Year 2027</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed font-normal">
                Thank you for trusting EcomVanta with your brand. Here is to stronger organic rankings, sharper ad efficiency, and record marketplace growth across India in 2027.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {onOpenPopup && (
                  <button
                    type="button"
                    onClick={onOpenPopup}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#0066FF] to-[#0052CC] hover:from-[#0052CC] hover:to-[#003FA3] text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
                  >
                    <span>Plan Your 2027 Growth Roadmap</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCelebrate}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-[#E5C17B]/35 text-[#F6DF9F] font-semibold text-sm backdrop-blur-sm transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#E5C17B]" />
                  <span>Celebrate</span>
                </button>
              </div>
            </div>

            {/* Right Clean Glass Countdown */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full max-w-md rounded-2xl bg-[#07101E]/70 backdrop-blur-md border border-white/12 p-5 sm:p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E5C17B]">
                    {display.isNewYear ? 'Happy New Year 2027' : 'Countdown to 2027'}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">IST</span>
                </div>

                {display.isNewYear ? (
                  <div className="py-4 text-center space-y-1.5">
                    <p className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                      Hello, <span className="text-[#F3D382]">2027</span>
                    </p>
                    <p className="text-xs text-slate-300">
                      Wishing your brand a landmark year of scale and success.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-4 gap-2.5">
                    {units.map((u) => (
                      <div
                        key={u.label}
                        className="rounded-xl bg-white/[0.05] border border-white/10 py-3 px-2 text-center"
                      >
                        <div className="text-2xl sm:text-[1.75rem] font-extrabold text-white tabular-nums leading-none">
                          {String(u.value).padStart(2, '0')}
                        </div>
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mt-1.5">
                          {u.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
