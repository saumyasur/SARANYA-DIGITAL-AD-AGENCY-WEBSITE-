import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function WhatsAppLinkTool() {
  const { lang } = useLanguage();
  const [phone, setPhone] = useState('918918329765');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const digits = phone.replace(/\D/g, '');
  const isValid = digits.length >= 10 && digits.length <= 15;
  const generatedLink = isValid
    ? `https://wa.me/${digits}${message.trim() ? `?text=${encodeURIComponent(message.trim())}` : ''}`
    : '';

  const handleCopy = async () => {
    if (!generatedLink) return;
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8">
      <div className="flex items-center gap-2.5 mb-2">
        <MessageCircle className="w-5 h-5 text-[#15803D]" />
        <h2 className="text-xl font-bold text-brand-primary">
          {lang === 'en' ? 'WhatsApp Link Generator' : 'হোয়াটসঅ্যাপ লিংক জেনারেটর'}
        </h2>
      </div>
      <p className="text-sm text-brand-muted mb-6">
        {lang === 'en'
          ? 'Create a direct click-to-chat WhatsApp link with a pre-filled customer message.'
          : 'পূর্ব-লিখিত মেসেজসহ সরাসরি চ্যাট করার জন্য একটি হোয়াটসঅ্যাপ লিংক তৈরি করুন।'}
      </p>

      <div className="space-y-4">
        <div>
          <label htmlFor="wa-phone" className="block text-sm font-medium text-brand-ink mb-1.5">
            {lang === 'en' ? 'Phone Number (with country code, e.g. 918918329765)' : 'ফোন নম্বর (কান্ট্রি কোডসহ, যেমন 918918329765)'}
          </label>
          <input
            id="wa-phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="918918329765"
            className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg focus:border-brand-accent focus:outline-none tabular-nums"
          />
          {!isValid && (
            <p className="mt-1 text-xs text-[#991B1B]">
              {lang === 'en'
                ? 'Enter 10 to 15 digits including country code.'
                : 'কান্ট্রি কোডসহ ১০ থেকে ১৫ সংখ্যার নম্বর দিন।'}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="wa-msg" className="block text-sm font-medium text-brand-ink mb-1.5">
            {lang === 'en' ? 'Pre-filled Message' : 'পূর্ব-লিখিত বার্তা'}
          </label>
          <textarea
            id="wa-msg"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Hello, I would like to know more about your offer.'
                : 'নমস্কার, আমি আপনাদের অফার সম্পর্কে জানতে চাই।'
            }
            className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg focus:border-brand-accent focus:outline-none resize-y"
          />
        </div>

        <div className="p-4 rounded-lg bg-brand-tint border border-brand-border">
          <p className="text-xs font-medium text-brand-muted mb-1.5">
            {lang === 'en' ? 'Generated WhatsApp Link' : 'তৈরি হওয়া লিংক'}
          </p>
          <p className="font-mono text-xs sm:text-sm text-brand-primary break-all min-h-[1.25rem]">
            {generatedLink || (lang === 'en' ? 'Enter a valid phone number above.' : 'সঠিক ফোন নম্বর দিন।')}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={!generatedLink}
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? (lang === 'en' ? 'Copied' : 'কপি হয়েছে') : lang === 'en' ? 'Copy Link' : 'লিংক কপি করুন'}</span>
          </button>
          {generatedLink && (
            <a
              href={generatedLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] hover:bg-[#DCFCE7] rounded-lg transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{lang === 'en' ? 'Test Link' : 'লিংক যাচাই করুন'}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
