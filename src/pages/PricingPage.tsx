import { Link } from 'react-router-dom';
import { Check, MessageCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY, buildWhatsAppUrl } from '../data/content';

export function PricingPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-white">
      <section className="bg-brand-light/70 border-b border-brand-border py-14 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-brand-accent mb-2">
            {UI_COPY.pricing.badgeText[lang]}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight">
            {UI_COPY.pricing.title[lang]}
          </h1>
          <p className="mt-3 text-base text-brand-muted max-w-2xl leading-relaxed">
            {UI_COPY.pricing.subtitle[lang]}
          </p>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {UI_COPY.pricing.packages.map((pkg, idx) => (
            <div
              key={pkg.id}
              className={`flex flex-col rounded-xl border p-7 ${
                idx === 2
                  ? 'bg-brand-primary text-white border-brand-primary'
                  : 'bg-white text-brand-ink border-brand-border'
              }`}
            >
              <p
                className={`text-xs font-semibold mb-2 ${
                  idx === 2 ? 'text-brand-light/85' : 'text-brand-accent'
                }`}
              >
                {UI_COPY.pricing.badgeText[lang]}
              </p>
              <h2
                className={`text-xl font-bold ${
                  idx === 2 ? 'text-white' : 'text-brand-primary'
                }`}
              >
                {pkg.name[lang]}
              </h2>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  idx === 2 ? 'text-brand-light/85' : 'text-brand-muted'
                }`}
              >
                {pkg.scope[lang]}
              </p>

              <div
                className={`my-6 py-4 border-y ${
                  idx === 2 ? 'border-white/20' : 'border-brand-border'
                }`}
              >
                <p
                  className={`text-xl font-bold ${
                    idx === 2 ? 'text-white' : 'text-brand-primary'
                  }`}
                >
                  {UI_COPY.pricing.priceHeadline[lang]}
                </p>
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {pkg.items[lang].map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        idx === 2 ? 'text-brand-light' : 'text-brand-accent'
                      }`}
                    />
                    <span className={idx === 2 ? 'text-white/95' : 'text-brand-ink'}>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hello SARANYA DIGITAL AD AGENCY, please share custom pricing details for the ${pkg.name.en}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-colors ${
                    idx === 2
                      ? 'bg-white text-brand-primary hover:bg-brand-light'
                      : 'bg-[#15803D] text-white hover:bg-[#166534]'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{UI_COPY.pricing.ctaWhatsApp[lang]}</span>
                </a>
                <Link
                  to="/contact"
                  className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors ${
                    idx === 2
                      ? 'border-white/30 text-white hover:bg-white/10'
                      : 'border-brand-border text-brand-primary hover:bg-brand-tint'
                  }`}
                >
                  <span>{UI_COPY.pricing.ctaForm[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
