import React from 'react';
import PolicyPageLayout, { PolicySection } from '@/components/PolicyPageLayout';

const DISCLAIMER_SECTIONS: PolicySection[] = [
  {
    id: 'general-information',
    heading: 'General Information Disclaimer',
    paragraphs: [
      'The content published on https://www.ecomvanta.in—including service descriptions, blog articles, marketplace tutorials, checklists, and guides—is provided by EcomVanta Marketplace Solutions ("EcomVanta") for general informational and educational purposes only.',
      'While we strive to keep all e-commerce operational guides accurate and current, marketplace policies, fee structures, advertising interfaces, and compliance rules change frequently. We make no warranty regarding the completeness or ongoing accuracy of general informational articles.',
    ],
  },
  {
    id: 'independent-agency',
    heading: 'Independent Agency & Third-Party Trademarks',
    paragraphs: [
      'EcomVanta is an independent e-commerce consulting and marketplace account management agency. Unless explicitly stated otherwise in an official partner directory, EcomVanta is not owned by, legally affiliated with, or formally endorsed by Amazon, Flipkart, Meesho, Myntra, Blinkit, Zepto, Nykaa, AJIO, BigBasket, Moglix, Shopify, Meta/WhatsApp, or any other third-party platform referenced on this Website.',
      'All platform names, logos, and trademarks displayed on this Website belong strictly to their respective trademark owners and are used solely to identify the marketplaces for which EcomVanta offers third-party seller support.',
    ],
  },
  {
    id: 'no-guaranteed-results',
    heading: 'Performance Metrics & Case Studies',
    paragraphs: [
      'Case studies, client testimonials, ROAS figures, GMV milestones, and growth percentages shared on this Website reflect specific historical engagements and are provided for illustrative purposes only.',
      'EcomVanta does not guarantee specific sales volumes, Buy Box ownership, search ranking positions, advertising return (ROAS/ACOS), category approvals, or account reinstatement outcomes. Actual e-commerce performance depends on multiple factors outside any agency’s sole control, including product demand, pricing competitiveness, inventory availability, customer reviews, brand strength, ad budgets, and marketplace policy enforcement.',
    ],
  },
  {
    id: 'professional-advice',
    heading: 'Not Legal, Tax, or Financial Advice',
    paragraphs: [
      'References on this Website to GST, APOB/VPOB registrations, trademark filings, TRAI DLT compliance, or marketplace tax workflows are intended purely as operational guidance for online sellers and do not constitute formal legal, tax, or chartered accounting advice. Sellers should consult qualified legal or tax professionals for statutory compliance matters.',
    ],
  },
  {
    id: 'external-links',
    heading: 'External Links & Third-Party Tools',
    paragraphs: [
      'This Website may include links to external websites, marketplace portals, WhatsApp chat channels, or third-party tools for visitor convenience. EcomVanta does not control and is not responsible for the content, availability, security, or privacy practices of external third-party websites.',
    ],
  },
  {
    id: 'contact',
    heading: 'Contact Information',
    paragraphs: [
      'If you have questions regarding this Disclaimer or believe any content or trademark attribution requires correction, please contact EcomVanta Marketplace Solutions at ecomvanta40@gmail.com or +91 878 724 9407.',
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <PolicyPageLayout
      badge="Legal Notice"
      title="Disclaimer"
      subtitle="Important disclosures regarding EcomVanta’s independent agency status, third-party marketplace trademarks, case study illustrations, and informational website content."
      lastUpdated="December 17, 2026"
      currentPath="/disclaimer"
      sections={DISCLAIMER_SECTIONS}
    />
  );
}
