import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/content';

export function Header() {
  const { lang, setLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { to: '/', label: UI_COPY.nav.home[lang], end: true },
    { to: '/about', label: UI_COPY.nav.about[lang] },
    { to: '/services', label: UI_COPY.nav.services[lang] },
    { to: '/portfolio', label: UI_COPY.nav.portfolio[lang] },
    { to: '/pricing', label: UI_COPY.nav.pricing[lang] },
    { to: '/tools', label: UI_COPY.nav.tools[lang] },
  ];

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 ${
      isActive
        ? 'text-brand-primary border-brand-accent'
        : 'text-brand-ink/80 border-transparent hover:text-brand-primary hover:border-brand-accent/40'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-brand-border">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand lockup */}
        <Link to="/" className="shrink-0 focus-visible:outline-offset-4" aria-label="SARANYA DIGITAL AD AGENCY Home">
          <BrandLogo variant="header" />
        </Link>

        {/* Zone 2: Clean single-line navigation */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language switch + primary Contact CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <div
            className="inline-flex items-center rounded-md border border-brand-border bg-brand-tint p-0.5"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-brand-primary text-white'
                  : 'text-brand-muted hover:text-brand-primary'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('bn')}
              aria-pressed={lang === 'bn'}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bn'
                  ? 'bg-brand-primary text-white'
                  : 'text-brand-muted hover:text-brand-primary'
              }`}
            >
              বাংলা
            </button>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {UI_COPY.nav.contact[lang]}
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
            className="md:hidden px-2.5 py-1.5 text-xs font-semibold rounded-md border border-brand-border bg-brand-tint text-brand-primary whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Switch language"
          >
            {lang === 'en' ? 'বাংলা' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-brand-border text-brand-primary hover:bg-brand-light transition-colors cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-brand-border bg-white shadow-lg">
          <nav className="max-w-[1240px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-light text-brand-primary'
                      : 'text-brand-ink hover:bg-brand-tint hover:text-brand-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/privacy-policy"
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-light text-brand-primary'
                    : 'text-brand-muted hover:bg-brand-tint hover:text-brand-primary'
                }`
              }
            >
              {UI_COPY.nav.privacy[lang]}
            </NavLink>
            <div className="pt-3 mt-2 border-t border-brand-border flex items-center gap-3">
              <Link
                to="/contact"
                className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark rounded-lg transition-colors"
              >
                {UI_COPY.nav.contact[lang]}
              </Link>
              <Link
                to="/owner"
                className="inline-flex items-center justify-center px-3 py-2.5 text-sm font-medium text-brand-primary border border-brand-border rounded-lg hover:bg-brand-tint transition-colors whitespace-nowrap"
              >
                {UI_COPY.nav.owner[lang]}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
