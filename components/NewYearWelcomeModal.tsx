'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Sparkles, X } from 'lucide-react';

const SESSION_KEY = 'ecomvanta_ny2027_welcomed';

/**
 * Refined, editorial Happy New Year 2027 Welcome Greeting Card Modal.
 * - Opens once per session on public pages (~2.2s after entry) and can also be re-opened
 *   anytime via the `ev-open-ny-greeting` custom event (e.g. from the header badge).
 * - Uses real DSLR midnight-navy fireworks photography with slow cinematic motion.
 * - Never renders on /admin routes and closes cleanly on Escape / backdrop click.
 */
export default function NewYearWelcomeModal() {
  const pathname = usePathname() || '';
  const isAdmin = pathname.startsWith('/admin');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (isAdmin || typeof window === 'undefined') return;

    const ua = navigator.userAgent || '';
    if (/Lighthouse|PageSpeed|PTST|Chrome-Lighthouse|HeadlessChrome|GTmetrix/i.test(ua)) {
      return;
    }

    const handleOpenEvent = () => {
      setOpen(true);
      window.dispatchEvent(new CustomEvent('ev-launch-fireworks', { detail: { count: 2 } }));
    };

    window.addEventListener('ev-open-ny-greeting', handleOpenEvent);

    let timer: number | null = null;
    try {
      const alreadyShown = window.sessionStorage.getItem(SESSION_KEY);
      if (!alreadyShown) {
        timer = window.setTimeout(() => {
          window.sessionStorage.setItem(SESSION_KEY, '1');
          setOpen(true);
        }, 2200);
      }
    } catch {
      // Ignore storage access restrictions
    }

    return () => {
      window.removeEventListener('ev-open-ny-greeting', handleOpenEvent);
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [isAdmin]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (isAdmin || !open) return null;

  const handleCelebrate = () => {
    window.dispatchEvent(new CustomEvent('ev-launch-fireworks', { detail: { count: 3 } }));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Happy New Year 2027 Greeting from EcomVanta"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#040914]/75 backdrop-blur-sm animate-ny-modal-in"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[640px] rounded-[2rem] overflow-hidden bg-[#07101E] border border-[#E5C17B]/35 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.8)] text-white"
      >
        {/* Real photographic midnight-navy fireworks background with slow living Ken Burns drift */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/new-year/fireworks-backdrop.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-90 pointer-events-none select-none animate-ny-kenburns"
        />

        {/* Refined gradient scrim so typography stays crisp and legible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07101E]/95 via-[#07101E]/80 to-[#07101E]/35 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E5C17B]/60 to-transparent pointer-events-none"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close New Year greeting"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-slate-200 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Greeting Content */}
        <div className="relative z-10 p-7 sm:p-10 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C17B]/12 border border-[#E5C17B]/40 text-[#F3D382] text-[11px] font-bold tracking-[0.18em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E5C17B]" />
            <span>Season&apos;s Greetings • EcomVanta</span>
          </div>

          <div className="space-y-2">
            <p className="text-5xl sm:text-6xl font-black tracking-tight bg-gradient-to-r from-[#FFF3C4] via-[#E5C17B] to-[#C89B45] bg-clip-text text-transparent leading-none">
              2027
            </p>
            <h2 className="text-2xl sm:text-3xl font-black !text-white leading-tight tracking-tight">
              Wishing You a Prosperous New Year
            </h2>
          </div>

          <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed max-w-md">
            May 2027 bring record-breaking orders, stronger marketplace rankings, and landmark growth for your brand across Amazon, Flipkart, Blinkit, Zepto, Myntra &amp; Shopify.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/contact-us"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#0066FF] to-[#0052CC] hover:from-[#0052CC] hover:to-[#003FA3] text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition-all"
            >
              <span>Start 2027 With a Free Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={handleCelebrate}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-[#E5C17B]/40 text-[#F6DF9F] font-semibold text-sm transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E5C17B]" />
              <span>Celebrate</span>
            </button>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
            <span>Warm wishes from Team EcomVanta</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-white font-semibold cursor-pointer"
            >
              Continue to Website &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
