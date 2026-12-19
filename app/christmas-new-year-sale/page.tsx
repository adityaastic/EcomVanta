'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import ContactPopupModal from '@/components/ContactPopupModal';
import { SaleCountdown, SaleMarqueeRibbon } from '@/components/FestiveSaleShowcase';
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Gift,
  HelpCircle,
  Loader2,
  Mail,
  MapPin,
  Percent,
  Phone,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Store,
  Tag,
  TrendingUp,
  User,
} from 'lucide-react';

interface EligibleService {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  href: string;
  highlights: string[];
}

const ELIGIBLE_SERVICES: EligibleService[] = [
  {
    id: 'Amazon Account Management',
    name: 'Amazon Account Management',
    tagline: 'Seller Central & FBA Scaling',
    logo: '/ecommerce-logos/amazon.svg',
    href: '/amazon-seller-account-management-services',
    highlights: ['Listing SEO & A+ Content', 'PPC & ACoS Optimization', 'Account Health & Buy Box'],
  },
  {
    id: 'Flipkart Account Management',
    name: 'Flipkart Account Management',
    tagline: 'F-Assured & PLA Growth',
    logo: '/ecommerce-logos/flipkart.svg',
    href: '/flipkart-account-management-services',
    highlights: ['Catalog & Quality Score', 'PLA Campaigns & Promotions', 'Returns & Claims Recovery'],
  },
  {
    id: 'Myntra Account Management',
    name: 'Myntra Account Management',
    tagline: 'Fashion Brand Scaling & EORS',
    logo: '/ecommerce-logos/myntra.svg',
    href: '/myntra-account-management-services',
    highlights: ['Partner Portal & Style Tagging', 'PLA Ads & Visibility Boost', 'Size Charts & Return Reduction'],
  },
  {
    id: 'Meesho Account Management',
    name: 'Meesho Account Management',
    tagline: 'High-Volume Order Scaling',
    logo: '/ecommerce-logos/meesho.svg',
    href: '/meesho-account-management-services',
    highlights: ['Catalog Optimization & Pricing', 'Meesho Ads ROI Management', 'RTO & Claims Protection'],
  },
  {
    id: 'Shopify Store Management',
    name: 'Shopify Store Management',
    tagline: 'D2C Storefront & Conversion',
    logo: '/header-img/shopify_logo.png',
    href: '/shopify-store-management-services',
    highlights: ['CRO & Speed Optimization', 'Catalog & Collection SEO', 'Meta / Google Ads Funnel Sync'],
  },
  {
    id: 'Blinkit Account Management',
    name: 'Blinkit Account Management',
    tagline: '10-Minute Quick Commerce',
    logo: '/ecommerce-logos/blinkit.svg',
    href: '/blinkit-seller-account-management-services',
    highlights: ['Onboarding & Dark Store POs', 'Inventory Fill Rate Tracking', 'Search Ads & Promo Calendar'],
  },
  {
    id: 'Zepto Account Management',
    name: 'Zepto Account Management',
    tagline: 'PO, ASN & GRN Execution',
    logo: '/ecommerce-logos/zepto.svg',
    href: '/blogs/zepto-seller-registration-guide',
    highlights: ['Brand Portal & Catalogue Setup', 'City-wise Replenishment Sync', 'GRN & Payout Reconciliation'],
  },
  {
    id: 'AJIO Account Management',
    name: 'AJIO Account Management',
    tagline: 'JIT & Dropship Fashion Growth',
    logo: '/ecommerce-logos/ajio.svg',
    href: '/blogs/how-to-sell-on-ajio-seller-registration-guide',
    highlights: ['Seller Central Onboarding', 'Attribute & Lookbook Compliance', 'All Stars & Big Bold Sale Prep'],
  },
  {
    id: 'Etsy Account Management',
    name: 'Etsy Account Management',
    tagline: 'Global Handmade & Export Sales',
    logo: '/header-img/Etsy-logo.png',
    href: '/etsy-account-management-services',
    highlights: ['International Keyword SEO', 'Etsy Ads & Star Seller Badge', 'Global Pricing & Conversion'],
  },
];

