import { useState } from 'react';
import { AlertCircle, Check, Copy, Hash, Loader2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { generateHashtags } from '../../lib/api';

export function HashtagTool() {
  const { lang } = useLanguage();
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [count, setCount] = useState(20);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setCopied(false);

    if (topic.trim().length < 2) {
      setError(
        lang === 'en'
          ? 'Please enter a business type or post topic.'
          : 'অনুগ্রহ করে আপনার ব্যবসার ধরন বা পোস্টের বিষয় লিখুন।'
      );
      return;
    }

    setLoading(true);
    try {
      const tags = await generateHashtags({
        topic: topic.trim(),
        platform,
        count,
        language: lang,
      });
      setHashtags(tags);
    } catch (err) {
      setHashtags([]);
      setError(
        err instanceof Error
          ? err.message
          : lang === 'en'
          ? 'Unable to generate hashtags right now.'
          : 'এই মুহূর্তে হ্যাশট্যাগ তৈরি করা যাচ্ছে না।'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyAll = async () => {
    if (hashtags.length === 0) return;
    try {
      await navigator.clipboard.writeText(hashtags.join(' '));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8">
      <div className="flex items-center gap-2.5 mb-2">
        <Hash className="w-5 h-5 text-brand-accent" />
        <h2 className="text-xl font-bold text-brand-primary">
          {lang === 'en' ? 'Hashtag Generator' : 'হ্যাশট্যাগ জেনারেটর'}
        </h2>
      </div>
      <p className="text-sm text-brand-muted mb-6">
        {lang === 'en'
          ? 'Describe your business or post topic to generate 15–30 targeted hashtags securely through our server.'
          : 'আপনার ব্যবসা বা পোস্টের বিষয় লিখে সার্ভারের মাধ্যমে ১৫–৩০টি প্রাসঙ্গিক হ্যাশট্যাগ তৈরি করুন।'}
      </p>

      <form onSubmit={handleGenerate} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6">
            <label htmlFor="ht-topic" className="block text-sm font-medium text-brand-ink mb-1.5">
              {lang === 'en' ? 'Business or Post Topic' : 'ব্যবসা বা পোস্টের বিষয়'}
            </label>
            <input
              id="ht-topic"
              type="text"
              maxLength={200}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'e.g. Bengali restaurant Puja buffet offer in Kolkata'
                  : 'যেমন: কলকাতায় বাংলা রেস্টুরেন্টের পূজা স্পেশাল অফার'
              }
              className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg focus:border-brand-accent focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="ht-platform" className="block text-sm font-medium text-brand-ink mb-1.5">
              {lang === 'en' ? 'Platform' : 'প্ল্যাটফর্ম'}
            </label>
            <select
              id="ht-platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg bg-white focus:border-brand-accent focus:outline-none"
            >
              <option value="Instagram">Instagram</option>
              <option value="Facebook">Facebook</option>
              <option value="YouTube">YouTube</option>
              <option value="LinkedIn">LinkedIn</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="ht-count" className="block text-sm font-medium text-brand-ink mb-1.5">
              {lang === 'en' ? 'Count' : 'সংখ্যা'}: <span className="font-mono tabular-nums">{count}</span>
            </label>
            <input
              id="ht-count"
              type="range"
              min={15}
              max={30}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full mt-2 accent-brand-primary cursor-pointer"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Hash className="w-4 h-4" />}
          <span>
            {loading
              ? lang === 'en'
                ? 'Generating...'
                : 'তৈরি হচ্ছে...'
              : lang === 'en'
              ? 'Generate Hashtags'
              : 'হ্যাশট্যাগ তৈরি করুন'}
          </span>
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="mt-5 p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm flex items-start gap-2.5"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {hashtags.length > 0 && (
        <div className="mt-6 p-5 rounded-xl bg-brand-tint border border-brand-border">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <p className="text-sm font-semibold text-brand-primary tabular-nums">
              {hashtags.length}{' '}
              {lang === 'en' ? `hashtags for ${platform}` : `টি হ্যাশট্যাগ (${platform})`}
            </p>
            <button
              type="button"
              onClick={handleCopyAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-brand-accent hover:bg-brand-primary rounded-md transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>
                {copied
                  ? lang === 'en'
                    ? 'Copied All'
                    : 'সব কপি হয়েছে'
                  : lang === 'en'
                  ? 'Copy All Hashtags'
                  : 'সব হ্যাশট্যাগ কপি করুন'}
              </span>
            </button>
          </div>
          <p className="font-mono text-xs sm:text-sm text-brand-ink leading-relaxed break-words select-all">
            {hashtags.join(' ')}
          </p>
        </div>
      )}
    </div>
  );
}
