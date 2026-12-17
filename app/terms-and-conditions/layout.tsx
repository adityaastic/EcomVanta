import React from 'react';
import type { Metadata } from 'next';
import { buildNextMetadataForRoute } from '@/lib/seoServer';
import SeoJsonLd from '@/components/SeoJsonLd';

export async function generateMetadata(): Promise<Metadata> {
  return buildNextMetadataForRoute('/terms-and-conditions', {
    fallbackTitle: 'Terms & Conditions | EcomVanta Marketplace Solutions',
    fallbackDescription:
      'Review the Terms and Conditions governing your use of the EcomVanta website, marketplace account management consultations, and digital commerce services.',
  });
}

export default function TermsAndConditionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoJsonLd urlPath="/terms-and-conditions" />
      {children}
    </>
  );
}
