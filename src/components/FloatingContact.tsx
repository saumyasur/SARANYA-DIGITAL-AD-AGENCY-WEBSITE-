import { Phone, MessageCircle } from 'lucide-react';
import { PHONE_HREF, buildWhatsAppUrl } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export function FloatingContact() {
  const { lang } = useLanguage();

  const waUrl = buildWhatsAppUrl(
    lang === 'en'
      ? 'Hello SARANYA DIGITAL AD AGENCY, I would like to enquire about your services.'
      : 'নমস্কার সারণ্য ডিজিটাল অ্যাড এজেন্সি, আমি আপনাদের পরিষেবা সম্পর্কে জানতে চাই।'
  );

  return (
    <div
      className="fixed bottom-4 right-4 z-30 flex flex-col gap-2.5"
      aria-label={lang === 'en' ? 'Quick contact buttons' : 'দ্রুত যোগাযোগের বোতাম'}
    >
      <a
        href={PHONE_HREF}
        aria-label={lang === 'en' ? 'Call 8918329765' : 'কল করুন 8918329765'}
        title={lang === 'en' ? 'Call +91 8918329765' : 'কল করুন +91 8918329765'}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-brand-primary text-white shadow-lg flex items-center justify-center hover:bg-brand-primary-dark hover:scale-105 transition-transform"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'en' ? 'Chat on WhatsApp 8918329765' : 'হোয়াটসঅ্যাপে কথা বলুন 8918329765'}
        title={lang === 'en' ? 'Chat on WhatsApp' : 'হোয়াটসঅ্যাপে কথা বলুন'}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#15803D] text-white shadow-lg flex items-center justify-center hover:bg-[#166534] hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}
