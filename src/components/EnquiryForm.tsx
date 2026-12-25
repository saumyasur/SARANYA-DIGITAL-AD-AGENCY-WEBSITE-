import { useState } from 'react';
import { CheckCircle2, AlertCircle, MessageCircle, Phone, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PHONE_DISPLAY, PHONE_HREF, UI_COPY, buildWhatsAppUrl } from '../data/content';
import { submitEnquiry } from '../lib/api';

interface EnquiryFormProps {
  defaultService?: string;
}

export function EnquiryForm({ defaultService = 'Poster Design' }: EnquiryFormProps) {
  const { lang } = useLanguage();
  const [customerName, setCustomerName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<{ id: string; receivedAt: string } | null>(null);

  const validate = (): string | null => {
    if (customerName.trim().length < 2) {
      return lang === 'en' ? 'Please enter your name.' : 'অনুগ্রহ করে আপনার নাম লিখুন।';
    }
    if (businessName.trim().length < 2) {
      return lang === 'en' ? 'Please enter your business name.' : 'অনুগ্রহ করে আপনার ব্যবসার নাম লিখুন।';
    }
    const digits = mobileNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      return lang === 'en'
        ? 'Please enter a valid 10-digit mobile number.'
        : 'অনুগ্রহ করে একটি সঠিক ১০ সংখ্যার মোবাইল নম্বর দিন।';
    }
    if (message.trim().length < 5) {
      return lang === 'en'
        ? 'Please enter a short message about your requirement.'
        : 'অনুগ্রহ করে আপনার প্রয়োজন সম্পর্কে সংক্ষিপ্ত বিবরণ লিখুন।';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setConfirmation(null);

    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitEnquiry({
        customerName: customerName.trim(),
        businessName: businessName.trim(),
        mobileNumber: mobileNumber.trim(),
        service,
        message: message.trim(),
        language: lang,
      });
      setConfirmation({ id: result.id, receivedAt: result.receivedAt });
      setCustomerName('');
      setBusinessName('');
      setMobileNumber('');
      setMessage('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'en'
          ? 'Submission could not be confirmed. Please WhatsApp or call us directly.'
          : 'অনুসন্ধান নিশ্চিত করা যায়নি। অনুগ্রহ করে সরাসরি হোয়াটসঅ্যাপ বা কল করুন।'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const draftWhatsAppUrl = buildWhatsAppUrl(
    [
      'Hello SARANYA DIGITAL AD AGENCY,',
      customerName ? `Name: ${customerName.trim()}` : '',
      businessName ? `Business: ${businessName.trim()}` : '',
      mobileNumber ? `Phone: ${mobileNumber.trim()}` : '',
      `Service: ${service}`,
      message ? `Requirement: ${message.trim()}` : 'I would like to enquire about your services.',
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8">
      <h3 className="text-xl font-bold text-brand-primary">{UI_COPY.form.heading[lang]}</h3>
      <p className="mt-1.5 text-sm text-brand-muted">{UI_COPY.form.subheading[lang]}</p>

      {confirmation && (
        <div
          role="status"
          className="mt-5 p-4 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="text-sm leading-relaxed">
            <p className="font-semibold">
              {lang === 'en'
                ? 'Enquiry received and confirmed.'
                : 'আপনার অনুসন্ধান সফলভাবে নথিভুক্ত হয়েছে।'}
            </p>
            <p className="mt-1 tabular-nums">
              {lang === 'en' ? 'Reference ID:' : 'রেফারেন্স নম্বর:'}{' '}
              <span className="font-mono font-medium">{confirmation.id}</span>
            </p>
            <p className="mt-1">
              {lang === 'en'
                ? 'For an immediate response, you can also send us a message on WhatsApp.'
                : 'তাৎক্ষণিক উত্তরের জন্য আপনি হোয়াটসঅ্যাপেও মেসেজ করতে পারেন।'}
            </p>
          </div>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="mt-5 p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] flex items-start gap-3 text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enq-name" className="block text-sm font-medium text-brand-ink mb-1.5">
              {UI_COPY.form.customerName[lang]} *
            </label>
            <input
              id="enq-name"
              type="text"
              required
              maxLength={100}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={lang === 'en' ? 'Your full name' : 'আপনার পুরো নাম'}
              className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg bg-white text-brand-ink placeholder:text-brand-muted/60 focus:border-brand-accent focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="enq-business" className="block text-sm font-medium text-brand-ink mb-1.5">
              {UI_COPY.form.businessName[lang]} *
            </label>
            <input
              id="enq-business"
              type="text"
              required
              maxLength={120}
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder={lang === 'en' ? 'Shop, institute, or brand name' : 'দোকান, প্রতিষ্ঠান বা ব্র্যান্ডের নাম'}
              className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg bg-white text-brand-ink placeholder:text-brand-muted/60 focus:border-brand-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enq-mobile" className="block text-sm font-medium text-brand-ink mb-1.5">
              {UI_COPY.form.mobileNumber[lang]} *
            </label>
            <input
              id="enq-mobile"
              type="tel"
              required
              maxLength={16}
              inputMode="tel"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder={lang === 'en' ? '10-digit mobile number' : '১০ সংখ্যার মোবাইল নম্বর'}
              className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg bg-white text-brand-ink placeholder:text-brand-muted/60 focus:border-brand-accent focus:outline-none tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="enq-service" className="block text-sm font-medium text-brand-ink mb-1.5">
              {UI_COPY.form.service[lang]} *
            </label>
            <select
              id="enq-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg bg-white text-brand-ink focus:border-brand-accent focus:outline-none"
            >
              {UI_COPY.form.serviceOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="enq-message" className="block text-sm font-medium text-brand-ink mb-1.5">
            {UI_COPY.form.message[lang]} *
          </label>
          <textarea
            id="enq-message"
            rows={4}
            required
            maxLength={1500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Tell us what posters, reels, or social media support you need...'
                : 'আপনার পোস্টার, রিলস বা সোশ্যাল মিডিয়া সংক্রান্ত প্রয়োজনীয়তা লিখুন...'
            }
            className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg bg-white text-brand-ink placeholder:text-brand-muted/60 focus:border-brand-accent focus:outline-none resize-y"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>{submitting ? UI_COPY.form.submitting[lang] : UI_COPY.form.submit[lang]}</span>
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-brand-border flex flex-wrap items-center gap-3">
        <span className="text-xs text-brand-muted mr-1">{UI_COPY.form.orDirect[lang]}</span>
        <a
          href={draftWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>{lang === 'en' ? 'Send via WhatsApp' : 'হোয়াটসঅ্যাপে পাঠান'}</span>
        </a>
        <a
          href={PHONE_HREF}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-brand-primary border border-brand-border hover:bg-brand-light rounded-lg transition-colors whitespace-nowrap tabular-nums"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>{PHONE_DISPLAY}</span>
        </a>
      </div>
    </div>
  );
}