const GROWTH_MONTHS = [
  {
    month: 'Month 1',
    badge: '3-Mo Bundle • 30% OFF',
    isBonus: false,
    title: 'Full Store Audit, SEO & Foundation',
    points: [
      'Deep catalog, keyword, pricing & competitor audit',
      'High-converting title, bullet & backend keyword rewrite',
      'Account health, suppression fixes & compliance cleanup',
    ],
  },
  {
    month: 'Month 2',
    badge: '3-Mo Bundle • 30% OFF',
    isBonus: false,
    title: 'Ad Scaling, ACoS Cut & Traffic Surge',
    points: [
      'Structured PPC / PLA campaign launch & negative keyword pruning',
      'New Year 2027 deals, coupons & promotional calendar execution',
      'Weekly transparent GMV, ROAS & SKU profitability reports',
    ],
  },
  {
    month: 'Month 3',
    badge: '3-Mo Bundle • 30% OFF',
    isBonus: false,
    title: 'Buy Box Dominance & Profit Scaling',
    points: [
      'Winner SKU scaling & inventory velocity forecasting',
      'Return / RTO reduction & review rating protection',
      'Full Q2–Q4 2027 multi-channel expansion roadmap',
    ],
  },
  {
    month: 'Bonus • +15 Days',
    badge: '15 DAYS FREE EXTRA',
    isBonus: true,
    title: 'Complimentary 15-Day Bonus Growth Sprint',
    points: [
      'Full uninterrupted account & ad management at ₹0 extra fee',
      'Days 91–105 campaign optimization to lock in peak sales momentum',
      'Complete 105-day ROI report & next-quarter scaling handover',
    ],
  },
];

const SALE_FAQS = [
  {
    q: 'How does the Flat 30% OFF + 15 Days FREE Extra festive offer work?',
    a: 'When you book 3 months together as a single upfront 3-month EcomVanta marketplace account management package during the festive sale window, you get a flat 30% discount on the total 3-month package fee PLUS 15 days FREE extra management (105 days total).',
  },
  {
    q: 'Is this 30% OFF + 15 Days FREE offer valid on 1-month (month-to-month) plans?',
    a: 'No. This festive discount is exclusively applicable when you book all 3 months together in one single 3-month package. It does not apply to standalone 1-month or month-by-month billing plans.',
  },
  {
    q: 'Which account management services are eligible for this 3-month bundle offer?',
    a: 'All 3-month marketplace account management packages are eligible — Amazon, Flipkart, Myntra, Meesho, Shopify, Blinkit, Zepto, AJIO, and Etsy. You can book a 3-month bundle for a single platform or combine multiple platforms together.',
  },
  {
    q: 'Can I combine multiple marketplaces under the same festive offer?',
    a: 'Yes! When you book 3 months together for 2 or more marketplaces (for example, Amazon + Flipkart, or Myntra + AJIO, or Blinkit + Zepto), you get Flat 30% OFF plus 15 days FREE extra on every 3-month marketplace package you onboard during this offer.',
  },
  {
    q: 'Do I get full account management during the 15 Days FREE Extra period?',
    a: 'Yes! Days 91 to 105 include the exact same full-stack account management, ad optimization, account health monitoring, and weekly reporting at ₹0 extra management fee.',
  },
  {
    q: 'Are there any hidden charges or extra onboarding fees?',
    a: 'No hidden charges. Your discounted 3-month bundle fee covers dedicated account management, catalog optimization, ad management, account health monitoring, and weekly reporting. Marketplace ad spend is paid directly to the platform.',
  },
  {
    q: 'Until when is the Christmas & Happy New Year 2027 offer valid?',
    a: 'This festive offer is valid through January 5, 2027 (or until our limited festive onboarding slots are filled). Submit the claim form below to lock your 30% discount + 15 free days rate immediately.',
  },
];

