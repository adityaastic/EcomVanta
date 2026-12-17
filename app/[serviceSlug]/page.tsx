import React from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import ServicePageClient from '@/components/ServicePageClient';
import { getLatestContentFromCloud } from '@/lib/cms';
import { CANONICAL_SERVICE_REDIRECTS, isApprovedServiceSlug } from '@/lib/seoRedirects';

export default async function DynamicServicePage({
  params,
}: {
  params: Promise<{ serviceSlug: string }>;
}) {
  const { serviceSlug } = await params;

  const redirectTarget = CANONICAL_SERVICE_REDIRECTS[`/${serviceSlug}`];
  if (redirectTarget) {
    permanentRedirect(redirectTarget);
  }

  const content = await getLatestContentFromCloud();
  if (!isApprovedServiceSlug(serviceSlug, content.services)) {
    notFound();
  }

  return <ServicePageClient fixedSlug={serviceSlug} />;
}
