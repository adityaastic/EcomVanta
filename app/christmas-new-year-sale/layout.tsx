import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Christmas & Happy New Year Sale 2027 — Flat 30% OFF + 15 Days FREE Extra on 3-Month Plans | EcomVanta',
  description:
    'Celebrate Christmas & Happy New Year 2027 with EcomVanta! Choose any 3-month marketplace account management package and get Flat 30% OFF + 15 Days FREE Extra (105 Days Total) across Amazon, Flipkart, Myntra, Meesho, Shopify, Blinkit, Zepto, AJIO & Etsy.',
  alternates: {
    canonical: 'https://www.ecomvanta.in/christmas-new-year-sale',
  },
  openGraph: {
    title: 'Christmas & Happy New Year Sale — Flat 30% OFF + 15 Days FREE Extra on 3-Month Plans | EcomVanta',
    description:
      'Choose any 3-month e-commerce account management package and get Flat 30% OFF + 15 Days FREE Extra. Use code ECOMVANT30 and claim your free store audit today.',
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
