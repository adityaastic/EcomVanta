import React from 'react';
import type { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';
import { buildNextMetadataForRoute } from '@/lib/seoServer';

export async function generateMetadata(): Promise<Metadata> {
  return buildNextMetadataForRoute('/');
}

export default function HomePage() {
  return <HomePageClient />;
}
