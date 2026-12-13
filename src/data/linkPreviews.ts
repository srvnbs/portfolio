// Hover preview cards for external text links (see src/components/PreviewLink.tsx).
// Keyed by the exact href. M2P entries are shortened from each page's own title and
// meta description; Bread Financial is written by hand (its site blocks
// automated fetches). Update an entry when its link or the target page changes.

export type LinkPreview = { title: string; description: string };

export const linkPreviews: Record<string, LinkPreview> = {
  'https://www.breadfinancial.com/': {
    title: 'Bread Financial',
    description: 'Financial services company offering credit cards, payment, lending and saving products.',
  },
  'https://m2pfintech.com/': {
    title: 'M2P Fintech',
    description: 'Core banking, lending and payment services for fintechs, banks and businesses, delivered through APIs.',
  },
  'https://m2pfintech.com/loan-management-system/': {
    title: 'Loan Management System · M2P Fintech',
    description: 'API-first loan management for end-to-end loan servicing, product configuration and compliance.',
  },
  'https://m2pfintech.com/micro-finance/': {
    title: 'Microfinance Software · M2P Fintech',
    description: 'A microfinance lending suite that helps MFIs reach last-mile borrowers.',
  },
  'https://m2pfintech.com/loan-origination-system/': {
    title: 'Loan Origination System · M2P Fintech',
    description: 'Digitises onboarding, automates decisioning and streamlines loan approvals.',
  },
  'https://m2pfintech.com/loan-origination-system/gold-loan/': {
    title: 'Gold Loan Origination System · M2P Fintech',
    description: 'Automates gold valuation, loan approvals and compliance for gold lending.',
  },
};
