'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  Gift,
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
          className={`flex flex-col items-center justify-center rounded-xl bg-[#1F040C]/85 border border-white/25 shadow-md ${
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
      aria-label="Christmas and Happy New Year Sale - Book 3 Months Together for Flat 30% Off plus 15 Days Free Extra"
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
                  when you Book 3 Months Together + <strong className="text-emerald-300">15 DAYS FREE EXTRA</strong>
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
        <div className="relative rounded-[2rem] overflow-hidden bg-[#21030B] border border-amber-400/50 shadow-[0_25px_70px_-15px_rgba(185,28,28,0.45)]">
          {/* Full-bleed Christmas & New Year Fireworks Background (zero overlay) */}
          <img
            src="/festive/christmas-new-year-bg.jpg"
            alt="Christmas and New Year fireworks festive background"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />

          {/* Cheerful Santa holding Happy New Year 2027 sign in bottom-right corner */}
          <img
            src="/festive/santa-2027.png"
            alt="Santa Claus wishing Happy New Year 2027"
            className="hidden lg:block absolute right-1 xl:right-3 bottom-0 w-36 xl:w-44 h-auto object-contain z-20 pointer-events-none select-none drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
          />

          {/* Top SALE • SALE • SALE Strip inside card */}
          <div className="relative z-10">
            <SaleMarqueeRibbon href="/christmas-new-year-sale" />
          </div>

          <div className="relative z-10 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 space-y-5 text-white lg:pl-4">
              <div className="flex flex-wrap items-center gap-3 pt-3">
                {/* Red Pill Badge with Santa Cap perched on top-left corner */}
                <span className="relative inline-flex items-center gap-1.5 pl-7 pr-4 py-1.5 rounded-full bg-gradient-to-r from-[#DC2626] to-[#B91C1C] text-white text-xs font-black tracking-wide shadow-lg shadow-black/40 border border-red-300/35">
                  <img
                    src="/festive/santa-cap.png"
                    alt="Santa cap"
                    className="absolute -top-5 -left-4 w-11 h-10 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] pointer-events-none select-none -rotate-6"
                  />
                  <Snowflake className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                  <span>Christmas &amp; New Year Special Offer</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500 text-slate-950 text-xs font-black shadow-md">
                  <Gift className="w-3.5 h-3.5" />
                  + 15 Days FREE Extra
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black !text-white leading-[1.08] tracking-tight drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)]">
                  FLAT{' '}
                  <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent">
                    30% OFF
                  </span>{' '}
                  on 3 Months Together
                </h2>
                <p className="text-lg sm:text-xl font-bold text-emerald-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                  Book 3 Months Together &amp; Get +15 Days FREE Extra (105 Days Total!)
                </p>
              </div>

              <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] font-medium">
                Kickstart 2027 with higher marketplace sales and lower ACoS. Book{' '}
                <strong className="text-amber-200">all 3 months together in one single bundle to get Flat 30% OFF + 15 Days FREE Extra</strong> across Amazon, Flipkart,
                Myntra, Meesho, Shopify, Blinkit, Zepto, AJIO, or Etsy.{' '}
                <span className="text-amber-200 font-semibold">(Valid on 3-month upfront bundle only — not on 1-month plans.)</span>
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
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#1C040B]/85 hover:bg-[#3A0A19]/95 text-white font-bold text-sm border border-white/30 transition-all cursor-pointer shadow-lg"
                  >
                    <span>Book Free Strategy Call</span>
                  </button>
                ) : (
                  <Link
                    href="/christmas-new-year-sale"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#1C040B]/85 hover:bg-[#3A0A19]/95 text-white font-bold text-sm border border-white/30 transition-all shadow-lg"
                  >
                    <span>View Full Offer Details</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Right Offer Pass Card (padded cleanly so bottom-right Santa never covers card controls) */}
            <div className="lg:col-span-5 lg:pr-12 xl:pr-16 lg:pb-8">
              <div className="relative rounded-3xl bg-[#1F040C]/80 border border-amber-400/55 p-6 sm:p-7 space-y-5 shadow-[0_25px_60px_rgba(0,0,0,0.55)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#FACC15]">
                    <Tag className="w-4 h-4" />
                    Official Festive Voucher
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#DC2626] text-white text-[10px] font-black uppercase">
                    Limited Slots
                  </span>
                </div>

                {/* 3-Month Upfront Bundle Eligibility Strip */}
                <div className="rounded-xl bg-amber-400/15 border border-amber-300/45 px-3 py-2 text-center">
                  <p className="text-[11px] font-extrabold text-[#FDE047]">
                    Book 3 Months Together — Not Valid on 1-Month Plans
                  </p>
                </div>

                {/* Unified 3-Month Bundle + 15 Days FREE Visual (NOT month-by-month) */}
                <div className="flex items-center gap-2 text-center">
                  <div className="flex-[1.35] rounded-2xl bg-gradient-to-b from-[#E11D48] via-[#DC2626] to-[#B91C1C] border border-red-300/40 py-3.5 px-2.5 shadow-md">
                    <p className="text-[9px] font-extrabold text-amber-200 uppercase tracking-wider">
                      3 Months Together
                    </p>
                    <p className="text-2xl sm:text-[1.65rem] font-black text-white leading-none mt-1">
                      30% OFF
                    </p>
                    <p className="text-[9px] font-bold text-rose-100 uppercase mt-1">
                      Upfront Bundle
                    </p>
                  </div>
                  <span className="text-[#FACC15] font-black text-base select-none">+</span>
                  <div className="flex-1 rounded-2xl bg-gradient-to-b from-emerald-400 to-teal-600 border border-emerald-200/80 py-3.5 px-2 shadow-md">
                    <p className="text-[9px] font-black text-slate-950 uppercase tracking-wider">
                      Bonus Extra
                    </p>
                    <p className="text-2xl sm:text-[1.65rem] font-black text-slate-950 leading-none mt-1">
                      +15 Days
                    </p>
                    <p className="text-[9px] font-black text-slate-950 uppercase mt-1">
                      FREE (105d)
                    </p>
                  </div>
                </div>

                {/* Promo Code Copy Box */}
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#160309]/85 border-2 border-dashed border-amber-400/75 px-4 py-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-rose-100/80">
                      Use Promo Code:
                    </p>
                    <p className="text-lg sm:text-xl font-black tracking-widest text-[#FACC15]">
                      ECOMVANT30
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] text-slate-950 font-black text-xs transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>

                {/* Countdown */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#FACC15]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Offer Ends In:</span>
                  </div>
                  <SaleCountdown compact />
                </div>

                <Link
                  href="/christmas-new-year-sale"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-extrabold transition-colors"
                >
                  <span>Explore All 9 Eligible 3-Month Plans (+15 Days Free)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Mobile & Tablet Santa display cleanly below card */}
              <div className="flex lg:hidden justify-end mt-4 -mb-6 sm:-mb-10">
                <img
                  src="/festive/santa-2027.png"
                  alt="Santa Claus wishing Happy New Year 2027"
                  className="w-36 sm:w-44 h-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] pointer-events-none select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
