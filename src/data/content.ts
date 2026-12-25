import type { Language, PortfolioCategory } from '../types';

export const BRAND_NAME = 'SARANYA DIGITAL AD AGENCY';
export const PHONE_DISPLAY = '8918329765';
export const PHONE_INTL = '+91 8918329765';
export const PHONE_HREF = 'tel:+918918329765';
export const WHATSAPP_BASE = 'https://wa.me/918918329765';

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return WHATSAPP_BASE;
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export const AGENCY_IMAGES = {
  hero: '/src/assets/images/hero_agency_workspace_1798124867518.jpg',
  posterDesign: '/src/assets/images/service_poster_design_1798124840020.jpg',
  reelsVideo: '/src/assets/images/service_reels_video_1798124844721.jpg',
  socialMedia: '/src/assets/images/service_social_media_1798124840215.jpg',
} as const;

export interface ServiceItem {
  id: 'poster' | 'video' | 'social';
  index: string;
  keyValue: string;
  image: string;
  imageAlt: Record<Language, string>;
  title: Record<Language, string>;
  shortDesc: Record<Language, string>;
  bullets: Record<Language, string[]>;
  whatsappMsg: Record<Language, string>;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'poster',
    index: '01',
    keyValue: 'Poster Design',
    image: AGENCY_IMAGES.posterDesign,
    imageAlt: {
      en: 'Brand color swatches, blank poster sheets, and graphic pen tablet prepared for business poster design',
      bn: 'ব্যবসায়িক পোস্টার ডিজাইনের জন্য রঙের সোয়াচ, পোস্টার শিট এবং গ্রাফিক ট্যাবলেট',
    },
    title: {
      en: 'Poster Design',
      bn: 'পোস্টার ডিজাইন',
    },
    shortDesc: {
      en: 'Crisp, brand-consistent promotional posters crafted for local offers, seasonal campaigns, admissions, and product launches.',
      bn: 'অফার, উৎসব, ভর্তি প্রচার ও পণ্য লঞ্চের জন্য পরিচ্ছন্ন ও ব্র্যান্ড-সম্মত প্রমোশনাল পোস্টার।',
    },
    bullets: {
      en: [
        'Social Media Promotional Posters',
        'Business Advertisement Posters',
        'Festival & Seasonal Posters',
        'Admission & Educational Posters',
        'Product Promotional Designs',
      ],
      bn: [
        'সোশ্যাল মিডিয়া প্রমোশনাল পোস্টার',
        'ব্যবসায়িক বিজ্ঞাপন পোস্টার',
        'উৎসব ও মৌসুমি পোস্টার',
        'ভর্তি ও শিক্ষামূলক পোস্টার',
        'পণ্য প্রমোশনাল ডিজাইন',
      ],
    },
    whatsappMsg: {
      en: 'Hello SARANYA DIGITAL AD AGENCY, I would like to enquire about Poster Design services for my business.',
      bn: 'নমস্কার সারণ্য ডিজিটাল অ্যাড এজেন্সি, আমি আমার ব্যবসার জন্য পোস্টার ডিজাইন পরিষেবা সম্পর্কে জানতে চাই।',
    },
  },
  {
    id: 'video',
    index: '02',
    keyValue: 'Reels & Video Ads',
    image: AGENCY_IMAGES.reelsVideo,
    imageAlt: {
      en: 'Mirrorless camera on a motorized stabilizer gimbal and softbox lighting inside a clean advertising studio',
      bn: 'প্রমোশনাল রিলস ও ভিডিও বিজ্ঞাপন তৈরির জন্য স্টুডিও ক্যামেরা, গিম্বল ও লাইটিং সেটআপ',
    },
    title: {
      en: 'Reels & Video Ads',
      bn: 'রিলস ও ভিডিও বিজ্ঞাপন',
    },
    shortDesc: {
      en: 'Engaging short-form reels and commercial advertisement videos structured to hold viewer attention and drive customer enquiries.',
      bn: 'দর্শকের মনোযোগ ধরে রাখতে এবং গ্রাহকের অনুসন্ধান বাড়াতে আকর্ষণীয় রিলস ও বাণিজ্যিক ভিডিও বিজ্ঞাপন।',
    },
    bullets: {
      en: [
        'Professional Promotional Reels',
        'Product Advertisement Videos',
        'Business Promotional Videos',
        'Social Media Video Editing',
        'AI-Assisted Creative Advertisements',
      ],
      bn: [
        'পেশাদার প্রমোশনাল রিলস',
        'পণ্য বিজ্ঞাপন ভিডিও',
        'ব্যবসায়িক প্রচারমূলক ভিডিও',
        'সোশ্যাল মিডিয়া ভিডিও এডিটিং',
        'এআই-সহায়ক সৃজনশীল বিজ্ঞাপন',
      ],
    },
    whatsappMsg: {
      en: 'Hello SARANYA DIGITAL AD AGENCY, I would like to enquire about Reels & Video Advertisement services.',
      bn: 'নমস্কার সারণ্য ডিজিটাল অ্যাড এজেন্সি, আমি রিলস ও ভিডিও বিজ্ঞাপন পরিষেবা সম্পর্কে জানতে চাই।',
    },
  },
  {
    id: 'social',
    index: '03',
    keyValue: 'Social Media Management',
    image: AGENCY_IMAGES.socialMedia,
    imageAlt: {
      en: 'Digital strategist workspace showing a planning notebook, smartphone stand, and campaign wireframe laptop',
      bn: 'সোশ্যাল মিডিয়া পরিচালনার জন্য কন্টেন্ট প্ল্যানিং নোটবুক, স্মার্টফোন ও ল্যাপটপ',
    },
    title: {
      en: 'Social Media Management',
      bn: 'সোশ্যাল মিডিয়া ম্যানেজমেন্ট',
    },
    shortDesc: {
      en: 'Consistent page presence, structured content calendars, and planned promotional campaigns across Facebook and Instagram.',
      bn: 'ফেসবুক ও ইনস্টাগ্রামে নিয়মিত পোস্ট, কন্টেন্ট ক্যালেন্ডার এবং পরিকল্পিত প্রচারমূলক ক্যাম্পেইন।',
    },
    bullets: {
      en: [
        'Facebook Page Management',
        'Instagram Management',
        'Content Planning',
        'Creative Post Design',
        'Promotional Campaign Planning',
      ],
      bn: [
        'ফেসবুক পেজ ম্যানেজমেন্ট',
        'ইনস্টাগ্রাম ম্যানেজমেন্ট',
        'কন্টেন্ট প্ল্যানিং',
        'সৃজনশীল পোস্ট ডিজাইন',
        'প্রমোশনাল ক্যাম্পেইন প্ল্যানিং',
      ],
    },
    whatsappMsg: {
      en: 'Hello SARANYA DIGITAL AD AGENCY, I would like to enquire about Social Media Management.',
      bn: 'নমস্কার সারণ্য ডিজিটাল অ্যাড এজেন্সি, আমি সোশ্যাল মিডিয়া ম্যানেজমেন্ট পরিষেবা সম্পর্কে জানতে চাই।',
    },
  },
];

