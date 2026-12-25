import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  AGENCY_IMAGES,
  TARGET_SECTORS,
  UI_COPY,
  buildWhatsAppUrl,
} from '../data/content';
import { MediaFrame } from '../components/MediaFrame';

export function AboutPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-white">
      <section className="bg-brand-light/70 border-b border-brand-border py-14 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-brand-accent mb-2">
                {UI_COPY.hero.kicker[lang]}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight">
                {UI_COPY.about.title[lang]}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-brand-ink leading-relaxed">
                {UI_COPY.about.lead[lang]}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark rounded-lg transition-colors"
                >
                  <span>{lang === 'en' ? 'Explore Services' : 'পরিষেবাসমূহ দেখুন'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    lang === 'en'
                      ? 'Hello SARANYA DIGITAL AD AGENCY, I would like to connect with your team.'
                      : 'নমস্কার সারণ্য ডিজিটাল অ্যাড এজেন্সি, আমি আপনাদের সাথে যোগাযোগ করতে চাই।'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#15803D] bg-white border border-brand-border hover:bg-[#F0FDF4] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Chat on WhatsApp' : 'হোয়াটসঅ্যাপে কথা বলুন'}</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-brand-border">
                <MediaFrame
                  src={AGENCY_IMAGES.socialMedia}
                  alt={
                    lang === 'en'
                      ? 'Creative planning desk representing SARANYA DIGITAL AD AGENCY workflow'
                      : 'সারণ্য ডিজিটাল অ্যাড এজেন্সির সৃজনশীল পরিকল্পনা ডেস্ক'
                  }
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-primary tracking-tight mb-10">
            {UI_COPY.about.approachTitle[lang]}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UI_COPY.about.pillars.map((pillar, i) => (
              <div key={pillar.title.en} className="bg-brand-tint border border-brand-border rounded-xl p-6">
                <p className="font-mono text-xs font-medium text-brand-accent mb-2 tabular-nums">
                  0{i + 1}
                </p>
                <h3 className="text-lg font-bold text-brand-primary">{pillar.title[lang]}</h3>
                <p className="mt-2.5 text-sm text-brand-muted leading-relaxed">{pillar.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-brand-tint border-t border-brand-border">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-brand-primary tracking-tight mb-6">
            {lang === 'en' ? 'Businesses We Design For' : 'যেসব ব্যবসার জন্য আমরা কাজ করি'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TARGET_SECTORS[lang].map((sector) => (
              <div
                key={sector}
                className="bg-white border border-brand-border rounded-lg px-5 py-4 text-sm font-semibold text-brand-ink"
              >
                {sector}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
