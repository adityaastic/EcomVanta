'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  Gift,
  Percent,
  Sparkles,
  Snowflake,
  Tag,
  Check,
} from 'lucide-react';

// Offer valid through January 5, 2027 23:59:59 IST
const SALE_END_TIMESTAMP = new Date('2027-01-05T23:59:59+05:30').getTime();

export const SALE_PLATFORMS = [
  { name: 'Amazon', slug: '/amazon-seller-account-management-services', logo: '/ecommerce-logos/amazon.svg' },
  { name: 'Flipkart', slug: '/flipkart-account-management-services', logo: '/ecommerce-logos/flipkart.svg' },
  { name: 'Myntra', slug: '/myntra-account-management-services', logo: '/ecommerce-logos/myntra.svg' },
  { name: 'Meesho', slug: '/meesho-account-management-services', logo: '/ecommerce-logos/meesho.svg' },
  { name: 'Shopify', slug: '/shopify-store-management-services', logo: '/header-img/shopify_logo.png' },
  { name: 'Blinkit', slug: '/blinkit-seller-account-management-services', logo: '/ecommerce-logos/blinkit.svg' },
  { name: 'Zepto', slug: '/contact-us', logo: '/ecommerce-logos/zepto.svg' },
  { name: 'AJIO', slug: '/contact-us', logo: '/ecommerce-logos/ajio.svg' },
  { name: 'Etsy', slug: '/etsy-account-management-services', logo: '/header-img/Etsy-logo.png' },
];

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, SALE_END_TIMESTAMP - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function SaleCountdown({ compact = false }: { compact?: boolean }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const display = timeLeft || { days: 20, hours: 8, minutes: 30, seconds: 0 };
  const units = [
    { label: 'Days', value: display.days },
    { label: 'Hrs', value: display.hours },
    { label: 'Mins', value: display.minutes },
    { label: 'Secs', value: display.seconds },
  ];

  return (
    <div className={`flex items-center ${compact ? 'gap-2' : 'gap-2.5 sm:gap-3'}`}>
      {units.map((u) => (
        <div
          key={u.label}
          className={`flex flex-col items-center justify-center rounded-xl bg-[#270611]/85 border border-white/20 backdrop-blur-md shadow-md ${
            compact ? 'min-w-[52px] px-2 py-1.5' : 'min-w-[64px] sm:min-w-[74px] px-2.5 py-2.5'
          }`}
        >
          <span
            className={`font-black text-white tabular-nums leading-none ${
              compact ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            {String(u.value).padStart(2, '0')}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-200/90 mt-1">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function SaleMarqueeRibbon({ href = '/christmas-new-year-sale' }: { href?: string }) {
  const items = Array.from({ length: 6 });

  return (
    <Link
      href={href}
      aria-label="Christmas and Happy New Year Sale - Flat 30% Off on Any 3-Month Account Management Plan"
      className="block w-full overflow-hidden bg-gradient-to-r from-[#991B1B] via-[#DC2626] to-[#B45309] text-white border-y border-amber-300/40 shadow-md group"
    >
      <div className="py-2.5 animate-sale-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {items.map((_, i) => (
              <div key={`${dup}-${i}`} className="flex items-center gap-4 px-5 text-xs sm:text-sm font-black tracking-wide whitespace-nowrap">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-300 text-slate-950 font-black uppercase text-[11px] shadow-xs">
                  <Sparkles className="w-3 h-3" />
                  SALE • SALE • SALE
                </span>
                <span className="text-white">
                  Christmas &amp; Happy New Year Offer 2027:
                </span>
                <span className="text-amber-200 underline decoration-amber-300/70 underline-offset-4">
                  FLAT 30% OFF
                </span>
                <span className="text-white/95">
                  on ANY 3-Month Account Management Plan
                </span>
                <span className="inline-flex items-center gap-1 text-amber-200 group-hover:translate-x-0.5 transition-transform">
                  Claim Now <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-amber-300/70">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Link>
  );
}

interface HomeFestiveSaleSectionProps {
  onClaimPopup?: () => void;
}

export function HomeFestiveSaleSection({ onClaimPopup }: HomeFestiveSaleSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('ECOMVANT30').catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="festive-sale-offer"
      className="relative py-10 sm:py-14 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2rem] overflow-hidden bg-[#1D030A] border border-amber-400/45 shadow-[0_25px_70px_-15px_rgba(185,28,28,0.45)]">
          {/* Full-bleed Christmas & New Year Fireworks Background */}
          <img
            src="/festive/christmas-new-year-bg.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2A040E]/92 via-[#420716]/82 to-[#20030C]/80 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D030A]/85 via-transparent to-[#1D030A]/40 pointer-events-none" />

          {/* Top SALE • SALE • SALE Strip inside card */}
          <div className="relative z-10">
            <SaleMarqueeRibbon href="/christmas-new-year-sale" />
          </div>

          <div className="relative z-10 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 space-y-5 text-white">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-red-600 to-rose-500 text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-red-600/30 border border-red-300/30">
                  <Gift className="w-3.5 h-3.5" />
                  Christmas &amp; Happy New Year Offer
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400/15 text-amber-200 text-xs font-extrabold border border-amber-300/30">
                  <Snowflake className="w-3.5 h-3.5" />
                  Limited Festive Slots
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black !text-white leading-[1.08] tracking-tight">
                  FLAT{' '}
                  <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent">
                    30% OFF
                  </span>{' '}
                  on 3-Month Plans
                </h2>
                <p className="text-lg sm:text-xl font-bold text-rose-100">
                  On ANY 3-Month Marketplace Account Management Plan
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-2xl">
                Kickstart 2027 with higher marketplace sales and lower ACoS. Book{' '}
                <strong className="text-amber-200">any 3-month plan and get flat 30% OFF across all 3 months</strong> across Amazon, Flipkart,
                Myntra, Meesho, Shopify, Blinkit, Zepto, AJIO, or Etsy — including a free store audit and dedicated account manager.
              </p>

              {/* Eligible Platforms Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['Amazon', 'Flipkart', 'Myntra', 'Meesho', 'Shopify', 'Blinkit', 'Zepto', 'AJIO', 'Etsy'].map(
                  (platform) => (
                    <span
                      key={platform}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-white"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      {platform}
                    </span>
                  )
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/christmas-new-year-sale#claim-offer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-gradient-to-r from-[#FACC15] via-[#FDE047] to-[#EAB308] hover:from-[#FDE047] hover:to-[#FACC15] text-slate-950 font-black text-sm sm:text-base shadow-[0_12px_30px_rgba(250,204,21,0.4)] transition-all hover:-translate-y-0.5"
                >
                  <span>Claim 30% OFF Offer</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>

                {onClaimPopup ? (
                  <button
                    type="button"
                    onClick={onClaimPopup}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#240610]/80 hover:bg-[#3A0A19]/90 text-white font-bold text-sm border border-white/25 backdrop-blur-md transition-all cursor-pointer"
                  >
                    <span>Book Free Strategy Call</span>
                  </button>
                ) : (
                  <Link
                    href="/christmas-new-year-sale"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#240610]/80 hover:bg-[#3A0A19]/90 text-white font-bold text-sm border border-white/25 backdrop-blur-md transition-all"
                  >
                    <span>View Full Offer Details</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Right Offer Pass Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-[#270611]/88 backdrop-blur-xl border border-amber-400/45 p-6 sm:p-7 space-y-5 shadow-[0_25px_60px_rgba(0,0,0,0.5)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-amber-300">
                    <Tag className="w-4 h-4" />
                    Festive Savings Pass
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-black uppercase">
                    On Any 3-Month Plan
                  </span>
                </div>

                {/* Big 30% OFF Visual Callout */}
                <div className="rounded-2xl bg-gradient-to-br from-red-600/90 via-rose-600/90 to-amber-600/90 p-5 text-center border border-amber-200/30 shadow-inner">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-black uppercase tracking-[0.2em] text-amber-100">
                    <Percent className="w-3.5 h-3.5" />
                    <span>Christmas + New Year 2027</span>
                  </div>
                  <div className="text-5xl sm:text-6xl font-black text-white tracking-tight mt-1">
                    30% OFF
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-amber-100 mt-1">
                    Choose Any 3-Month Plan • Month 1 + 2 + 3
                  </p>
                </div>

                {/* Promo Code Copy Box */}
                <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-950/60 border border-dashed border-amber-300/60 px-4 py-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                      Offer Code
                    </p>
                    <p className="text-lg font-black tracking-widest text-amber-300">
                      ECOMVANT30
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>

                {/* Countdown */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-200">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Offer Ends Soon:</span>
                  </div>
                  <SaleCountdown compact />
                </div>

                <Link
                  href="/christmas-new-year-sale"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-extrabold transition-colors"
                >
                  <span>Explore All 9 Eligible Marketplace Plans</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