export const PORTFOLIO_CATEGORIES: { id: 'all' | PortfolioCategory; label: Record<Language, string> }[] = [
  { id: 'all', label: { en: 'All Work', bn: 'সকল কাজ' } },
  { id: 'poster-designs', label: { en: 'Poster Designs', bn: 'পোস্টার ডিজাইন' } },
  { id: 'promotional-reels', label: { en: 'Promotional Reels', bn: 'প্রমোশনাল রিলস' } },
  { id: 'video-advertisements', label: { en: 'Video Advertisements', bn: 'ভিডিও বিজ্ঞাপন' } },
  { id: 'social-media-campaigns', label: { en: 'Social Media Campaigns', bn: 'সোশ্যাল মিডিয়া ক্যাম্পেইন' } },
];

export const TARGET_SECTORS: Record<Language, string[]> = {
  en: [
    'Small & Medium Businesses',
    'Restaurants & Caterers',
    'Computer Centres & Educational Institutes',
    'Retail Shops & Local Businesses',
    'Real Estate Businesses',
    'Freelancers & Professionals',
  ],
  bn: [
    'ক্ষুদ্র ও মাঝারি ব্যবসা',
    'রেস্টুরেন্ট ও ক্যাটারার্স',
    'কম্পিউটার সেন্টার ও শিক্ষাপ্রতিষ্ঠান',
    'রিটেল দোকান ও স্থানীয় ব্যবসা',
    'রিয়েল এস্টেট ব্যবসা',
    'ফ্রিল্যান্সার ও পেশাদার ব্যক্তিত্ব',
  ],
};

