import React from 'react';
import PolicyPageLayout, { PolicySection } from '@/components/PolicyPageLayout';

const TERMS_SECTIONS: PolicySection[] = [
  {
    id: 'acceptance',
    heading: 'Acceptance of Terms',
    paragraphs: [
      'By accessing or using https://www.ecomvanta.in (the "Website") or requesting consultation and e-commerce management services from EcomVanta Marketplace Solutions ("EcomVanta", "we", "our", or "us"), you agree to be bound by these Terms and Conditions and our Privacy Policy.',
      'If you are accessing this Website on behalf of a company or brand, you represent that you have the authority to accept these terms on behalf of that organization.',
    ],
  },
  {
    id: 'scope-of-services',
    heading: 'Scope of Services & Client Engagements',
    paragraphs: [
      'EcomVanta provides marketplace onboarding, catalog management, A+ content creation, advertising optimization, quick-commerce operations, and D2C store management services across platforms such as Amazon, Flipkart, Meesho, Myntra, Blinkit, Zepto, Shopify, and other channels.',
      'Information published on this Website is for general informational purposes and does not constitute a binding service agreement. Specific deliverables, timelines, SLA commitments, and commercial fees are governed strictly by the written proposal, invoice, or Service Agreement executed between EcomVanta and the client.',
    ],
  },
  {
    id: 'client-responsibilities',
    heading: 'Client Ownership, Access & Compliance',
    paragraphs: [
      'Clients retain full legal ownership of their seller accounts, GST registrations, brand trademarks, bank settlements, and marketplace credentials at all times.',
    ],
    bullets: [
      'Clients agree to grant EcomVanta access strictly through official delegated user-permission mechanisms provided by each marketplace rather than sharing primary account passwords.',
      'Clients are responsible for ensuring product authenticity, statutory legal metrology/FSSAI/BIS compliance, accurate MRP/tax filings, and genuine inventory availability.',
      'Advertising budgets, marketplace commissions, logistics fees, and platform subscriptions are billed directly by the respective marketplace or ad platform and are separate from EcomVanta service retainers unless expressly stated in writing.',
    ],
  },
  {
    id: 'fees-and-payments',
    heading: 'Fees, Proposals & Refunds',
    paragraphs: [
      'Service fees, billing cycles, promotional discounts, and payment milestones are specified in your formal quotation or engagement agreement. Promotional offers (such as seasonal discounts) apply strictly to eligible new scopes within the stated validity window and cannot be combined unless approved in writing.',
      'Because agency services involve dedicated manpower, strategy, and ongoing operational work, service retainers already commenced are generally non-refundable except as expressly provided in a signed service agreement.',
    ],
  },
  {
    id: 'intellectual-property',
    heading: 'Intellectual Property Rights',
    paragraphs: [
      'All Website content—including text, graphics, layout design, logos, case study summaries, and proprietary documentation—is owned by or licensed to EcomVanta and protected under applicable intellectual property laws.',
      'You may not copy, scrape, redistribute, or commercially exploit Website materials without prior written consent from EcomVanta. Upon full payment for contracted creative deliverables, client-specific product creatives and catalog assets belong to the client as outlined in the service agreement.',
    ],
  },
  {
    id: 'acceptable-use',
    heading: 'Permitted Website Use',
    paragraphs: [
      'You agree not to misuse the Website, attempt unauthorized access to administrative panels or APIs, submit fraudulent or spam inquiries, transmit malicious code, or interfere with Website availability.',
    ],
  },
  {
    id: 'limitation-of-liability',
    heading: 'Limitation of Liability',
    paragraphs: [
      'While EcomVanta applies industry best practices to manage seller operations, third-party marketplaces independently control search ranking algorithms, listing approvals, category gating, ad auctions, and account enforcement decisions.',
      'To the maximum extent permitted by law, EcomVanta shall not be liable for indirect, incidental, consequential, or special damages, or for revenue fluctuations caused by marketplace policy updates, stockouts, pricing competition, or platform outages.',
    ],
  },
  {
    id: 'governing-law',
    heading: 'Governing Law & Jurisdiction',
    paragraphs: [
      'These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes arising out of or relating to the Website or our services shall be subject to the exclusive jurisdiction of the competent courts in New Delhi, India.',
      'For questions regarding these terms, contact us at ecomvanta40@gmail.com or +91 878 724 9407.',
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <PolicyPageLayout
      badge="Legal Agreement"
      title="Terms & Conditions"
      subtitle="The terms governing your access to the EcomVanta website, free marketplace consultations, and e-commerce account management services."
      lastUpdated="December 17, 2026"
      currentPath="/terms-and-conditions"
      sections={TERMS_SECTIONS}
    />
  );
}
