import React from 'react';
import type { Metadata } from 'next';
import { buildNextMetadataForRoute } from '@/lib/seoServer';
import { SERVICES_DATABASE } from '@/lib/serviceData';
import SeoJsonLd from '@/components/SeoJsonLd';

export const revalidate = 300;

export function generateStaticParams() {
  return Object.keys(SERVICES_DATABASE)
    .filter((slug) => slug !== 'amazon-seller-account-management-services')
    .map((serviceSlug) => ({ serviceSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ serviceSlug: string }>;
}): Promise<Metadata> {
  const { serviceSlug } = await params;
  const cleanSlug = (serviceSlug || '').replace(/\.php$/i, '');
  return buildNextMetadataForRoute(`/${cleanSlug}`);
}

export default async function DynamicServiceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ serviceSlug: string }>;
}) {
  const { serviceSlug } = await params;
  const cleanSlug = (serviceSlug || '').replace(/\.php$/i, '');
  return (
    <>
      <SeoJsonLd urlPath={`/${cleanSlug}`} />
      {children}
    </>
  );
}
