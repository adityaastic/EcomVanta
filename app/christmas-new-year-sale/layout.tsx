import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Christmas & Happy New Year Sale 2027 — Flat 30% OFF for 3 Months | EcomVanta',
  description:
    'Celebrate Christmas & Happy New Year 2027 with EcomVanta! Get Flat 30% OFF for 3 full months on ANY marketplace account management service — Amazon, Flipkart, Myntra, Meesho, Shopify, Blinkit, Zepto, AJIO & Etsy.',
  alternates: {
    canonical: 'https://www.ecomvanta.in/christmas-new-year-sale',
  },
  openGraph: {
    title: 'Christmas & Happy New Year Sale — Flat 30% OFF for 3 Months | EcomVanta',
    description:
      'Flat 30% OFF for 3 months on any e-commerce account management service. Use code ECOMVANT30 and claim your free store audit today.',
    url: 'https://www.ecomvanta.in/christmas-new-year-sale',
    type: 'website',
  },
};

export default function ChristmasNewYearSaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
