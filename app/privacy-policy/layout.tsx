import React from 'react';
import type { Metadata } from 'next';
import { buildNextMetadataForRoute } from '@/lib/seoServer';
import SeoJsonLd from '@/components/SeoJsonLd';

export async function generateMetadata(): Promise<Metadata> {
  return buildNextMetadataForRoute('/privacy-policy', {
    fallbackTitle: 'Privacy Policy | EcomVanta Marketplace Solutions',
    fallbackDescription:
      'Read the EcomVanta Privacy Policy to understand how we collect, use, protect, and manage your personal and business information across our website and consultation forms.',
  });
}

export default function PrivacyPolicyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoJsonLd urlPath="/privacy-policy" />
      {children}
    </>
  );
}
