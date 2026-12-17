import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Christmas & Happy New Year Sale 2027 — Flat 30% OFF on Any 3-Month Plan | EcomVanta',
  description:
    'Celebrate Christmas & Happy New Year 2027 with EcomVanta! Choose any 3-month marketplace account management plan and get Flat 30% OFF across Amazon, Flipkart, Myntra, Meesho, Shopify, Blinkit, Zepto, AJIO & Etsy.',
  alternates: {
    canonical: 'https://www.ecomvanta.in/christmas-new-year-sale',
  },
  openGraph: {
    title: 'Christmas & Happy New Year Sale — Flat 30% OFF on Any 3-Month Plan | EcomVanta',
    description:
      'Choose any 3-month e-commerce account management plan and get Flat 30% OFF. Use code ECOMVANT30 and claim your free store audit today.',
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