export default function ChristmasNewYearSalePage() {
  const [popupOpen, setPopupOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedService, setSelectedService] = useState('Amazon Account Management');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopyCode = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('ECOMVANT30').catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSelectPlatform = (serviceName: string) => {
    setSelectedService(serviceName);
    const el = document.getElementById('claim-offer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          city: formData.city,
          service: `${selectedService} (3-Month Package — 30% OFF + 15 Days FREE Extra)`,
          message: `[Christmas & New Year Sale — Code: ECOMVANT30 | 30% OFF + 15 Days FREE Extra on 3-Month Package] ${formData.message}`.trim(),
          sourcePage: 'Christmas & New Year Sale Page (30% OFF + 15 Days FREE on 3-Month Package)',
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
        setFormData({ name: '', phone: '', email: '', city: '', message: '' });
      } else {
        setError(data.error || 'Could not submit your offer claim. Please try again.');
      }
    } catch {
      setError('Network error. Please try again or call +91 878 724 9407 directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header onOpenPopup={() => setPopupOpen(true)} />

      <main className="min-h-screen pt-[80px] md:pt-[114px] bg-white">
        {/* Top Animated SALE • SALE • SALE Ticker */}
        <SaleMarqueeRibbon href="#claim-offer" />

        {/* FESTIVE HERO SECTION */}
        <section className="relative overflow-hidden bg-[#21030B] text-white pt-14 pb-16 sm:pt-18 sm:pb-20 lg:py-20">
          {/* Full-bleed Christmas & New Year Fireworks Background (zero overlay) */}
          <img
            src="/festive/christmas-new-year-bg.jpg"
            alt="Christmas and New Year fireworks festive background"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />

          {/* Cheerful Santa holding Happy New Year 2027 wooden sign — positioned left of FloatingActions */}
          <img
            src="/festive/santa-2027.png"
            alt="Santa Claus wishing Happy New Year 2027"
            className="hidden lg:block absolute right-20 xl:right-24 bottom-0 w-40 lg:w-44 xl:w-52 2xl:w-56 h-auto object-contain z-20 pointer-events-none select-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.6)]"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6 lg:pl-8 xl:pl-14">
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  {/* Red Pill Badge with Santa Cap perched on top-left corner */}
                  <span className="relative inline-flex items-center gap-2 pl-7 pr-4 py-1.5 rounded-full bg-gradient-to-r from-[#DC2626] to-[#B91C1C] text-white text-xs sm:text-sm font-extrabold tracking-wide shadow-lg shadow-black/40 border border-red-300/35">
                    <img
                      src="/festive/santa-cap.png"
                      alt="Santa cap"
                      className="absolute -top-5 -left-4 w-11 h-10 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] pointer-events-none select-none -rotate-6"
                    />
                    <Snowflake className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                    <span>Christmas &amp; New Year Special Offer</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500 text-slate-950 text-xs font-black shadow-lg shadow-black/35">
                    <Gift className="w-3.5 h-3.5" />
                    + 15 DAYS FREE EXTRA
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.45rem] font-black !text-white leading-[1.06] tracking-tight drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">
                  Flat{' '}
                  <span className="bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#F59E0B] bg-clip-text text-transparent">
                    30% OFF
                  </span>{' '}
                  on 3 Months Together
                  <span className="block text-xl sm:text-2xl lg:text-[1.75rem] text-white mt-3 font-extrabold drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                    Book a 3-Month Bundle Together &amp; Get{' '}
                    <span className="text-emerald-300">+ 15 Days FREE Extra</span>
                  </span>
                </h1>

                <p className="text-sm sm:text-base lg:text-[1.02rem] text-white/95 leading-relaxed max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] font-medium">
                  Make 2027 your highest-revenue year across Indian and global marketplaces. Book{' '}
                  <strong className="text-[#FDE047]">
                    all 3 months together in one single package to unlock Flat 30% OFF + 15 Days FREE Extra (105 days total)
                  </strong>{' '}
                  on Amazon, Flipkart, Myntra, Meesho, Shopify, Blinkit, Zepto, AJIO, or Etsy.{' '}
                  <span className="text-amber-200 font-semibold">(Valid on 3-month upfront bundle only — not on 1-month plans.)</span>
                </p>

                {/* Countdown */}
                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FACC15] drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                    <Clock className="w-4 h-4" />
                    <span>Offer Ends In:</span>
                  </div>
                  <SaleCountdown />
                </div>

                {/* Primary Hero CTAs */}
                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#claim-offer"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#FACC15] via-[#FDE047] to-[#EAB308] hover:from-[#FDE047] hover:to-[#FACC15] text-slate-950 font-black text-sm sm:text-base shadow-[0_14px_35px_rgba(0,0,0,0.45)] transition-all hover:-translate-y-0.5"
                  >
                    <span>Claim My 30% OFF Now</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <a
                    href="tel:+918787249407"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#1C040B]/85 hover:bg-[#3A0A19]/95 text-white font-bold text-sm sm:text-base border border-white/30 transition-all shadow-lg"
                  >
                    <Phone className="w-4 h-4 text-[#FACC15]" />
                    <span>+91 878 724 9407</span>
                  </a>
                </div>

                {/* Trust Strip */}
                <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/95 font-bold drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> Zero Hidden Fees
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#FACC15]" /> 500+ Brands Managed
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-amber-300" /> Free Store Audit Included
                  </span>
                </div>
              </div>

              {/* Right Column: Official Festive Voucher (offset cleanly so bottom-right Santa never obscures content) */}
              <div className="lg:col-span-5 lg:pr-14 xl:pr-20 lg:pb-10">
                <div className="relative rounded-3xl bg-[#1F040C]/80 border border-amber-400/55 p-6 sm:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.6)] space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#FACC15] text-xs font-black uppercase tracking-widest">
                      <Gift className="w-4 h-4" />
                      <span>Official Festive Voucher</span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#DC2626] text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                      LIMITED SLOTS
                    </span>
                  </div>

                  {/* 3-Month Upfront Bundle Eligibility Highlight */}
                  <div className="rounded-xl bg-amber-400/15 border border-amber-300/45 px-3.5 py-2 text-center">
                    <p className="text-xs font-extrabold text-[#FDE047] tracking-wide">
                      Book 3 Months Together → Flat 30% OFF + 15 Days FREE!
                    </p>
                    <p className="text-[10px] font-semibold text-rose-100/90 mt-0.5">
                      Single 3-Month Upfront Bundle Only • Not Valid on Month-by-Month Plans
                    </p>
                  </div>

                  {/* Unified 3-Month Bundle + 15 Days Free Visual (NOT month-by-month) */}
                  <div className="flex items-center gap-2.5 text-center">
                    <div className="flex-[1.35] rounded-2xl bg-gradient-to-b from-[#E11D48] via-[#DC2626] to-[#B91C1C] border border-red-300/40 py-4 px-3 shadow-md">
                      <p className="text-[10px] font-extrabold text-amber-200 uppercase tracking-wider">
                        3 Months Together
                      </p>
                      <p className="text-3xl sm:text-[2rem] font-black text-white mt-1 leading-none">
                        30% OFF
                      </p>
                      <p className="text-[10px] font-bold text-rose-100 uppercase mt-1.5">
                        One Single Bundle
                      </p>
                    </div>
                    <span className="text-[#FACC15] font-black text-lg select-none">+</span>
                    <div className="flex-1 rounded-2xl bg-gradient-to-b from-emerald-400 to-teal-600 border border-emerald-200/80 py-4 px-2.5 shadow-md">
                      <p className="text-[10px] font-black text-slate-950 uppercase tracking-wider">
                        Bonus Extra
                      </p>
                      <p className="text-3xl sm:text-[2rem] font-black text-slate-950 mt-1 leading-none">
                        +15 Days
                      </p>
                      <p className="text-[10px] font-black text-slate-950 uppercase mt-1.5">
                        FREE (105d Total)
                      </p>
                    </div>
                  </div>

                  {/* Coupon Code Box */}
                  <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#160309]/85 border-2 border-dashed border-amber-400/75 px-4 sm:px-5 py-3.5">
                    <div>
                      <p className="text-[11px] font-bold text-rose-100/80">
                        Use Promo Code:
                      </p>
                      <p className="text-xl sm:text-2xl font-black tracking-[0.14em] text-[#FACC15]">
                        ECOMVANT30
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] text-slate-950 font-black text-xs transition-colors cursor-pointer shadow-md shrink-0"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-rose-50/95">
                    {[
                      'Flat 30% OFF when you book 3 months together (not valid on 1-month plans)',
                      'BONUS: +15 Days FREE Extra included (105 Days Total)',
                      'Dedicated Key Account Manager • Weekly Growth Calls',
                      'FREE Listing, SEO & Ad Account Audit (Worth ₹10,000)',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mobile & Tablet Santa display cleanly below voucher */}
                <div className="flex lg:hidden justify-end mt-4 -mb-16 sm:-mb-20">
                  <img
                    src="/festive/santa-2027.png"
                    alt="Santa Claus wishing Happy New Year 2027"
                    className="w-40 sm:w-48 h-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] pointer-events-none select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ELIGIBLE ACCOUNT MANAGEMENT SERVICES */}
        <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-50 text-red-600 border border-red-200 text-xs font-black uppercase tracking-wider">
                <Tag className="w-3.5 h-3.5" />
                Applies to Every Platform
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Book 3 Months Together — Get Flat 30% OFF + 15 Days FREE Extra
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Click any marketplace below to pre-select your single 3-month bundle and lock in 30% OFF + 15 free extra days (105 days total — not valid on 1-month plans).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ELIGIBLE_SERVICES.map((srv) => {
                const isSelected = selectedService === srv.id;
                return (
                  <div
                    key={srv.id}
                    className={`rounded-3xl bg-white p-6 border transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl hover:-translate-y-1 ${
                      isSelected
                        ? 'border-red-500 ring-2 ring-red-500/20'
                        : 'border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center p-2.5 shrink-0">
                          <img
                            src={srv.logo}
                            alt={srv.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-red-600 to-amber-600 text-white text-[11px] font-black uppercase tracking-wide shadow-xs">
                          <Percent className="w-3 h-3" />
                          30% OFF + 15d Free
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg font-black text-slate-900">{srv.name}</h3>
                        <p className="text-xs font-semibold text-[#0066FF] mt-0.5">{srv.tagline}</p>
                      </div>

                      <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                        {srv.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 mt-5 border-t border-slate-100 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleSelectPlatform(srv.id)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-[#081325] hover:bg-red-600 text-white font-extrabold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Claim 30% OFF + 15d Free</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <Link
                        href={srv.href}
                        className="py-2.5 px-3.5 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#0066FF] font-bold text-xs transition-colors"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3-MONTH + 15 DAYS FREE GROWTH SPRINT ROADMAP */}
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 text-[#0066FF] border border-blue-200 text-xs font-black uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                105-Day Festive Growth Plan (3 Months + 15 Days FREE)
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                What Happens in Your 3 Months + 15 Free Extra Days
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                You pay 30% less and get 15 bonus days free — while receiving our complete, full-stack senior account management execution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {GROWTH_MONTHS.map((step, i) => (
                <div
                  key={step.month}
                  className={`relative rounded-3xl p-6 space-y-4 ${
                    step.isBonus
                      ? 'bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#081325] text-white border-2 border-emerald-400 shadow-xl shadow-emerald-900/20'
                      : 'bg-gradient-to-b from-slate-50 to-white border border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-11 h-11 rounded-2xl font-black text-base flex items-center justify-center shadow-md ${
                        step.isBonus
                          ? 'bg-emerald-300 text-slate-950 shadow-emerald-500/30'
                          : 'bg-[#0066FF] text-white shadow-blue-600/25'
                      }`}
                    >
                      {step.isBonus ? '+15' : `0${i + 1}`}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        step.isBonus
                          ? 'bg-amber-300 text-slate-950'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {step.badge}
                    </span>
                  </div>
                  <div>
                    <p
                      className={`text-xs font-black uppercase tracking-wider ${
                        step.isBonus ? 'text-emerald-200' : 'text-red-600'
                      }`}
                    >
                      {step.month}
                    </p>
                    <h3
                      className={`text-lg font-black mt-1 ${
                        step.isBonus ? '!text-white' : 'text-slate-900'
                      }`}
                    >
                      {step.title}
                    </h3>
                  </div>
                  <ul
                    className={`space-y-2.5 text-sm ${
                      step.isBonus ? 'text-emerald-50' : 'text-slate-600'
                    }`}
                  >
                    {step.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            step.isBonus ? 'text-emerald-300' : 'text-[#0066FF]'
                          }`}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CLAIM OFFER LEAD FORM */}
        <section
          id="claim-offer"
          className="py-16 lg:py-20 bg-gradient-to-br from-[#081325] via-[#1A1030] to-[#0B1E36] text-white scroll-mt-32"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2rem] bg-white text-slate-900 overflow-hidden shadow-2xl border border-amber-300/40 grid grid-cols-1 lg:grid-cols-12">
              {/* Left Offer Summary Panel */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#991B1B] via-[#B91C1C] to-[#081325] text-white p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-300 text-slate-950 text-[11px] font-black uppercase tracking-wider">
                    <Gift className="w-3.5 h-3.5" />
                    Code: ECOMVANT30
                  </span>
                  <h2 className="text-3xl font-black !text-white leading-tight">
                    Book 3 Months Together: Flat 30% OFF + 15 Days FREE Extra
                  </h2>
                  <p className="text-sm text-rose-100 leading-relaxed">
                    Fill in your details and our senior marketplace strategist will share your discounted 3-month upfront bundle
                    proposal (Flat 30% OFF + 15 Days FREE Extra = 105 Days Total) + a complimentary store audit within 2 business hours.
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/15 text-xs text-rose-100">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                    <a href="tel:+918787249407" className="font-bold hover:text-amber-200">
                      +91 878 724 9407 (Mon–Sat, 9 AM–7 PM)
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                    <a href="mailto:ecomvanta40@gmail.com" className="font-bold hover:text-amber-200">
                      ecomvanta40@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                    <span>No upfront payment required to lock your offer slot</span>
                  </div>
                </div>
              </div>

              {/* Right Form */}
              <div className="lg:col-span-7 p-7 sm:p-10">
                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900">
                      Your 30% OFF + 15 Days FREE Slot is Locked!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Thank you for claiming EcomVanta&apos;s Christmas &amp; Happy New Year Offer (Code:{' '}
                      <strong>ECOMVANT30</strong>). Our growth strategist will contact you shortly with your 3-month
                      discounted proposal + <strong>15 Days FREE Extra (105 Days Total)</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0066FF] text-white font-bold text-sm hover:bg-[#004ecc] transition-colors cursor-pointer"
                    >
                      Claim for Another Marketplace
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                      <h3 className="text-xl font-black text-slate-900">Claim Christmas &amp; New Year Offer</h3>
                      <span className="text-xs font-extrabold text-red-600 bg-red-50 px-2.5 py-1 rounded-full">
                        30% OFF + 15d FREE
                      </span>
                    </div>

                    {error && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Your full name"
                            className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 98XXXXXXXX"
                            className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Work Email *
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="you@brand.com"
                            className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          City
                        </label>
                        <div className="relative">
                          <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            placeholder="Delhi, Mumbai, Bengaluru..."
                            className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Select 3-Month Upfront Bundle (Flat 30% OFF + 15 Days FREE Extra) *
                      </label>
                      <div className="relative">
                        <Store className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <select
                          value={selectedService}
                          onChange={(e) => setSelectedService(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                        >
                          {ELIGIBLE_SERVICES.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name} — 3-Month Package (30% OFF + 15 Days FREE)
                            </option>
                          ))}
                          <option value="Multi-Marketplace Bundle (2+ Platforms)">
                            Multi-Marketplace Bundle (2+ Platforms) — 3-Month Package (30% OFF + 15 Days FREE)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Brand / Store Details (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Share your brand name, current marketplaces, or monthly sales goal..."
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-black text-sm sm:text-base shadow-lg shadow-red-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Locking Your 30% OFF Offer...</span>
                        </>
                      ) : (
                        <>
                          <span>Claim 30% OFF + 15 Days FREE Extra</span>
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-slate-500 text-center leading-relaxed">
                      By submitting this form, you agree to our{' '}
                      <Link href="/privacy-policy" className="text-[#0066FF] hover:underline font-semibold">
                        Privacy Policy
                      </Link>{' '}
                      and{' '}
                      <Link href="/terms-and-conditions" className="text-[#0066FF] hover:underline font-semibold">
                        Terms &amp; Conditions
                      </Link>
                      .
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SALE FAQs */}
        <section className="py-16 bg-slate-50 border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center justify-center gap-2">
                <HelpCircle className="w-7 h-7 text-red-600" />
                <span>Festive Offer FAQs</span>
              </h2>
              <p className="text-sm text-slate-600">
                Everything you need to know about our 3-month package 30% OFF + 15 Days FREE Extra offer.
              </p>
            </div>

            <div className="space-y-3.5">
              {SALE_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2"
                >
                  <h3 className="text-base font-extrabold text-slate-900">{faq.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />
      <ContactPopupModal
        isOpen={popupOpen}
        onClose={() => setPopupOpen(false)}
        sourcePage="Christmas & New Year Sale Page (30% OFF + 15 Days FREE - 3 Months)"
      />
    </>
  );
}
