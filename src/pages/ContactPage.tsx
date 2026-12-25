import { Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
  PHONE_INTL,
  UI_COPY,
  buildWhatsAppUrl,
} from '../data/content';
import { EnquiryForm } from '../components/EnquiryForm';

export function ContactPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-brand-tint min-h-[75vh]">
      <section className="bg-white border-b border-brand-border py-14 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-brand-accent mb-2">
            {UI_COPY.hero.kicker[lang]}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight">
            {UI_COPY.contact.title[lang]}
          </h1>
          <p className="mt-3 text-base text-brand-muted max-w-2xl leading-relaxed">
            {UI_COPY.contact.subtitle[lang]}
          </p>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-7">
              <h2 className="text-lg font-bold text-brand-primary">{BRAND_NAME}</h2>
              <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                {UI_COPY.contact.serviceAreas[lang]}
              </p>

              <div className="mt-6 space-y-4 pt-5 border-t border-brand-border">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-brand-muted">{lang === 'en' ? 'Phone' : 'ফোন'}</p>
                    <p className="text-base font-bold text-brand-primary tabular-nums">{PHONE_DISPLAY}</p>
                  </div>
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Call' : 'কল'}</span>
                  </a>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-brand-border">
                  <div>
                    <p className="text-xs text-brand-muted">WhatsApp</p>
                    <p className="text-base font-bold text-[#15803D] tabular-nums">{PHONE_DISPLAY}</p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      lang === 'en'
                        ? 'Hello SARANYA DIGITAL AD AGENCY, I would like to enquire about your digital advertising services.'
                        : 'নমস্কার সারণ্য ডিজিটাল অ্যাড এজেন্সি, আমি আপনাদের ডিজিটাল বিজ্ঞাপন পরিষেবা সম্পর্কে জানতে চাই।'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Chat' : 'চ্যাট'}</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-brand-border flex flex-col gap-2.5">
                <a
                  href={PHONE_HREF}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-brand-primary bg-brand-light hover:bg-brand-border/60 rounded-lg transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>{lang === 'en' ? `Call ${PHONE_INTL}` : `কল করুন ${PHONE_INTL}`}</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] hover:bg-[#DCFCE7] rounded-lg transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{UI_COPY.contact.whatsappNow[lang]}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
