'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import ContactPopupModal from '@/components/ContactPopupModal';
import { ShieldCheck, FileText, AlertCircle, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface PolicyPageLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  currentPath: '/privacy-policy' | '/terms-and-conditions' | '/disclaimer';
  sections: PolicySection[];
}

const LEGAL_NAV = [
  { href: '/privacy-policy', label: 'Privacy Policy', icon: ShieldCheck },
  { href: '/terms-and-conditions', label: 'Terms & Conditions', icon: FileText },
  { href: '/disclaimer', label: 'Disclaimer', icon: AlertCircle },
] as const;

export default function PolicyPageLayout({
  badge,
  title,
  subtitle,
  lastUpdated,
  currentPath,
  sections,
}: PolicyPageLayoutProps) {
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <>
      <Header onOpenPopup={() => setPopupOpen(true)} />

      <main className="min-h-screen pt-20 bg-slate-50">
        {/* Hero */}
        <section className="relative py-16 sm:py-20 bg-[#07101E] text-white overflow-hidden border-b border-slate-800">
          <div className="absolute top-0 right-10 w-96 h-96 bg-[#0066FF]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#00C2FF]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-cyan-400/30 text-[#00C2FF] text-xs font-bold uppercase tracking-wider">
              {badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {title}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
              {subtitle}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400 font-medium">
              <span>Last Updated: {lastUpdated}</span>
              <span className="hidden sm:inline">&bull;</span>
              <span>Applies to: https://www.ecomvanta.in</span>
            </div>
          </div>
        </section>

        {/* Quick Legal Navigation */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-3">
            {LEGAL_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = item.href === currentPath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#0066FF] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-[#0066FF]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Policy Body */}
        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Table of Contents */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs lg:sticky lg:top-28 space-y-4">
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                Contents
              </h2>
              <nav aria-label="Policy sections">
                <ul className="space-y-2 text-xs font-semibold text-slate-600">
                  {sections.map((sec, index) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="hover:text-[#0066FF] transition-colors flex items-start gap-2"
                      >
                        <span className="text-slate-400 font-mono">{index + 1}.</span>
                        <span>{sec.heading}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-600">
                <p className="font-bold text-slate-900">Need Clarification?</p>
                <a
                  href="mailto:ecomvanta40@gmail.com"
                  className="flex items-center gap-2 hover:text-[#0066FF] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#0066FF]" />
                  <span>ecomvanta40@gmail.com</span>
                </a>
                <a
                  href="tel:+918787249407"
                  className="flex items-center gap-2 hover:text-[#0066FF] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0066FF]" />
                  <span>+91 878 724 9407</span>
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#0066FF]" />
                  <span>New Delhi, India</span>
                </div>
              </div>
            </aside>

            {/* Sections */}
            <article className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-10">
              {sections.map((sec, index) => (
                <div key={sec.id} id={sec.id} className="scroll-mt-28 space-y-3">
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    {index + 1}. {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, i) => (
                    <p key={i} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                      {sec.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Questions regarding this policy? Reach out to our team directly.
                </p>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white text-xs font-bold transition-colors"
                >
                  <span>Contact EcomVanta</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />
      <ContactPopupModal isOpen={popupOpen} onClose={() => setPopupOpen(false)} sourcePage={title} />
    </>
  );
}
