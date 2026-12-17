import React from 'react';
import type { Metadata } from 'next';
import { buildNextMetadataForRoute } from '@/lib/seoServer';
import SeoJsonLd from '@/components/SeoJsonLd';

export async function generateMetadata(): Promise<Metadata> {
  return buildNextMetadataForRoute('/disclaimer', {
    fallbackTitle: 'Disclaimer | EcomVanta Marketplace Solutions',
    fallbackDescription:
      'Important legal disclaimer regarding EcomVanta marketplace management services, third-party platform trademarks, performance illustrations, and website content.',
  });
}

export default function DisclaimerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoJsonLd urlPath="/disclaimer" />
      {children}
    </>
  );
}
