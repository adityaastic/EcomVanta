import React from 'react';
import type { Metadata } from 'next';
import { buildNextMetadataForRoute } from '@/lib/seoServer';
import { SERVICES_DATABASE } from '@/lib/serviceData';
import { getLatestContentFromCloud } from '@/lib/cms';
import { DEPRECATED_SERVICE_SLUGS, isApprovedServiceSlug } from '@/lib/seoRedirects';
import SeoJsonLd from '@/components/SeoJsonLd';

export const revalidate = 300;

export function generateStaticParams() {
  return Object.keys(SERVICES_DATABASE)
    .filter(
      (slug) =>
        slug !== 'amazon-seller-account-management-services' &&
        !DEPRECATED_SERVICE_SLUGS.has(slug)
    )
    .map((serviceSlug) => ({ serviceSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ serviceSlug: string }>;
}): Promise<Metadata> {
  const { serviceSlug } = await params;
  const content = await getLatestContentFromCloud();

  if (!isApprovedServiceSlug(serviceSlug, content.services)) {
    return {
      title: 'Page Not Found | EcomVanta',
      description: 'The requested page could not be found on EcomVanta.',
      alternates: {},
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return buildNextMetadataForRoute(`/${serviceSlug}`);
}

export default async function DynamicServiceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ serviceSlug: string }>;
}) {
  const { serviceSlug } = await params;
  const content = await getLatestContentFromCloud();

  if (!isApprovedServiceSlug(serviceSlug, content.services)) {
    return <>{children}</>;
  }

  return (
    <>
      <SeoJsonLd urlPath={`/${serviceSlug}`} />
      {children}
    </>
  );
}
