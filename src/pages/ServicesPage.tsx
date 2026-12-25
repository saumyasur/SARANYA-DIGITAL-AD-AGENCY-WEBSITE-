import { Link } from 'react-router-dom';
import { Check, MessageCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES, buildWhatsAppUrl } from '../data/content';
import { MediaFrame } from '../components/MediaFrame';

export function ServicesPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-white">
      <section className="bg-brand-light/70 border-b border-brand-border py-14 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-brand-accent mb-2">
            {lang === 'en' ? 'Digital Advertising Solutions' : 'ডিজিটাল বিজ্ঞাপন সমাধান'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight max-w-2xl">
            {lang === 'en' ? 'Our Services' : 'আমাদের পরিষেবাসমূহ'}
          </h1>
          <p className="mt-4 text-base text-brand-muted max-w-2xl leading-relaxed">
            {lang === 'en'
              ? 'Focused creative production designed to make your business stand out clearly across social media, digital advertisements, and local promotions.'
              : 'সোশ্যাল মিডিয়া, ডিজিটাল বিজ্ঞাপন এবং স্থানীয় প্রচারে আপনার ব্যবসাকে পেশাদারভাবে তুলে ধরার জন্য আমাদের বিশেষায়িত সৃজনশীল পরিষেবা।'}
          </p>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16 lg:space-y-24">
        {SERVICES.map((service, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                <div className="rounded-xl overflow-hidden border border-brand-border">
                  <MediaFrame
                    src={service.image}
                    alt={service.imageAlt[lang]}
                    aspectClass="aspect-[4/3]"
                  />
                </div>
              </div>

              <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                <p className="font-mono text-xs font-medium text-brand-accent mb-2 tabular-nums">
                  {lang === 'en' ? `Service ${service.index}` : `পরিষেবা ${service.index}`}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-brand-primary tracking-tight">
                  {service.title[lang]}
                </h2>
                <p className="mt-3 text-base text-brand-muted leading-relaxed">
                  {service.shortDesc[lang]}
                </p>

                <ul className="mt-6 space-y-3">
                  {service.bullets[lang].map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm sm:text-base text-brand-ink pb-3 border-b border-brand-border/60 last:border-b-0 last:pb-0"
                    >
                      <Check className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMsg[lang])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {lang === 'en' ? 'WhatsApp Enquiry' : 'হোয়াটসঅ্যাপে জিজ্ঞাসা করুন'}
                    </span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-brand-primary border border-brand-border hover:bg-brand-light rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>{lang === 'en' ? 'Request Quote' : 'কোটেশন চান'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
