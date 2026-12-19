'use client';

import React from 'react';
import Link from 'next/link';
import { useCmsContent } from '@/lib/useCmsContent';
import { ArrowUpRight, Star } from 'lucide-react';

interface ServiceTickerItem {
  title: string;
  href: string;
  category: string;
  logo?: string;
  badgeBg?: string;
}

const ROW_1_SERVICES: ServiceTickerItem[] = [
  // Marketplace Management
  { title: 'Amazon Account Mgmt', href: '/amazon-seller-account-management-services', category: 'Marketplace', logo: '/header-img/Amazon-logo.webp', badgeBg: 'bg-blue-50 text-[#0066FF] border-blue-200' },
  { title: 'Flipkart Account Mgmt', href: '/flipkart-account-management-services', category: 'Marketplace', logo: '/flipkart-logo.webp', badgeBg: 'bg-blue-50 text-[#0066FF] border-blue-200' },
  { title: 'Meesho Account Mgmt', href: '/meesho-account-management-services', category: 'Marketplace', logo: '/header-img/Meesho Logo.webp', badgeBg: 'bg-blue-50 text-[#0066FF] border-blue-200' },
  { title: 'Shopify Account Mgmt', href: '/shopify-store-management-services', category: 'Marketplace', logo: '/header-img/shopify_logo.png', badgeBg: 'bg-blue-50 text-[#0066FF] border-blue-200' },
  { title: 'Myntra Account Mgmt', href: '/myntra-account-management-services', category: 'Marketplace', logo: '/header-img/Myntra-logo.png', badgeBg: 'bg-blue-50 text-[#0066FF] border-blue-200' },
  { title: 'Amazon Product Listing', href: '/amazon-product-listing-catalogue-services', category: 'Marketplace', logo: '/header-img/Amazon-logo.webp', badgeBg: 'bg-blue-50 text-[#0066FF] border-blue-200' },
  { title: 'Etsy Account Mgmt', href: '/etsy-account-management-services', category: 'Marketplace', logo: '/header-img/Etsy-logo.png', badgeBg: 'bg-blue-50 text-[#0066FF] border-blue-200' },
  { title: 'Rating & Review Mgmt', href: '/ecommerce-rating-and-review-management-services', category: 'Marketplace', badgeBg: 'bg-amber-50 text-amber-600 border-amber-200' },
  { title: 'Ecommerce Cataloging', href: '/ecommerce-product-listing-services', category: 'Marketplace', logo: '/header-img/Arvian_Listing_Logo.png', badgeBg: 'bg-blue-50 text-[#0066FF] border-blue-200' },
  // Quick Commerce & Onboarding
  { title: 'Blinkit Onboarding', href: '/blinkit-seller-account-management-services', category: 'Quick Commerce', logo: '/header-img/Blinkit-logo.svg', badgeBg: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
  { title: 'Swiggy Instamart', href: '/swiggy-instamart-seller-account-management-and-onboarding', category: 'Quick Commerce', logo: '/instamart-logo.png', badgeBg: 'bg-orange-50 text-orange-600 border-orange-200' },
  { title: 'Zepto Seller Onboarding', href: '/zepto-seller-onboarding-and-account-management-service', category: 'Quick Commerce', logo: '/header-img/zepto-logo.webp', badgeBg: 'bg-purple-50 text-purple-600 border-purple-200' },
  { title: 'Ajio Seller Onboarding', href: '/ajio-seller-onboarding-services', category: 'Quick Commerce', logo: '/header-img/Ajio logo.png', badgeBg: 'bg-sky-50 text-sky-600 border-sky-200' },
  { title: 'Tata Cliq Onboarding', href: '/tata-cliq-seller-onboarding-services', category: 'Quick Commerce', logo: '/header-img/Tata-Cliq.webp', badgeBg: 'bg-rose-50 text-rose-600 border-rose-200' },
  { title: 'Nykaa Seller Onboarding', href: '/nykaa-seller-onboarding-services', category: 'Quick Commerce', logo: '/header-img/nykaa-logo.png', badgeBg: 'bg-pink-50 text-pink-600 border-pink-200' },
  { title: 'Myntra Onboarding', href: '/myntra-seller-onboarding-services', category: 'Quick Commerce', logo: '/header-img/Myntra-logo.png', badgeBg: 'bg-rose-50 text-rose-600 border-rose-200' },
];

const ROW_2_SERVICES: ServiceTickerItem[] = [
  // Ads & Performance Growth
  { title: 'Search Engine Optimization', href: '/seo-company-in-india', category: 'Growth & Ads', logo: '/header-img/SEO_logo.png', badgeBg: 'bg-blue-50 text-blue-700 border-blue-200' },
  { title: 'Meta Ads Management', href: '/meta-ads-management-company-in-india', category: 'Growth & Ads', logo: '/header-img/meta-ads-logo.png', badgeBg: 'bg-blue-50 text-[#0066FF] border-blue-200' },
  { title: 'Google Ads Management', href: '/google-ads-management-company-in-india', category: 'Growth & Ads', logo: '/header-img/Google Ads logo.avif', badgeBg: 'bg-red-50 text-red-600 border-red-200' },
  { title: 'Performance Marketing', href: '/performance-marketing-company-in-india', category: 'Growth & Ads', logo: '/header-img/Arvian_Performance_marketing_Logo.png', badgeBg: 'bg-purple-50 text-purple-700 border-purple-200' },
  { title: 'Social Media Optimization', href: '/social-media-optimization-company-in-india', category: 'Growth & Ads', logo: '/header-img/SMO_logo.jpg', badgeBg: 'bg-teal-50 text-teal-700 border-teal-200' },
  { title: 'WhatsApp Integration', href: '/whatsapp-integration-services', category: 'Marketing', logo: '/images/whatsapp_3991765.png', badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { title: 'SMS, Voice & WhatsApp Marketing', href: '/sms-voice-call-whatsapp-marketing-services', category: 'Marketing', logo: '/images/whatsapp_3991765.png', badgeBg: 'bg-blue-50 text-[#0066FF] border-blue-200' },
  { title: 'Graphic & A+ Design', href: '/graphic-design-company-in-india', category: 'Creative', logo: '/header-img/graphics-logo.webp', badgeBg: 'bg-pink-50 text-pink-700 border-pink-200' },
  // Brand Web Development
  { title: 'WordPress Development', href: '/ecommerce-service-provider-in-delhi', category: 'Web Dev', logo: '/header-img/wordpress_logo.png', badgeBg: 'bg-sky-50 text-sky-700 border-sky-200' },
  { title: 'Shopify Brand Stores', href: '/ecommerce-service-provider-in-delhi', category: 'Web Dev', logo: '/header-img/shopify_logo.png', badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { title: 'WooCommerce Development', href: '/ecommerce-service-provider-in-delhi', category: 'Web Dev', logo: '/header-img/wocommerce-logo.svg', badgeBg: 'bg-purple-50 text-purple-700 border-purple-200' },
  { title: 'Wix Ecommerce Setup', href: '/ecommerce-service-provider-in-delhi', category: 'Web Dev', logo: '/header-img/Wix_logo.png', badgeBg: 'bg-slate-100 text-slate-800 border-slate-300' },
  { title: 'Custom Next.js & React', href: '/ecommerce-service-provider-in-delhi', category: 'Web Dev', logo: '/header-img/custom-web.jpg', badgeBg: 'bg-blue-50 text-[#0066FF] border-blue-200' },
  { title: 'Website Maintenance', href: '/ecommerce-service-provider-in-delhi', category: 'Web Dev', logo: '/header-img/web-maint.jpg', badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
];

function ServicePill({ item, hoverBorderClass }: { item: ServiceTickerItem; hoverBorderClass: string }) {
  return (
    <Link
      href={item.href}
      className={`group flex items-center gap-3 px-4 py-2.5 bg-white/95 rounded-2xl border border-slate-200/90 shadow-[0_4px_15px_rgba(0,102,255,0.04)] hover:shadow-lg hover:shadow-blue-500/10 ${hoverBorderClass} hover:-translate-y-0.5 transition-all duration-300 flex-shrink-0`}
    >
      {item.logo ? (
        <img
          src={item.logo}
          alt={item.title}
          className="w-6 h-6 object-contain rounded-md shrink-0 group-hover:scale-110 transition-transform"
        />
      ) : (
        <Star className="w-5 h-5 fill-amber-400 text-amber-500 shrink-0 group-hover:scale-110 transition-transform" />
      )}
      <span className="text-[14px] font-extrabold text-slate-800 group-hover:text-[#0066FF] transition-colors whitespace-nowrap">
        {item.title}
      </span>
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.badgeBg}`}>
        {item.category}
      </span>
      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0066FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
    </Link>
  );
}

export default function HomeServicesTicker() {
  const { content } = useCmsContent();
  const hp = content?.homepage;
  const heading = hp?.servicesTickerHeading || 'Our Services';
  const subtitle = hp?.servicesTickerSubtitle || 'Complete growth ecosystem across 10+ marketplaces, quick commerce, performance ads & web development.';

  return (
    <section className="py-10 bg-gradient-to-b from-white via-slate-50/60 to-white overflow-hidden border-b border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="text-[11px] uppercase font-black text-[#0066FF] tracking-widest inline-flex items-center justify-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#0066FF] animate-pulse"></span>
            Comprehensive Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            {heading}
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-2">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Infinite Scrolling Marquees - Moving Left to Right */}
      <div className="relative w-full overflow-hidden space-y-4 py-2">
        {/* Left & Right Smooth Edge Fade Out Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none" />

        {/* ROW 1: Moving from Left to Right (animate-marquee-reverse) */}
        <div className="flex w-max animate-marquee-reverse gap-4.5 px-2">
          {ROW_1_SERVICES.map((item, idx) => (
            <ServicePill key={`row1-a-${idx}`} item={item} hoverBorderClass="hover:border-[#0066FF]/40" />
          ))}
          {ROW_1_SERVICES.map((item, idx) => (
            <ServicePill key={`row1-b-${idx}`} item={item} hoverBorderClass="hover:border-[#0066FF]/40" />
          ))}
        </div>

        {/* ROW 2: Moving from Left to Right (slightly different pace) */}
        <div className="flex w-max animate-marquee-reverse-fast gap-4.5 px-2">
          {ROW_2_SERVICES.map((item, idx) => (
            <ServicePill key={`row2-a-${idx}`} item={item} hoverBorderClass="hover:border-emerald-400/50" />
          ))}
          {ROW_2_SERVICES.map((item, idx) => (
            <ServicePill key={`row2-b-${idx}`} item={item} hoverBorderClass="hover:border-emerald-400/50" />
          ))}
        </div>
      </div>
    </section>
  );
}
