import React from 'react';
import PolicyPageLayout, { PolicySection } from '@/components/PolicyPageLayout';

const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: 'overview',
    heading: 'Overview & Commitment to Privacy',
    paragraphs: [
      'EcomVanta Marketplace Solutions ("EcomVanta", "we", "our", or "us") is committed to safeguarding the privacy of visitors, prospective clients, and business partners who interact with https://www.ecomvanta.in and our consultation channels.',
      'This Privacy Policy explains what information we collect when you browse our website, submit a lead or audit inquiry form, or engage our marketplace account management services, how we use that information, and the rights available to you.',
    ],
  },
  {
    id: 'information-we-collect',
    heading: 'Information We Collect',
    paragraphs: [
      'We collect only the information necessary to respond to your inquiries, deliver marketplace management services, and improve website performance:',
    ],
    bullets: [
      'Contact & Business Details: Your name, business email address, phone/WhatsApp number, city or region, selected marketplace service, and any project details you voluntarily submit through our contact forms, popup forms, or campaign landing pages.',
      'Client Onboarding Information: When you formally engage EcomVanta, we may process brand information, SKU catalog details, marketplace storefront URLs, and authorized partner-access metadata required to perform the agreed scope of work.',
      'Technical & Analytics Data: Non-personally-identifying browser, device, IP-derived region, referring URL, and page interaction metrics collected through standard server logs and analytics or advertising pixels (such as Google Analytics, Meta Pixel, or similar tools configured on our site).',
    ],
  },
  {
    id: 'how-we-use-information',
    heading: 'How We Use Your Information',
    paragraphs: [
      'We use the information collected for legitimate business purposes, including:',
    ],
    bullets: [
      'Responding to audit requests, consultation bookings, and service inquiries via phone, email, or WhatsApp.',
      'Preparing tailored service proposals, marketplace account audits, and commercial quotes.',
      'Delivering and administering contracted e-commerce account management, catalog optimization, advertising, and reporting services.',
      'Monitoring website reliability, fixing broken links, preventing spam or abuse, and improving content relevance.',
      'Complying with applicable Indian legal, tax, and regulatory requirements.',
    ],
  },
  {
    id: 'cookies-and-tracking',
    heading: 'Cookies & Third-Party Analytics',
    paragraphs: [
      'Our website may use cookies, pixels, and similar technologies to remember preferences, measure traffic, and understand how visitors discover our marketplace services.',
      'You can control or disable cookies through your browser settings at any time. Disabling certain cookies may affect how some site features behave.',
    ],
  },
  {
    id: 'data-sharing',
    heading: 'Data Sharing & Third-Party Processors',
    paragraphs: [
      'We do not sell, rent, or trade your personal contact information to third parties. We may share limited data only in the following circumstances:',
    ],
    bullets: [
      'Trusted infrastructure and communication providers (such as cloud hosting, form delivery, CRM, email, or database services) operating under confidentiality obligations.',
      'Marketplace platforms or integration tools explicitly authorized by you during active client service delivery.',
      'When required by applicable law, court order, or lawful government request.',
    ],
  },
  {
    id: 'data-security-and-retention',
    heading: 'Data Security & Retention',
    paragraphs: [
      'We implement reasonable administrative, technical, and operational safeguards to protect submitted lead records and client materials against unauthorized access, alteration, or disclosure. We never ask clients to share primary marketplace login passwords and follow official delegated user-permission practices.',
      'We retain inquiry and business records only as long as necessary to fulfill the purpose for which they were collected, maintain active client relationships, or satisfy legal and accounting obligations.',
    ],
  },
  {
    id: 'your-rights',
    heading: 'Your Privacy Choices & Rights',
    paragraphs: [
      'In accordance with applicable Indian data protection principles (including the Digital Personal Data Protection Act, 2023 as brought into force), you may request access to, correction of, or deletion of your personal contact details submitted through our website, or opt out of promotional communications at any time.',
      'To exercise any privacy request, please email ecomvanta40@gmail.com with the subject line "Privacy Request" and we will respond within a reasonable timeframe.',
    ],
  },
  {
    id: 'updates-and-contact',
    heading: 'Policy Updates & Grievance Contact',
    paragraphs: [
      'We may update this Privacy Policy periodically to reflect operational, legal, or regulatory changes. The "Last Updated" date at the top of this page indicates the latest revision.',
      'For any questions or privacy concerns, contact EcomVanta Marketplace Solutions, New Delhi, India at ecomvanta40@gmail.com or +91 878 724 9407.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageLayout
      badge="Legal & Privacy"
      title="Privacy Policy"
      subtitle="How EcomVanta Marketplace Solutions collects, uses, stores, and protects your personal and business information when you visit our website or submit an inquiry."
      lastUpdated="December 17, 2026"
      currentPath="/privacy-policy"
      sections={PRIVACY_SECTIONS}
    />
  );
}