export const UI_COPY = {
  nav: {
    home: { en: 'Home', bn: 'হোম' },
    about: { en: 'About', bn: 'আমাদের সম্পর্কে' },
    services: { en: 'Services', bn: 'পরিষেবা' },
    portfolio: { en: 'Portfolio', bn: 'পোর্টফোলিও' },
    pricing: { en: 'Pricing', bn: 'প্যাকেজ' },
    tools: { en: 'Free Tools', bn: 'ফ্রি টুলস' },
    contact: { en: 'Contact Us', bn: 'যোগাযোগ করুন' },
    privacy: { en: 'Privacy Policy', bn: 'গোপনীয়তা নীতি' },
    owner: { en: 'Owner Studio', bn: 'মালিক প্যানেল' },
  },
  hero: {
    kicker: {
      en: 'Kolkata · Howrah · Hooghly',
      bn: 'কলকাতা · হাওড়া · হুগলি',
    },
    headline: {
      en: 'Creative Advertising That Helps Your Business Grow',
      bn: 'আপনার ব্যবসার প্রচারে সৃজনশীলতার নতুন ঠিকানা',
    },
    subheadline: {
      en: 'Professional Posters, Reels, Video Advertisements & Social Media Management for Growing Businesses.',
      bn: 'ক্রমবর্ধমান ব্যবসার জন্য পেশাদার পোস্টার ডিজাইন, রিলস, ভিডিও বিজ্ঞাপন ও সোশ্যাল মিডিয়া ম্যানেজমেন্ট।',
    },
    primaryCta: {
      en: 'Get a Free Consultation',
      bn: 'বিনামূল্যে পরামর্শ নিন',
    },
    secondaryCta: {
      en: 'View Our Work',
      bn: 'আমাদের কাজ দেখুন',
    },
    whatsappCta: {
      en: 'Chat on WhatsApp',
      bn: 'হোয়াটসঅ্যাপে কথা বলুন',
    },
    imageAlt: {
      en: 'Bright digital advertising studio workspace with a display showing blue geometric layout designs, compact camera on tripod, and graphic tablet',
      bn: 'আধুনিক ডিজিটাল অ্যাডভারটাইজিং স্টুডিও যেখানে ডিজাইন মনিটর, ক্যামেরা এবং গ্রাফিক ট্যাবলেট রয়েছে',
    },
  },
  about: {
    title: {
      en: 'About Us',
      bn: 'আমাদের সম্পর্কে',
    },
    lead: {
      en: 'SARANYA DIGITAL AD AGENCY is a creative advertising and digital marketing service provider focused on helping businesses present their brands professionally through engaging visual content and digital advertising solutions.',
      bn: 'সারণ্য ডিজিটাল অ্যাড এজেন্সি একটি সৃজনশীল বিজ্ঞাপন ও ডিজিটাল মার্কেটিং পরিষেবা প্রদানকারী সংস্থা, যা আকর্ষণীয় ভিজ্যুয়াল কন্টেন্ট এবং ডিজিটাল বিজ্ঞাপনের মাধ্যমে ব্যবসাগুলোকে পেশাদারভাবে তাদের ব্র্যান্ড তুলে ধরতে সহায়তা করে।',
    },
    approachTitle: {
      en: 'How We Support Local & Growing Brands',
      bn: 'আমরা যেভাবে আপনার ব্র্যান্ডকে সহায়তা করি',
    },
    pillars: [
      {
        title: { en: 'Clear Brand Presentation', bn: 'পরিচ্ছন্ন ব্র্যান্ড উপস্থাপনা' },
        desc: {
          en: 'Every poster, reel, and campaign graphic is structured for readability, visual consistency, and instant customer clarity on mobile screens.',
          bn: 'প্রতিটি পোস্টার, রিল ও ক্যাম্পেইন গ্রাফিক মোবাইল স্ক্রিনে সহজপাঠ্য ও ব্র্যান্ডের সাথে সামঞ্জস্যপূর্ণ করে তৈরি করা হয়।',
        },
      },
      {
        title: { en: 'Enquiry-Focused Creative Work', bn: 'গ্রাহক অনুসন্ধান-কেন্দ্রিক ডিজাইন' },
        desc: {
          en: 'We pair strong messaging with clear calls to action so viewers know exactly how to call or message your business on WhatsApp.',
          bn: 'আকর্ষণীয় বার্তার সাথে স্পষ্ট কল-টু-অ্যাকশন যুক্ত করা হয় যাতে দর্শকরা সহজেই আপনার সাথে যোগাযোগ করতে পারেন।',
        },
      },
      {
        title: { en: 'Bilingual Reach Across Bengal', bn: 'বাংলা ও ইংরেজিতে প্রচার' },
        desc: {
          en: 'Creative assets can be prepared in clean English, Bengali, or both—helping businesses across Kolkata, Howrah, and Hooghly connect naturally with customers.',
          bn: 'ইংরেজি, বাংলা কিংবা উভয় ভাষায় বিজ্ঞাপন তৈরি করা হয়, যা কলকাতা, হাওড়া ও হুগলির গ্রাহকদের সাথে সরাসরি সংযোগ তৈরি করে।',
        },
      },
    ],
  },
  pricing: {
    title: { en: 'Pricing & Packages', bn: 'প্রাইসিং ও প্যাকেজ' },
    subtitle: {
      en: 'Every business has different campaign goals and monthly creative needs. We prepare tailored packages after understanding your exact requirement.',
      bn: 'প্রতিটি ব্যবসার প্রচার লক্ষ্য ও প্রয়োজন ভিন্ন। আপনার চাহিদা বুঝে আমরা উপযুক্ত কাস্টম প্যাকেজ তৈরি করি।',
    },
    badgeText: { en: 'Custom Packages Available', bn: 'কাস্টম প্যাকেজ উপলব্ধ' },
    priceHeadline: { en: 'Contact Us for Pricing', bn: 'মূল্য জানতে যোগাযোগ করুন' },
    ctaWhatsApp: { en: 'Enquire on WhatsApp', bn: 'হোয়াটসঅ্যাপে জানুন' },
    ctaForm: { en: 'Request Custom Quote', bn: 'কাস্টম কোটেশন চান' },
    packages: [
      {
        id: 'poster-pack',
        name: { en: 'Poster Design Package', bn: 'পোস্টার ডিজাইন প্যাকেজ' },
        scope: {
          en: 'Ideal for shops, educational institutes, restaurants, and seasonal promotions needing crisp static creatives.',
          bn: 'দোকান, শিক্ষাপ্রতিষ্ঠান, রেস্টুরেন্ট ও উৎসবের প্রচারের জন্য নিয়মিত পোস্টার ডিজাইন।',
        },
        items: {
          en: [
            'Social Media & Offer Posters',
            'Festival & Admission Graphics',
            'English or Bengali Typography',
            'Direct WhatsApp Coordination',
          ],
          bn: [
            'সোশ্যাল মিডিয়া ও অফার পোস্টার',
            'উৎসব ও ভর্তি প্রচারের গ্রাফিক্স',
            'ইংরেজি বা বাংলা টাইপোগ্রাফি',
            'সরাসরি হোয়াটসঅ্যাপ সমন্বয়',
          ],
        },
      },
      {
        id: 'video-pack',
        name: { en: 'Reels & Video Ad Package', bn: 'রিলস ও ভিডিও বিজ্ঞাপন প্যাকেজ' },
        scope: {
          en: 'Built for businesses launching products, running digital ad campaigns, or growing short-form video reach.',
          bn: 'পণ্য লঞ্চ, ডিজিটাল বিজ্ঞাপন এবং শর্ট-ফর্ম ভিডিওর মাধ্যমে প্রচার বাড়ানোর জন্য উপযুক্ত।',
        },
        items: {
          en: [
            'Promotional Reels & Shorts Editing',
            'Product & Business Video Ads',
            'AI-Assisted Creative Visuals',
            'Ready-to-Publish Vertical Formats',
          ],
          bn: [
            'প্রমোশনাল রিলস ও শর্টস এডিটিং',
            'পণ্য ও ব্যবসার ভিডিও বিজ্ঞাপন',
            'এআই-সহায়ক সৃজনশীল ভিজ্যুয়াল',
            'পোস্ট করার জন্য প্রস্তুত ভার্টিক্যাল ফরম্যাট',
          ],
        },
      },
      {
        id: 'social-pack',
        name: { en: 'Full Social Media Management', bn: 'সম্পূর্ণ সোশ্যাল মিডিয়া ম্যানেজমেন্ট' },
        scope: {
          en: 'End-to-end monthly creative planning and page handling across Facebook and Instagram.',
          bn: 'ফেসবুক ও ইনস্টাগ্রামের জন্য মাসব্যাপী কন্টেন্ট প্ল্যানিং, ডিজাইন ও পেজ পরিচালনা।',
        },
        items: {
          en: [
            'Facebook & Instagram Page Handling',
            'Monthly Content Calendar',
            'Creative Posters & Campaign Visuals',
            'Ongoing Promotional Planning',
          ],
          bn: [
            'ফেসবুক ও ইনস্টাগ্রাম পেজ পরিচালনা',
            'মাসিক কন্টেন্ট ক্যালেন্ডার',
            'সৃজনশীল পোস্টার ও ক্যাম্পেইন ডিজাইন',
            'ধারাবাহিক প্রচার পরিকল্পনা',
          ],
        },
      },
    ],
  },
  form: {
    heading: { en: 'Send an Enquiry', bn: 'আপনার অনুসন্ধান পাঠান' },
    subheading: {
      en: 'Share your business requirement below and our team will reach out via phone or WhatsApp.',
      bn: 'নিচের ফর্মে আপনার প্রয়োজনের তথ্য দিন; আমরা ফোন বা হোয়াটসঅ্যাপে আপনার সাথে যোগাযোগ করব।',
    },
    customerName: { en: 'Customer Name', bn: 'আপনার নাম' },
    businessName: { en: 'Business Name', bn: 'ব্যবসার নাম' },
    mobileNumber: { en: 'Mobile Number', bn: 'মোবাইল নম্বর' },
    service: { en: 'Required Service', bn: 'প্রয়োজনীয় পরিষেবা' },
    message: { en: 'Message / Requirement', bn: 'বার্তা / প্রয়োজনীয় বিবরণ' },
    submit: { en: 'Submit Enquiry', bn: 'অনুসন্ধান পাঠান' },
    submitting: { en: 'Submitting...', bn: 'পাঠানো হচ্ছে...' },
    orDirect: { en: 'Or connect directly:', bn: 'অথবা সরাসরি যোগাযোগ করুন:' },
    serviceOptions: [
      { value: 'Poster Design', label: { en: 'Poster Design', bn: 'পোস্টার ডিজাইন' } },
      { value: 'Reels & Video Ads', label: { en: 'Reels & Video Ads', bn: 'রিলস ও ভিডিও বিজ্ঞাপন' } },
      { value: 'Social Media Management', label: { en: 'Social Media Management', bn: 'সোশ্যাল মিডিয়া ম্যানেজমেন্ট' } },
      { value: 'Custom Package', label: { en: 'Custom Package', bn: 'কাস্টম প্যাকেজ' } },
    ],
  },
  contact: {
    title: { en: 'Contact Us', bn: 'যোগাযোগ করুন' },
    subtitle: {
      en: 'Ready to promote your business with professional posters, reels, or social media management? Reach us directly by phone, WhatsApp, or the enquiry form.',
      bn: 'পেশাদার পোস্টার, রিলস বা সোশ্যাল মিডিয়া ম্যানেজমেন্টের মাধ্যমে আপনার ব্যবসার প্রচার শুরু করতে সরাসরি কল করুন, হোয়াটসঅ্যাপ করুন অথবা ফর্মটি পূরণ করুন।',
    },
    callNow: { en: 'Call +91 8918329765', bn: 'কল করুন +91 8918329765' },
    whatsappNow: { en: 'WhatsApp 8918329765', bn: 'হোয়াটসঅ্যাপ 8918329765' },
    serviceAreas: {
      en: 'Serving businesses across Kolkata, Howrah, Hooghly & remote clients across West Bengal.',
      bn: 'কলকাতা, হাওড়া, হুগলি এবং সমগ্র পশ্চিমবঙ্গের ব্যবসার জন্য অনলাইন ও ডিজিটাল পরিষেবা।',
    },
  },
  footer: {
    tagline: {
      en: 'Creative digital advertising, poster design, reels production, and social media management for growing businesses.',
      bn: 'ক্রমবর্ধমান ব্যবসার জন্য সৃজনশীল ডিজিটাল বিজ্ঞাপন, পোস্টার ডিজাইন, রিলস ও সোশ্যাল মিডিয়া ম্যানেজমেন্ট।',
    },
    quickLinks: { en: 'Navigation', bn: 'পেজসমূহ' },
    connect: { en: 'Direct Contact', bn: 'সরাসরি যোগাযোগ' },
    rights: { en: 'All rights reserved.', bn: 'সর্বস্বত্ব সংরক্ষিত।' },
  },
} as const;
