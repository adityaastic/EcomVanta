'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCmsContent } from '@/lib/useCmsContent';
import { 
  Mail, 
  Phone, 
  Clock, 
  ChevronDown, 
  Menu, 
  X, 
  Store, 
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Download,
  FileText,
  Star,
  MessageCircle,
  PhoneCall,
  Users,
  Briefcase
} from 'lucide-react';

interface HeaderProps {
  onOpenPopup?: () => void;
}

export default function Header({ onOpenPopup }: HeaderProps) {
  const { content } = useCmsContent();
  const branding = content.branding;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileCaseStudiesOpen, setMobileCaseStudiesOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,102,255,0.06)] border-b border-slate-100 transition-all duration-300">
        {/* Top bar */}
        <div className="bg-[#081325] text-xs text-slate-300 py-2 hidden md:block border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-4">
            <div className="flex items-center gap-5 whitespace-nowrap">
              <a 
                href={`mailto:${branding.email || 'ecomvanta40@gmail.com'}`} 
                className="flex items-center gap-1.5 hover:text-[#00C2FF] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#00C2FF] shrink-0" />
                <span className="font-medium">{branding.email || 'ecomvanta40@gmail.com'}</span>
              </a>
              <a 
                href={`tel:${branding.topbarPhone || '+918787249407'}`} 
                className="flex items-center gap-1.5 hover:text-[#00C2FF] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#00C2FF] shrink-0" />
                <span className="font-medium">Direct Support: {branding.tollFreePhone || '+91 878 724 9407'}</span>
              </a>
            </div>
            <div className="flex items-center gap-4 text-slate-300 whitespace-nowrap">
              <div className="hidden xl:flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#00C2FF] shrink-0" />
                <span>{branding.workingHours || '9:00 AM to 7:00 PM (Mon - Sat)'}</span>
              </div>
              <a 
                href="/sitemap.xml" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#00C2FF] transition-colors text-slate-300 font-medium"
                title="Sitemap"
              >
                Sitemap
              </a>
              <Link
                href="/christmas-new-year-sale"
                className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-gradient-to-r from-red-600 to-amber-500 text-white text-[11px] font-black border border-amber-300/40 shadow-sm hover:brightness-110 transition-all"
              >
                <Sparkles className="w-3 h-3 shrink-0" /> SALE: 30% OFF + 15d FREE (3 Months Together) &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Main Navigation Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-4 xl:gap-6 h-20">
            {/* Brand Logo with Festive Santa Cap */}
            <Link href="/" className="relative shrink-0 flex items-center py-2 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/festive/santa-cap.webp"
                alt=""
                aria-hidden="true"
                width={320}
                height={297}
                decoding="async"
                className="pointer-events-none select-none absolute -top-0.5 left-[14%] w-7 sm:w-8 md:w-9 h-auto z-10 -rotate-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-105"
              />
              <img 
                src={branding.headerLogo || '/images/ecomvanta-logo.png'} 
                alt={branding.siteName || 'EcomVanta'} 
                className="h-12 sm:h-14 md:h-15 w-auto object-contain max-w-[175px] xl:max-w-[210px] transition-transform duration-300 group-hover:scale-102"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13.5px] xl:text-sm font-semibold text-slate-800 whitespace-nowrap">
              <Link href="/" className="hover:text-[#0066FF] transition-colors py-2 whitespace-nowrap">
                Home
              </Link>

              {/* Services with Full Mega Menu */}
              <div className="relative menuItem py-5 cursor-pointer group">
                <span className="flex items-center gap-1 hover:text-[#0066FF] transition-colors font-semibold whitespace-nowrap">
                  Services
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 text-slate-500 group-hover:text-[#0066FF]" />
                </span>

                <div className="megaMenu fixed left-1/2 -translate-x-1/2 top-[112px] w-[92vw] max-w-[1240px] bg-white p-8 rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,102,255,0.18)] border border-blue-100 z-50">
                  <div className="grid grid-cols-4 gap-8">
                    {/* Col 1: Marketplace Management */}
                    <div className="border-r border-slate-100 pr-6">
                      <h3 className="text-xs font-black text-[#0066FF] tracking-wide mb-5 pb-2 border-b border-blue-100 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#0066FF]"></span>
                        Marketplace Management
                      </h3>
                      <div className="flex flex-col space-y-3 text-sm">
                        <Link href="/amazon-seller-account-management-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Amazon-logo.webp" alt="Amazon" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Amazon Account Mgmt</span>
                        </Link>
                        <Link href="/flipkart-account-management-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Flipkart-logo.jpg" alt="Flipkart" width={24} height={24} className="w-5 h-5 object-contain rounded" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Flipkart Account Mgmt</span>
                        </Link>
                        <Link href="/meesho-account-management-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Meesho Logo.webp" alt="Meesho" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Meesho Account Mgmt</span>
                        </Link>
                        <Link href="/shopify-store-management-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <ShoppingBag className="w-5 h-5 text-[#0066FF]" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Shopify Account Mgmt</span>
                        </Link>
                        <Link href="/myntra-account-management-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Store className="w-5 h-5 text-[#0066FF]" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Myntra Account Mgmt</span>
                        </Link>
                        <Link href="/amazon-product-listing-catalogue-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Amazon-logo.webp" alt="Amazon" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Amazon Product Listing</span>
                        </Link>
                        <Link href="/etsy-account-management-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Etsy-logo.png" alt="Etsy" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Etsy Account Mgmt</span>
                        </Link>
                        <Link href="/ecommerce-rating-and-review-management-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <div className="w-5 h-5 rounded-md bg-amber-50 flex items-center justify-center text-amber-500 flex-shrink-0">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                          </div>
                          <span className="group-hover/item:translate-x-1 transition-transform font-bold text-[#0066FF]">Rating & Review Mgmt</span>
                        </Link>
                        <Link href="/ecommerce-product-listing-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Arvian_Listing_Logo.png" alt="Listing" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Ecommerce Cataloging</span>
                        </Link>
                      </div>
                    </div>

                    {/* Col 2: Marketplace Onboarding */}
                    <div className="border-r border-slate-100 pr-6">
                      <h3 className="text-xs font-black text-[#0066FF] tracking-wide mb-5 pb-2 border-b border-blue-100 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#00C2FF]"></span>
                        Quick Commerce & Onboarding
                      </h3>
                      <div className="flex flex-col space-y-3 text-sm">
                        <Link href="/blinkit-seller-account-management-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Blinkit-logo.svg" alt="Blinkit" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Blinkit Onboarding</span>
                        </Link>
                        <Link href="/swiggy-instamart-seller-account-management-and-onboarding" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/instamart-logo.png" alt="Instamart" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Swiggy Instamart</span>
                        </Link>
                        <Link href="/zepto-seller-onboarding-and-account-management-service" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/zepto-logo.webp" alt="Zepto" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Zepto Seller Onboarding</span>
                        </Link>
                        <Link href="/ajio-seller-onboarding-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Ajio logo.png" alt="Ajio" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Ajio Seller Onboarding</span>
                        </Link>
                        <Link href="/tata-cliq-seller-onboarding-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Tata-Cliq.webp" alt="Tata Cliq" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Tata Cliq Onboarding</span>
                        </Link>
                        <Link href="/nykaa-seller-onboarding-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/nykaa-logo.png" alt="Nykaa" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Nykaa Seller Onboarding</span>
                        </Link>
                        <Link href="/myntra-seller-onboarding-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Myntra-logo.png" alt="Myntra" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Myntra Onboarding</span>
                        </Link>
                      </div>
                    </div>

                    {/* Col 3: Digital Marketing */}
                    <div className="border-r border-slate-100 pr-6">
                      <h3 className="text-xs font-black text-[#0066FF] tracking-wide mb-5 pb-2 border-b border-blue-100 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#0066FF]"></span>
                        Ads & Performance Growth
                      </h3>
                      <div className="flex flex-col space-y-3 text-sm">
                        <Link href="/seo-company-in-india" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/SEO_logo.png" alt="SEO" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Search Engine Optimization</span>
                        </Link>
                        <Link href="/meta-ads-management-company-in-india" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/meta-ads-logo.png" alt="Meta Ads" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Meta Ads Management</span>
                        </Link>
                        <Link href="/google-ads-management-company-in-india" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Google Ads logo.avif" alt="Google Ads" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Google Ads Management</span>
                        </Link>
                        <Link href="/performance-marketing-company-in-india" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Arvian_Performance_marketing_Logo.png" alt="Performance" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Performance Marketing</span>
                        </Link>
                        <Link href="/social-media-optimization-company-in-india" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/SMO_logo.jpg" alt="SMO" width={24} height={24} className="w-5 h-5 object-contain rounded" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Social Media Optimization</span>
                        </Link>
                        <Link href="/whatsapp-integration-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <div className="w-5 h-5 rounded-md bg-blue-50 flex items-center justify-center text-[#0066FF] flex-shrink-0">
                            <MessageCircle className="w-3.5 h-3.5 fill-blue-500 text-[#0066FF]" />
                          </div>
                          <span className="group-hover/item:translate-x-1 transition-transform font-bold text-[#0066FF]">WhatsApp Integration</span>
                        </Link>
                        <Link href="/sms-voice-call-whatsapp-marketing-services" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <div className="w-5 h-5 rounded-md bg-blue-50 flex items-center justify-center text-[#0066FF] flex-shrink-0">
                            <PhoneCall className="w-3.5 h-3.5 text-[#0066FF]" />
                          </div>
                          <span className="group-hover/item:translate-x-1 transition-transform font-bold text-[#0066FF]">SMS, Voice & WhatsApp Marketing</span>
                        </Link>
                        <Link href="/graphic-design-company-in-india" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/graphics-logo.webp" alt="Graphics" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Graphic & A+ Design</span>
                        </Link>
                      </div>
                    </div>

                    {/* Col 4: Web Development */}
                    <div>
                      <h3 className="text-xs font-black text-[#0066FF] tracking-wide mb-5 pb-2 border-b border-blue-100 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#0066FF]"></span>
                        Brand Web Development
                      </h3>
                      <div className="flex flex-col space-y-3 text-sm">
                        <Link href="/ecommerce-service-provider-in-delhi" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/wordpress_logo.png" alt="WordPress" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">WordPress Development</span>
                        </Link>
                        <Link href="/ecommerce-service-provider-in-delhi" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/shopify_logo.png" alt="Shopify" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Shopify Brand Stores</span>
                        </Link>
                        <Link href="/ecommerce-service-provider-in-delhi" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/wocommerce-logo.svg" alt="WooCommerce" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">WooCommerce Development</span>
                        </Link>
                        <Link href="/ecommerce-service-provider-in-delhi" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/Wix_logo.png" alt="Wix" width={24} height={24} className="w-5 h-5 object-contain" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Wix Ecommerce Setup</span>
                        </Link>
                        <Link href="/ecommerce-service-provider-in-delhi" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/custom-web.jpg" alt="Custom Web" width={24} height={24} className="w-5 h-5 object-contain rounded" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Custom Next.js & React</span>
                        </Link>
                        <Link href="/ecommerce-service-provider-in-delhi" className="flex items-center gap-3 text-slate-600 hover:text-[#0066FF] transition-colors group/item">
                          <Image src="/header-img/web-maint.jpg" alt="Maintenance" width={24} height={24} className="w-5 h-5 object-contain rounded" />
                          <span className="group-hover/item:translate-x-1 transition-transform">Website Maintenance</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Case Study Dropdown */}
              <div className="relative menuItem py-5 cursor-pointer group">
                <span className="flex items-center gap-1 hover:text-[#0066FF] transition-colors font-semibold whitespace-nowrap">
                  Case Studies
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 text-slate-500 group-hover:text-[#0066FF]" />
                </span>

                <div className="megaMenu absolute left-0 top-full w-64 bg-white p-5 rounded-2xl shadow-xl border border-blue-100 z-50">
                  <div className="flex flex-col space-y-3 text-sm">
                    <Link href="/kay-kay-industries-amazon-case-study" className="text-slate-600 hover:text-[#0066FF] transition-colors py-1 flex items-center justify-between group/cs">
                      <span>Kay Kay Industries</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover/cs:opacity-100 transition-opacity text-[#0066FF]" />
                    </Link>
                    <Link href="/gataca-performance-supplements-amazon-case-study" className="text-slate-600 hover:text-[#0066FF] transition-colors py-1 flex items-center justify-between group/cs">
                      <span>GATACA Supplements</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover/cs:opacity-100 transition-opacity text-[#0066FF]" />
                    </Link>
                    <Link href="/sai-gallery-agarbatti-brand-amazon-case-study" className="text-slate-600 hover:text-[#0066FF] transition-colors py-1 flex items-center justify-between group/cs">
                      <span>Sai Gallery</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover/cs:opacity-100 transition-opacity text-[#0066FF]" />
                    </Link>
                    <Link href="/nut-o-nut-dry-fruits-brand-amazon-case-study" className="text-slate-600 hover:text-[#0066FF] transition-colors py-1 flex items-center justify-between group/cs">
                      <span>Nut o Nut</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover/cs:opacity-100 transition-opacity text-[#0066FF]" />
                    </Link>
                  </div>
                </div>
              </div>

              <Link href="/about-us" className="hover:text-[#0066FF] transition-colors py-2 whitespace-nowrap">
                About Us
              </Link>
              <Link href="/portfolio" className="hover:text-[#0066FF] transition-colors py-2 whitespace-nowrap">
                Portfolio
              </Link>

              {/* More Dropdown (Blog, Career, Founder, Download Catalogue) */}
              <div className="relative menuItem py-5 cursor-pointer group">
                <span className="flex items-center gap-1 hover:text-[#0066FF] transition-colors font-semibold whitespace-nowrap">
                  More
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 text-slate-500 group-hover:text-[#0066FF]" />
                </span>

                <div className="megaMenu absolute right-0 top-full w-72 bg-white p-3.5 rounded-2xl shadow-[0_20px_50px_rgba(0,102,255,0.14)] border border-blue-100 z-50">
                  <div className="flex flex-col space-y-1 text-sm">
                    {/* Blog */}
                    <Link
                      href="/blogs"
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-blue-50/80 text-slate-600 hover:text-[#0066FF] transition-all group/item"
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0066FF] border border-blue-100 flex items-center justify-center shrink-0 group-hover/item:scale-105 group-hover/item:bg-[#0066FF] group-hover/item:text-white transition-all">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 group-hover/item:text-[#0066FF]">Blog</span>
                          <span className="text-xs font-semibold text-slate-600">Insights</span>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-1">E-commerce guides &amp; articles</p>
                      </div>
                    </Link>

                    {/* Career */}
                    <Link
                      href="/career"
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-blue-50/80 text-slate-600 hover:text-[#0066FF] transition-all group/item"
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0066FF] border border-blue-100 flex items-center justify-center shrink-0 group-hover/item:scale-105 group-hover/item:bg-[#0066FF] group-hover/item:text-white transition-all">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 group-hover/item:text-[#0066FF]">Careers</span>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0066FF] border border-blue-200">Hiring</span>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-1">Join our high-growth team</p>
                      </div>
                    </Link>

                    {/* Founder */}
                    <Link
                      href="/founder"
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-blue-50/80 text-slate-600 hover:text-[#0066FF] transition-all group/item"
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0066FF] border border-blue-100 flex items-center justify-center shrink-0 group-hover/item:scale-105 group-hover/item:bg-[#0066FF] group-hover/item:text-white transition-all">
                        <Users className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 group-hover/item:text-[#0066FF]">Founder</span>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0066FF] border border-blue-200">Leadership</span>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-1">Meet Shivam Dubey &amp; Story</p>
                      </div>
                    </Link>

                    {/* Download Catalogue */}
                    <div className="pt-2 border-t border-slate-100 mt-1">
                      <a
                        href={branding.catalogPdfUrl || '/contact-us'}
                        target={branding.catalogPdfUrl ? '_blank' : undefined}
                        rel={branding.catalogPdfUrl ? 'noreferrer' : undefined}
                        download={branding.catalogPdfUrl ? true : undefined}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-gradient-to-r from-blue-50/90 to-cyan-50/80 border border-blue-200 hover:border-blue-300 text-[#0066FF] transition-all group/item shadow-2xs"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#0066FF] text-white flex items-center justify-center shrink-0 shadow-sm group-hover/item:scale-105 transition-transform">
                          <Download className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#0066FF]">Download Catalogue</span>
                            <span className="text-xs font-bold text-[#0066FF] uppercase bg-white/80 px-1.5 py-0.5 rounded">PDF</span>
                          </div>
                          <p className="text-xs text-slate-600 line-clamp-1">Full Service Deck &amp; Overview</p>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </nav>

            {/* Action Buttons: Download Catalog & Free Audit */}
            <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
              {branding.showCatalogInHeader !== false && (
                <a
                  href={branding.catalogPdfUrl || '/contact-us'}
                  target={branding.catalogPdfUrl ? '_blank' : undefined}
                  rel={branding.catalogPdfUrl ? 'noreferrer' : undefined}
                  download={branding.catalogPdfUrl ? true : undefined}
                  className="whitespace-nowrap shrink-0 px-3.5 xl:px-4 py-2 rounded-full border border-slate-200 hover:border-blue-300 bg-white hover:bg-blue-50/50 text-slate-800 font-semibold text-xs xl:text-[13px] transition-all inline-flex items-center gap-1.5 shadow-2xs group"
                >
                  <Download className="w-3.5 h-3.5 text-[#0066FF] shrink-0 group-hover:-translate-y-0.5 transition-transform" />
                  <span>{branding.catalogButtonText || 'Download Catalog'}</span>
                </a>
              )}

              <Link
                href="/contact-us"
                className="ecomvantaPulseBtn whitespace-nowrap shrink-0 text-white px-4 xl:px-5 py-2.5 rounded-full font-bold text-xs xl:text-[13px] tracking-wide shadow-md shadow-blue-600/25 transition-all inline-flex items-center gap-1.5"
              >
                <span>Free Growth Audit</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-900 hover:text-[#0066FF] focus:outline-none"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-7 h-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 z-50 transition-opacity duration-300 backdrop-blur-xs"
        />
      )}

      {/* Mobile Navigation Drawer */}
      <div 
        className={`fixed top-0 left-0 bottom-0 w-[320px] max-w-[85vw] bg-white z-50 shadow-2xl p-6 overflow-y-auto transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center pb-6 border-b border-slate-100">
          <div className="relative inline-flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/festive/santa-cap.webp"
              alt=""
              aria-hidden="true"
              width={320}
              height={297}
              decoding="async"
              className="pointer-events-none select-none absolute -top-2.5 left-[14%] w-8 h-auto z-10 -rotate-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
            />
            <img 
              src={branding.headerLogo || '/images/ecomvanta-logo.png'} 
              alt={branding.siteName || 'EcomVanta'} 
              className="h-13 w-auto object-contain max-w-[200px]"
            />
          </div>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 text-slate-600 hover:text-[#0066FF] rounded-full hover:bg-blue-50"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mt-6 flex flex-col space-y-4 text-base font-semibold text-slate-900">
          <Link 
            href="/" 
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-[#0066FF] border-b border-slate-50"
          >
            Home
          </Link>

          {/* Mobile Services Accordion */}
          <div className="border-b border-slate-50 pb-2">
            <button 
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full flex justify-between items-center py-2 text-left font-semibold hover:text-[#0066FF]"
            >
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180 text-[#0066FF]' : ''}`} />
            </button>

            {mobileServicesOpen && (
              <div className="pl-3 mt-2 space-y-3 text-sm text-slate-600 max-h-72 overflow-y-auto pr-2">
                <p className="text-xs font-bold text-[#0066FF] tracking-wide pt-2">Marketplace Management</p>
                <Link href="/amazon-seller-account-management-services" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Amazon Account Management</Link>
                <Link href="/flipkart-account-management-services" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Flipkart Account Management</Link>
                <Link href="/meesho-account-management-services" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Meesho Account Management</Link>
                <Link href="/shopify-store-management-services" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Shopify Account Management</Link>
                <Link href="/myntra-account-management-services" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Myntra Account Management</Link>
                <Link href="/amazon-product-listing-catalogue-services" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Amazon Product Listing</Link>
                <Link href="/ecommerce-rating-and-review-management-services" onClick={() => setMobileMenuOpen(false)} className="block py-1 font-bold text-[#0066FF] hover:underline flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 inline" />
                  <span>Rating & Review Mgmt</span>
                </Link>
                
                <p className="text-xs font-bold text-[#0066FF] tracking-wide pt-2">Quick Commerce</p>
                <Link href="/blinkit-seller-account-management-services" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Blinkit Onboarding</Link>
                <Link href="/swiggy-instamart-seller-account-management-and-onboarding" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Swiggy Instamart</Link>
                <Link href="/zepto-seller-onboarding-and-account-management-service" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Zepto Onboarding</Link>
                
                <p className="text-xs font-bold text-[#0066FF] tracking-wide pt-2">Ads & Digital Marketing</p>
                <Link href="/seo-company-in-india" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Search Engine Optimization</Link>
                <Link href="/meta-ads-management-company-in-india" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Meta Ads Management</Link>
                <Link href="/google-ads-management-company-in-india" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Google Ads Management</Link>
                <Link href="/whatsapp-integration-services" onClick={() => setMobileMenuOpen(false)} className="block py-1 font-bold text-[#0066FF] hover:underline flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5 fill-blue-500 text-[#0066FF] inline" />
                  <span>WhatsApp Integration</span>
                </Link>
                <Link href="/sms-voice-call-whatsapp-marketing-services" onClick={() => setMobileMenuOpen(false)} className="block py-1 font-bold text-[#0066FF] hover:underline flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-[#0066FF] inline" />
                  <span>SMS, Voice & WhatsApp Marketing</span>
                </Link>
                <Link href="/performance-marketing-company-in-india" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Performance Marketing</Link>
                <Link href="/graphic-design-company-in-india" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Graphic & A+ Design</Link>
              </div>
            )}
          </div>

          {/* Mobile Case Studies Accordion */}
          <div className="border-b border-slate-50 pb-2">
            <button 
              onClick={() => setMobileCaseStudiesOpen(!mobileCaseStudiesOpen)}
              className="w-full flex justify-between items-center py-2 text-left font-semibold hover:text-[#0066FF]"
            >
              <span>Case Studies</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileCaseStudiesOpen ? 'rotate-180 text-[#0066FF]' : ''}`} />
            </button>

            {mobileCaseStudiesOpen && (
              <div className="pl-3 mt-2 space-y-2 text-sm text-slate-600">
                <Link href="/kay-kay-industries-amazon-case-study" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Kay Kay Industries</Link>
                <Link href="/gataca-performance-supplements-amazon-case-study" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">GATACA</Link>
                <Link href="/sai-gallery-agarbatti-brand-amazon-case-study" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Sai Gallery</Link>
                <Link href="/nut-o-nut-dry-fruits-brand-amazon-case-study" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF]">Nut o Nut</Link>
              </div>
            )}
          </div>

          <Link href="/about-us" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#0066FF] border-b border-slate-50">
            About us
          </Link>
          <Link href="/portfolio" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#0066FF] border-b border-slate-50">
            Portfolio
          </Link>

          {/* Mobile More Accordion (Blog, Career, Founder, Download Catalogue) */}
          <div className="border-b border-slate-50 pb-2">
            <button 
              onClick={() => setMobileMoreOpen(!mobileMoreOpen)}
              className="w-full flex justify-between items-center py-2 text-left font-semibold hover:text-[#0066FF]"
            >
              <span>More</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileMoreOpen ? 'rotate-180 text-[#0066FF]' : ''}`} />
            </button>

            {mobileMoreOpen && (
              <div className="pl-3 mt-2 space-y-2.5 text-sm text-slate-600">
                <Link href="/blogs" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF] flex items-center justify-between">
                  <span className="flex items-center gap-2 font-medium">
                    <FileText className="w-3.5 h-3.5 text-[#0066FF]" /> Blog
                  </span>
                  <span className="text-xs text-slate-600 font-semibold">Articles</span>
                </Link>
                <Link href="/career" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF] flex items-center justify-between">
                  <span className="flex items-center gap-2 font-medium">
                    <Briefcase className="w-3.5 h-3.5 text-[#0066FF]" /> Careers
                  </span>
                  <span className="text-xs bg-blue-50 text-[#0066FF] border border-blue-200 px-2 py-0.5 rounded-full font-bold">Hiring</span>
                </Link>
                <Link href="/founder" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-[#0066FF] flex items-center justify-between">
                  <span className="flex items-center gap-2 font-medium text-slate-900">
                    <Users className="w-3.5 h-3.5 text-[#0066FF]" /> Founder
                  </span>
                  <span className="text-xs bg-blue-50 text-[#0066FF] border border-blue-200 px-2 py-0.5 rounded-full font-bold">Leadership</span>
                </Link>
                <a
                  href={branding.catalogPdfUrl || '/contact-us'}
                  target={branding.catalogPdfUrl ? '_blank' : undefined}
                  rel={branding.catalogPdfUrl ? 'noreferrer' : undefined}
                  download={branding.catalogPdfUrl ? true : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 px-3 mt-2 rounded-xl bg-blue-50 border border-blue-200 text-[#0066FF] font-bold text-xs flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Download className="w-3.5 h-3.5" /> Download Catalogue
                  </span>
                  <span className="text-xs uppercase font-bold text-[#0066FF] bg-white px-1.5 py-0.5 rounded">PDF</span>
                </a>
              </div>
            )}
          </div>
          <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#0066FF] border-b border-slate-50 block text-slate-600">
            Sitemap
          </a>

          <div className="pt-4 space-y-2.5">
            <Link
              href="/christmas-new-year-sale"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white font-black text-sm shadow-lg shadow-red-600/25"
            >
              <Sparkles className="w-4 h-4" />
              <span>Festive Sale — 30% OFF + 15d FREE</span>
            </Link>

            {branding.showCatalogInHeader !== false && (
              <a
                href={branding.catalogPdfUrl || '/contact-us'}
                target={branding.catalogPdfUrl ? '_blank' : undefined}
                rel={branding.catalogPdfUrl ? 'noreferrer' : undefined}
                download={branding.catalogPdfUrl ? true : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-slate-200 bg-white text-slate-900 font-bold text-sm shadow-xs hover:bg-blue-50/50 transition-colors"
              >
                <Download className="w-4 h-4 text-[#0066FF]" />
                <span>{branding.catalogButtonText || 'Download Catalog'}</span>
              </a>
            )}

            <Link 
              href="/contact-us"
              onClick={() => setMobileMenuOpen(false)}
              className="ecomvantaPulseBtn block text-center text-white py-3.5 rounded-2xl font-bold shadow-lg shadow-blue-500/30 text-sm"
            >
              Get Free Audit Call
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

