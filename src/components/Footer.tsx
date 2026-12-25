import { Link } from 'react-router-dom';
import { Phone, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
  PHONE_INTL,
  UI_COPY,
  buildWhatsAppUrl,
} from '../data/content';

export function Footer() {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-primary text-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Link to="/" className="inline-block mb-4">
              <BrandLogo variant="footer" />
            </Link>
            <p className="text-sm text-brand-light/85 leading-relaxed max-w-md">
              {UI_COPY.footer.tagline[lang]}
            </p>
            <p className="mt-4 text-xs text-brand-light/70">
              {lang === 'en'
                ? 'Serving Kolkata · Howrah · Hooghly'
                : 'কলকাতা · হাওড়া · হুগলি'}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {UI_COPY.footer.quickLinks[lang]}
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-light/85">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  {UI_COPY.nav.home[lang]}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  {UI_COPY.nav.about[lang]}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  {UI_COPY.nav.services[lang]}
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  {UI_COPY.nav.portfolio[lang]}
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors">
                  {UI_COPY.nav.pricing[lang]}
                </Link>
              </li>
              <li>
                <Link to="/tools" className="hover:text-white transition-colors">
                  {UI_COPY.nav.tools[lang]}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white mb-4">
              {UI_COPY.footer.connect[lang]}
            </h3>
            <div className="space-y-3">
              <a
                href={PHONE_HREF}
                className="flex items-center gap-2.5 text-sm text-brand-light/90 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{PHONE_INTL}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  lang === 'en'
                    ? 'Hello SARANYA DIGITAL AD AGENCY, I would like to discuss digital advertising for my business.'
                    : 'নমস্কার সারণ্য ডিজিটাল অ্যাড এজেন্সি, আমি আমার ব্যবসার ডিজিটাল বিজ্ঞাপন সম্পর্কে কথা বলতে চাই।'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-brand-light/90 hover:text-white transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp: {PHONE_DISPLAY}</span>
              </a>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold bg-white text-brand-primary hover:bg-brand-light rounded-lg transition-colors"
                >
                  {UI_COPY.nav.contact[lang]}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-brand-light/75">
          <p>
            © {year} {BRAND_NAME}. {UI_COPY.footer.rights[lang]}
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              {UI_COPY.nav.privacy[lang]}
            </Link>
            <Link to="/owner" className="hover:text-white transition-colors">
              {UI_COPY.nav.owner[lang]}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
