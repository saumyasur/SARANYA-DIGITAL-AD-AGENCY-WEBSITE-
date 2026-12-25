import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'SARANYA DIGITAL AD AGENCY – Digital Marketing & Creative Ads',
    description:
      'Professional poster design, promotional reels, video advertisements, and social media management in Kolkata, Howrah & Hooghly. Call 8918329765.',
  },
  '/about': {
    title: 'About Us – SARANYA DIGITAL AD AGENCY',
    description:
      'Learn how SARANYA DIGITAL AD AGENCY supports businesses in Kolkata, Howrah & Hooghly with clear visual branding and digital advertising.',
  },
  '/services': {
    title: 'Our Services – Poster Design, Reels & Social Media | SARANYA',
    description:
      'Explore Poster Design Service, Reels Editing Service, Video Advertisement Service, and Social Media Management for growing businesses.',
  },
  '/portfolio': {
    title: 'Our Portfolio – SARANYA DIGITAL AD AGENCY',
    description:
      'Browse creative posters, promotional reels, video advertisements, and social media campaigns published by SARANYA DIGITAL AD AGENCY.',
  },
  '/pricing': {
    title: 'Pricing & Custom Packages – SARANYA DIGITAL AD AGENCY',
    description:
      'Custom digital advertising packages tailored to your business goals. Contact SARANYA DIGITAL AD AGENCY on 8918329765 for pricing.',
  },
  '/tools': {
    title: 'Free Marketing Tools – WhatsApp Link, QR, Hashtag & Resizer',
    description:
      'Free online marketing utilities: WhatsApp link generator, QR code PNG generator, hashtag generator, and thumbnail image resizer.',
  },
  '/contact': {
    title: 'Contact Us – SARANYA DIGITAL AD AGENCY | 8918329765',
    description:
      'Contact SARANYA DIGITAL AD AGENCY by phone or WhatsApp at 8918329765 or send an enquiry for poster design, reels, and social media management.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy – SARANYA DIGITAL AD AGENCY',
    description:
      'How SARANYA DIGITAL AD AGENCY collects, uses, and protects enquiry information submitted through this website.',
  },
  '/owner': {
    title: 'Owner Studio – SARANYA DIGITAL AD AGENCY',
    description: 'Manage client enquiries, portfolio items, and brand logo for SARANYA DIGITAL AD AGENCY.',
  },
};

export function SeoManager() {
  const { pathname } = useLocation();
  const { lang } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const meta = ROUTE_META[pathname] || ROUTE_META['/'];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [pathname, lang]);

  return null;
}
