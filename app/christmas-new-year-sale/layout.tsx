import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Christmas & Happy New Year Sale 2027 — Book 3 Months Together: Flat 30% OFF + 15 Days FREE | EcomVanta',
  description:
    'Celebrate Christmas & Happy New Year 2027 with EcomVanta! Book 3 months together as a single upfront marketplace account management bundle and get Flat 30% OFF + 15 Days FREE Extra (105 Days Total) across Amazon, Flipkart, Myntra, Meesho, Shopify, Blinkit, Zepto, AJIO & Etsy.',
  alternates: {
    canonical: 'https://www.ecomvanta.in/christmas-new-year-sale',
  },
  openGraph: {
    title: 'Christmas & Happy New Year Sale — Book 3 Months Together: Flat 30% OFF + 15 Days FREE | EcomVanta',
    description:
      'Book 3 months together as a single bundle and get Flat 30% OFF + 15 Days FREE Extra (105 days total). Use code ECOMVANT30 and claim your free store audit today.',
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
