import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderOpen, MessageCircle, Play, Upload, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CATEGORIES, buildWhatsAppUrl } from '../data/content';
import { fetchPortfolio, getVideoEmbedUrl, isSafeMediaUrl } from '../lib/api';
import type { PortfolioCategory, PortfolioItem } from '../types';

export function PortfolioPage() {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | PortfolioCategory>('all');
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetchPortfolio(activeCategory)
      .then((data) => {
        if (active) setItems(data);
      })
      .catch(() => {
        if (active) {
          setError(
            lang === 'en'
              ? 'Could not load portfolio items right now.'
              : 'এই মুহূর্তে পোর্টফোলিও লোড করা যায়নি।'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeCategory, lang]);

  const categoryLabel = (id: string) =>
    PORTFOLIO_CATEGORIES.find((c) => c.id === id)?.label[lang] || id;

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="bg-brand-light/70 border-b border-brand-border py-14 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-brand-accent mb-2">
              {lang === 'en' ? 'Verified Agency Work' : 'আমাদের প্রকাশিত কাজ'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight">
              {lang === 'en' ? 'Our Portfolio' : 'আমাদের পোর্টফোলিও'}
            </h1>
            <p className="mt-3 text-base text-brand-muted max-w-2xl leading-relaxed">
              {lang === 'en'
                ? 'Explore real posters, promotional reels, video advertisements, and social media campaigns published directly by our studio.'
                : 'আমাদের স্টুডিও থেকে প্রকাশিত আসল পোস্টার, প্রমোশনাল রিলস, ভিডিও বিজ্ঞাপন এবং সোশ্যাল মিডিয়া ক্যাম্পেইন দেখুন।'}
            </p>
          </div>
          <Link
            to="/owner"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-brand-primary bg-white border border-brand-border hover:bg-brand-tint rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Upload className="w-4 h-4" />
            <span>{lang === 'en' ? 'Add Real Work' : 'নতুন কাজ যোগ করুন'}</span>
          </Link>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2 pb-6 border-b border-brand-border"
          role="tablist"
          aria-label={lang === 'en' ? 'Portfolio categories' : 'পোর্টফোলিও বিভাগ'}
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-brand-primary text-white'
                    : 'bg-brand-tint text-brand-ink hover:bg-brand-light hover:text-brand-primary border border-brand-border'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {loading && (
          <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="border border-brand-border rounded-xl overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-brand-light" />
                <div className="p-5 space-y-2.5">
                  <div className="h-3 w-24 bg-brand-light rounded" />
                  <div className="h-4 w-3/4 bg-brand-light rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mt-8 p-6 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm">
            {error}
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="mt-10 rounded-xl border border-dashed border-brand-border bg-brand-tint/60 p-10 sm:p-14 text-center max-w-2xl mx-auto">
            <div className="w-12 h-12 mx-auto rounded-xl bg-brand-light text-brand-primary flex items-center justify-center mb-4">
              <FolderOpen className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-brand-primary">
              {lang === 'en'
                ? 'No portfolio items uploaded in this category yet'
                : 'এই বিভাগে এখনো কোনো কাজ যোগ করা হয়নি'}
            </h2>
            <p className="mt-3 text-sm text-brand-muted leading-relaxed">
              {lang === 'en'
                ? 'We showcase only genuine agency work here—never placeholder samples or stock mockups. The website owner can upload real images and video links anytime through Owner Studio, or visitors can request samples directly on WhatsApp.'
                : 'এখানে শুধুমাত্র আমাদের আসল কাজই প্রকাশ করা হয়। মালিক প্যানেল থেকে আসল ছবি ও ভিডিও যোগ করা যাবে, অথবা সরাসরি হোয়াটসঅ্যাপে আমাদের সাম্প্রতিক কাজের নমুনা চাইতে পারেন।'}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  lang === 'en'
                    ? 'Hello SARANYA DIGITAL AD AGENCY, please share samples of your recent posters and video ads.'
                    : 'নমস্কার সারণ্য ডিজিটাল অ্যাড এজেন্সি, আপনাদের সাম্প্রতিক পোস্টার ও ভিডিও বিজ্ঞাপনের নমুনা পাঠাবেন।'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{lang === 'en' ? 'Request Samples on WhatsApp' : 'হোয়াটসঅ্যাপে নমুনা চান'}</span>
              </a>
              <Link
                to="/owner"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-brand-primary bg-white border border-brand-border hover:bg-brand-light rounded-lg transition-colors whitespace-nowrap"
              >
                <Upload className="w-4 h-4" />
                <span>{lang === 'en' ? 'Open Owner Studio' : 'মালিক প্যানেল খুলুন'}</span>
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && items.length > 0 && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => {
              const safeUrl = isSafeMediaUrl(item.mediaUrl) ? item.mediaUrl : '';
              const embedUrl = item.mediaType === 'video' && safeUrl ? getVideoEmbedUrl(safeUrl) : null;
              return (
                <article
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="group cursor-pointer bg-white border border-brand-border rounded-xl overflow-hidden hover:border-brand-accent transition-colors"
                >
                  <div className="relative aspect-[4/3] bg-brand-light overflow-hidden">
                    {item.mediaType === 'image' && safeUrl ? (
                      <img
                        src={safeUrl}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                      />
                    ) : embedUrl ? (
                      <div className="w-full h-full bg-brand-primary text-white flex flex-col items-center justify-center p-4 text-center">
                        <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center mb-3">
                          <Play className="w-6 h-6" />
                        </div>
                        <p className="text-xs font-medium text-brand-light">
                          {lang === 'en' ? 'Click to watch video' : 'ভিডিও দেখতে ক্লিক করুন'}
                        </p>
                      </div>
                    ) : (
                      <div className="w-full h-full bg-brand-primary text-white flex flex-col items-center justify-center p-4 text-center">
                        <Play className="w-8 h-8 mb-2" />
                        <span className="text-xs">{item.title}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-brand-accent mb-1">
                      {categoryLabel(item.category)}
                    </p>
                    <h2 className="text-base font-bold text-brand-primary">{item.title}</h2>
                    {item.description && (
                      <p className="mt-1.5 text-sm text-brand-muted line-clamp-2">{item.description}</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-brand-ink/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-brand-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-brand-border">
              <div>
                <p className="text-xs font-medium text-brand-accent">
                  {categoryLabel(selectedItem.category)}
                </p>
                <h3 className="text-lg font-bold text-brand-primary">{selectedItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close preview"
                className="w-9 h-9 rounded-lg border border-brand-border flex items-center justify-center text-brand-ink hover:bg-brand-tint cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5">
              {selectedItem.mediaType === 'image' && isSafeMediaUrl(selectedItem.mediaUrl) ? (
                <img
                  src={selectedItem.mediaUrl}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[60vh] object-contain rounded-lg bg-brand-tint"
                />
              ) : (() => {
                const embed = getVideoEmbedUrl(selectedItem.mediaUrl);
                if (embed) {
                  return (
                    <div className="aspect-video w-full rounded-lg overflow-hidden bg-black">
                      <iframe
                        src={embed}
                        title={selectedItem.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  );
                }
                if (isSafeMediaUrl(selectedItem.mediaUrl)) {
                  return (
                    <video
                      src={selectedItem.mediaUrl}
                      controls
                      className="w-full max-h-[60vh] rounded-lg bg-black"
                    />
                  );
                }
                return null;
              })()}
              {selectedItem.description && (
                <p className="mt-4 text-sm text-brand-muted leading-relaxed">
                  {selectedItem.description}
                </p>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello SARANYA DIGITAL AD AGENCY, I liked "${selectedItem.title}" from your portfolio and would like a similar project for my business.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Enquire About Similar Work' : 'একই ধরনের কাজের জন্য জানুন'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
