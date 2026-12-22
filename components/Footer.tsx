'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCmsContent } from '@/lib/useCmsContent';
import FooterSnowman from '@/components/FooterSnowman';
import FooterChristmasTree from '@/components/FooterChristmasTree';
import FooterFrostEdge from '@/components/FooterFrostEdge';
import { 
  MapPin, 
  Mail, 
  Phone, 
  ArrowUp, 
  ShieldCheck,
  Globe,
  Download,
  FileText
} from 'lucide-react';

export default function Footer() {
  const { content } = useCmsContent();
  const branding = content.branding || {};
  const contactFooter = content.contactFooter || {};
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Dynamic services list
  const servicesList = content.services && Object.keys(content.services).length > 0
    ? Object.values(content.services).slice(0, 8)
    : [
        { slug: 'amazon-seller-account-management-services', title: 'Amazon Account Management' },
        { slug: 'flipkart-account-management-services', title: 'Flipkart Account Management' },
        { slug: 'blinkit-seller-account-management-services', title: 'Blinkit Quick Commerce' },
        { slug: 'meesho-account-management-services', title: 'Meesho Account Management' },
        { slug: 'shopify-store-management-services', title: 'Shopify Store Management' },
        { slug: 'myntra-account-management-services', title: 'Myntra Account Management' },
        { slug: 'amazon-product-listing-catalogue-services', title: 'Amazon Product Listing & A+' },
        { slug: 'ecommerce-product-listing-services', title: 'Ecommerce Catalog Management' },
      ];

  // Dynamic case studies list
  const caseStudiesList = content.caseStudies && Object.keys(content.caseStudies).length > 0
    ? Object.values(content.caseStudies).slice(0, 4)
    : [
        { slug: 'kay-kay-industries-amazon-case-study', brandName: 'Kay Kay Industries' },
        { slug: 'gataca-performance-supplements-amazon-case-study', brandName: 'GATACA Supplements' },
        { slug: 'sai-gallery-agarbatti-brand-amazon-case-study', brandName: 'Sai Gallery' },
      ];

  const logoSrc = branding.footerLogo || branding.darkLogo || branding.headerLogo || '/images/ecomvanta-logo.png';
  const siteName = branding.siteName || 'EcomVanta';
  const phone = contactFooter.contactPhone || branding.tollFreePhone || branding.topbarPhone || '+91 878 724 9407';
  const email = contactFooter.supportEmail || branding.email || 'ecomvanta40@gmail.com';
  const address = contactFooter.officeAddress || 'New Delhi, India';

  return (
    <footer
      data-snow-theme="dark"
      className="bg-[#07101E] text-white pt-16 pb-8 relative overflow-x-clip border-t border-slate-800"
    >
      {/* Crystalline hoarfrost ice fringe along the top edge of the footer */}
      <FooterFrostEdge />

      {/* Festive Snowman perched at bottom-left of the footer */}
      <FooterSnowman />

      {/* Festive illuminated Christmas Tree at bottom-right of the footer */}
      <FooterChristmasTree />

      {/* Background radial glow (clipped inside footer bounds) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-10 w-[500px] h-[500px] bg-[#0066FF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-[#00C2FF]/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="ev-footer-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Column 1: Brand & About */}
          <div className="space-y-5">
            <Link href="/" className="relative inline-block bg-white p-3 rounded-2xl shadow-xl shadow-blue-500/10 transition-transform duration-300 hover:scale-102">
              {/* Festive Santa Cap perched on top-left of footer EcomVanta logo */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/festive/santa-cap.webp"
                alt=""
                aria-hidden="true"
                width={320}
                height={297}
                loading="lazy"
                decoding="async"
                className="pointer-events-none select-none absolute -top-5 -left-3 w-12 h-auto z-10 -rotate-6 drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)]"
              />
              <img 
                src={logoSrc} 
                alt={siteName} 
                className="h-12 sm:h-14 md:h-16 w-auto object-contain max-w-[220px] sm:max-w-[250px]"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/images/ecomvanta-logo.png';
                }}
              />
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed">
              {contactFooter.footerAboutText || branding.metaDescription || `${siteName} is your dedicated marketplace growth partner from setup to sales. We scale eCommerce businesses across Amazon, Flipkart, Meesho, Blinkit, Zepto, Myntra, and Brand D2C Websites.`}
            </p>
            
            <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Certified E-commerce Scaling Agency</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {branding.socialLinks?.facebook && (
                <a 
                  href={branding.socialLinks.facebook} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#0066FF] hover:border-[#0066FF] transition-all duration-300 shadow-sm"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              )}
              {branding.socialLinks?.instagram && (
                <a 
                  href={branding.socialLinks.instagram} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#0066FF] hover:border-[#0066FF] transition-all duration-300 shadow-sm"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              )}
              {branding.socialLinks?.linkedin && (
                <a 
                  href={branding.socialLinks.linkedin} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#0066FF] hover:border-[#0066FF] transition-all duration-300 shadow-sm"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              )}
              {branding.socialLinks?.youtube && (
                <a 
                  href={branding.socialLinks.youtube} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#0066FF] hover:border-[#0066FF] transition-all duration-300 shadow-sm"
                  aria-label="YouTube"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              )}
              {branding.socialLinks?.twitter && (
                <a 
                  href={branding.socialLinks.twitter} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#0066FF] hover:border-[#0066FF] transition-all duration-300 shadow-sm"
                  aria-label="Twitter / X"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Column 2: E-Commerce Services */}
          <div>
            <h3 className="text-base font-bold text-white mb-6 border-b border-blue-500/30 pb-2 inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00C2FF]"></span>
              E-Commerce Services
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {servicesList.map((svc: any) => (
                <li key={svc.slug}>
                  <Link 
                    href={`/${svc.slug}`} 
                    className="hover:text-[#00C2FF] hover:translate-x-1 inline-block transition-all"
                  >
                    {svc.title || svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div>
            <h3 className="text-base font-bold text-white mb-6 border-b border-blue-500/30 pb-2 inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0066FF]"></span>
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300 mb-6">
              <li><Link href="/about-us" className="hover:text-[#00C2FF] hover:translate-x-1 inline-block transition-all">About {siteName}</Link></li>
              <li><Link href="/founder" className="hover:text-[#00C2FF] hover:translate-x-1 inline-block transition-all font-medium text-[#00C2FF]">Meet Our Founder</Link></li>
              <li><Link href="/portfolio" className="hover:text-[#00C2FF] hover:translate-x-1 inline-block transition-all">Success Portfolio</Link></li>
              <li><Link href="/blogs" className="hover:text-[#00C2FF] hover:translate-x-1 inline-block transition-all">E-commerce Insights Blog</Link></li>
              <li><Link href="/career" className="hover:text-[#00C2FF] hover:translate-x-1 inline-block transition-all">Careers &amp; Openings</Link></li>
              <li><Link href="/contact-us" className="hover:text-[#00C2FF] hover:translate-x-1 inline-block transition-all">Contact Us</Link></li>
            </ul>

            {caseStudiesList.length > 0 && (
              <>
                <h4 className="text-xs font-bold text-[#00C2FF] mb-2">
                  Featured Case Studies
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {caseStudiesList.map((cs: any) => (
                    <li key={cs.slug}>
                      <Link href={`/${cs.slug}`} className="hover:text-white transition-colors">
                        {cs.brandName || cs.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* Column 4: Contact Us */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white mb-6 border-b border-blue-500/30 pb-2 inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00C2FF]"></span>
              Connect With Us
            </h3>
            
            <div className="flex items-start gap-3 text-sm text-slate-300">
              <MapPin className="w-5 h-5 text-[#00C2FF] flex-shrink-0 mt-1" />
              <p className="leading-relaxed">
                {address}
              </p>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Mail className="w-5 h-5 text-[#00C2FF] flex-shrink-0" />
              <a href={`mailto:${email}`} className="hover:text-[#00C2FF] transition-colors">
                {email}
              </a>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Phone className="w-5 h-5 text-[#00C2FF] flex-shrink-0" />
              <div>
                <p className="text-xs text-slate-300 font-medium">Direct Support</p>
                <a href={`tel:${phone}`} className="font-bold text-white hover:text-[#00C2FF] transition-colors">
                  {phone}
                </a>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              {branding.showCatalogInFooter !== false && (
                <a
                  href={branding.catalogPdfUrl || '/contact-us'}
                  target={branding.catalogPdfUrl ? '_blank' : undefined}
                  rel={branding.catalogPdfUrl ? 'noreferrer' : undefined}
                  download={branding.catalogPdfUrl ? true : undefined}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl border border-blue-500/40 bg-blue-500/10 hover:bg-blue-500/20 text-[#00C2FF] text-xs font-bold transition-all shadow-xs group"
                >
                  <Download className="w-3.5 h-3.5 text-[#00C2FF] group-hover:-translate-y-0.5 transition-transform" />
                  <span>{branding.catalogButtonText || 'Download Catalog'}</span>
                </a>
              )}

              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#0052cc] text-white text-xs font-bold shadow-lg shadow-blue-500/20 hover:brightness-110 transition-all"
              >
                Schedule Free Audit Call
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Copyright and Legal Links */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-300 gap-4">
          <p>
            {contactFooter.copyrightText || `Copyright © ${new Date().getFullYear()} ${siteName}. All rights reserved. Powering Brands. Scaling E-commerce.`}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>

      {/* Floating Scroll to Top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#0066FF] to-[#00C2FF] text-white flex items-center justify-center shadow-2xl shadow-blue-500/40 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer border border-white/20"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
      <style>{`
        @media (max-width: 1679px) and (min-width: 1280px) {
          .ev-footer-container {
            padding-left: clamp(148px, 11.4vw, 192px) !important;
            padding-right: clamp(220px, 16.5vw, 276px) !important;
          }
        }
        @media (max-width: 1279px) and (min-width: 1025px) {
          .ev-footer-container {
            padding-left: 118px !important;
            padding-right: 196px !important;
          }
        }
        @media (max-width: 1024px) {
          .ev-footer-container {
            padding-bottom: 150px !important;
          }
        }
        @media (max-width: 640px) {
          .ev-footer-container {
            padding-bottom: 122px !important;
          }
        }
      `}</style>
    </footer>
  );
}

