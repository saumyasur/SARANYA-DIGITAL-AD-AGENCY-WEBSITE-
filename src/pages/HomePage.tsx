import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone, Check, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  AGENCY_IMAGES,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICES,
  TARGET_SECTORS,
  UI_COPY,
  buildWhatsAppUrl,
} from '../data/content';
import { MediaFrame } from '../components/MediaFrame';
import { EnquiryForm } from '../components/EnquiryForm';

export function HomePage() {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-brand-light/70 via-white to-white border-b border-brand-border/70">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center reveal-up">
              <p className="text-xs sm:text-sm font-semibold text-brand-accent tracking-wide mb-3">
                {UI_COPY.hero.kicker[lang]}
              </p>
              <h1
                className={`font-bold text-brand-primary tracking-tight ${
                  lang === 'bn'
                    ? 'text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.24]'
                    : 'text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.1]'
                }`}
              >
                {UI_COPY.hero.headline[lang]}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-brand-muted leading-relaxed max-w-xl">
                {UI_COPY.hero.subheadline[lang]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-brand-primary bg-white border border-brand-border hover:bg-brand-light rounded-lg transition-colors whitespace-nowrap"
                >
                  {UI_COPY.hero.secondaryCta[lang]}
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    lang === 'en'
                      ? 'Hello SARANYA DIGITAL AD AGENCY, I would like a free consultation for my business.'
                      : 'নমস্কার সারণ্য ডিজিটাল অ্যাড এজেন্সি, আমি আমার ব্যবসার জন্য বিনামূল্যে পরামর্শ নিতে চাই।'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] hover:bg-[#DCFCE7] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{UI_COPY.hero.whatsappCta[lang]}</span>
                </a>
              </div>

              <p className="mt-6 text-xs text-brand-muted tabular-nums">
                {lang === 'en' ? 'Direct Phone & WhatsApp: ' : 'সরাসরি ফোন ও হোয়াটসঅ্যাপ: '}
                <a href={PHONE_HREF} className="font-semibold text-brand-primary hover:underline">
                  +91 {PHONE_DISPLAY}
                </a>
              </p>
            </div>

            <div className="lg:col-span-6 flex items-stretch reveal-up">
              <div className="w-full rounded-xl overflow-hidden border border-brand-border shadow-sm">
                <MediaFrame
                  src={AGENCY_IMAGES.hero}
                  alt={UI_COPY.hero.imageAlt[lang]}
                  aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-brand-accent mb-2">
                {lang === 'en' ? 'What We Do' : 'আমাদের পরিষেবাসমূহ'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-primary tracking-tight">
                {lang === 'en'
                  ? 'Three Focused Digital Advertising Services'
                  : 'ব্যবসার প্রচারের জন্য তিনটি মূল ডিজিটাল পরিষেবা'}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:text-brand-primary whitespace-nowrap"
            >
              <span>{lang === 'en' ? 'Explore all service details' : 'সকল পরিষেবার বিবরণ দেখুন'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col bg-white border border-brand-border rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                <MediaFrame
                  src={service.image}
                  alt={service.imageAlt[lang]}
                  aspectClass="aspect-[4/3]"
                  className="border-b border-brand-border/60"
                />
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-mono text-brand-accent font-medium mb-1.5 tabular-nums">
                    {service.index}. {service.title[lang]}
                  </p>
                  <h3 className="text-lg font-bold text-brand-primary">{service.title[lang]}</h3>
                  <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                    {service.shortDesc[lang]}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-brand-ink flex-1">
                    {service.bullets[lang].slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-4 border-t border-brand-border flex items-center justify-between gap-3">
                    <Link
                      to={`/services#${service.id}`}
                      className="text-sm font-semibold text-brand-primary hover:text-brand-accent transition-colors whitespace-nowrap"
                    >
                      {lang === 'en' ? 'Learn more' : 'বিস্তারিত'}
                    </Link>
                    <a
                      href={buildWhatsAppUrl(service.whatsappMsg[lang])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] hover:underline whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'WhatsApp' : 'হোয়াটসঅ্যাপ'}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-16 bg-brand-tint border-y border-brand-border">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-brand-accent mb-2">
                {lang === 'en' ? 'Built For Growing Businesses' : 'যাদের জন্য আমাদের পরিষেবা'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-primary tracking-tight">
                {lang === 'en'
                  ? 'Practical Visual Advertising Across Industries'
                  : 'বিভিন্ন ধরনের ব্যবসার জন্য কার্যকর ডিজিটাল প্রচার'}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-brand-muted leading-relaxed">
                {UI_COPY.about.lead[lang]}
              </p>
              <Link
                to="/about"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent"
              >
                <span>{lang === 'en' ? 'Read about our agency' : 'আমাদের সম্পর্কে আরও জানুন'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TARGET_SECTORS[lang].map((sector, idx) => (
                <div
                  key={sector}
                  className="bg-white border border-brand-border rounded-lg px-5 py-4 flex items-center gap-3"
                >
                  <span className="font-mono text-xs font-medium text-brand-accent tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-brand-ink">{sector}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Custom Packages & Free Tools Band */}
      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-brand-primary text-white rounded-xl p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-brand-light/85 mb-2">
                  {UI_COPY.pricing.badgeText[lang]}
                </p>
                <h2 className="text-2xl font-bold tracking-tight">
                  {UI_COPY.pricing.priceHeadline[lang]}
                </h2>
                <p className="mt-3 text-sm text-brand-light/85 leading-relaxed">
                  {UI_COPY.pricing.subtitle[lang]}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-white text-brand-primary hover:bg-brand-light rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{lang === 'en' ? 'View Packages' : 'প্যাকেজ দেখুন'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    lang === 'en'
                      ? 'Hello SARANYA DIGITAL AD AGENCY, please share custom package details for my business.'
                      : 'নমস্কার সারণ্য ডিজিটাল অ্যাড এজেন্সি, আমার ব্যবসার জন্য কাস্টম প্যাকেজের তথ্য জানাবেন।'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{lang === 'en' ? 'WhatsApp Us' : 'হোয়াটসঅ্যাপ করুন'}</span>
                </a>
              </div>
            </div>

            <div className="bg-brand-light border border-brand-border rounded-xl p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-accent mb-2">
                  <Wrench className="w-4 h-4" />
                  <span>{UI_COPY.nav.tools[lang]}</span>
                </div>
                <h2 className="text-2xl font-bold text-brand-primary tracking-tight">
                  {lang === 'en'
                    ? 'Four Free Browser Utilities for Business Owners'
                    : 'ব্যবসায়ীদের জন্য চারটি বিনামূল্যের মার্কেটিং টুল'}
                </h2>
                <p className="mt-3 text-sm text-brand-muted leading-relaxed">
                  {lang === 'en'
                    ? 'Generate WhatsApp chat links, download QR codes as PNG, create platform-ready hashtags, and resize thumbnails locally in your browser.'
                    : 'হোয়াটসঅ্যাপ লিংক তৈরি করুন, QR কোড PNG ডাউনলোড করুন, হ্যাশট্যাগ তৈরি করুন এবং ইউটিউব ও ইনস্টাগ্রামের জন্য ছবি রিসাইজ করুন।'}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-brand-primary text-white hover:bg-brand-primary-dark rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{lang === 'en' ? 'Open Free Marketing Tools' : 'ফ্রি টুলস ব্যবহার করুন'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Generation Section */}
      <section className="py-16 lg:py-20 bg-brand-tint border-t border-brand-border">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-brand-accent mb-2">
                {lang === 'en' ? 'Start Your Campaign' : 'আজই শুরু করুন'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-primary tracking-tight">
                {lang === 'en'
                  ? 'Discuss Your Advertising Requirement'
                  : 'আপনার বিজ্ঞাপনের প্রয়োজন নিয়ে কথা বলুন'}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-brand-muted leading-relaxed">
                {UI_COPY.contact.subtitle[lang]}
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-3 px-4 py-3.5 bg-white border border-brand-border rounded-lg hover:border-brand-accent transition-colors"
                >
                  <Phone className="w-5 h-5 text-brand-primary shrink-0" />
                  <div>
                    <p className="text-xs text-brand-muted">{lang === 'en' ? 'Call Directly' : 'সরাসরি কল'}</p>
                    <p className="text-sm font-bold text-brand-primary tabular-nums">+91 {PHONE_DISPLAY}</p>
                  </div>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    lang === 'en'
                      ? 'Hello SARANYA DIGITAL AD AGENCY, I would like to discuss my advertising needs.'
                      : 'নমস্কার সারণ্য ডিজিটাল অ্যাড এজেন্সি, আমি আমার বিজ্ঞাপনের প্রয়োজন নিয়ে কথা বলতে চাই।'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3.5 bg-white border border-brand-border rounded-lg hover:border-[#15803D] transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#15803D] shrink-0" />
                  <div>
                    <p className="text-xs text-brand-muted">WhatsApp</p>
                    <p className="text-sm font-bold text-[#15803D] tabular-nums">{PHONE_DISPLAY}</p>
                  </div>
                </a>
              </div>
              <p className="mt-5 text-xs text-brand-muted">
                {UI_COPY.contact.serviceAreas[lang]}
              </p>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
