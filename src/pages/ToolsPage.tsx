import { useState } from 'react';
import { Hash, Image as ImageIcon, MessageCircle, QrCode } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppLinkTool } from '../components/tools/WhatsAppLinkTool';
import { QrCodeTool } from '../components/tools/QrCodeTool';
import { HashtagTool } from '../components/tools/HashtagTool';
import { ThumbnailResizerTool } from '../components/tools/ThumbnailResizerTool';

type ToolTab = 'whatsapp' | 'qr' | 'hashtag' | 'resizer';

export function ToolsPage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<ToolTab>('whatsapp');

  const tabs: { id: ToolTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'whatsapp',
      label: lang === 'en' ? 'WhatsApp Link' : 'হোয়াটসঅ্যাপ লিংক',
      icon: <MessageCircle className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'qr',
      label: lang === 'en' ? 'QR Code' : 'QR কোড',
      icon: <QrCode className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'hashtag',
      label: lang === 'en' ? 'Hashtags' : 'হ্যাশট্যাগ',
      icon: <Hash className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'resizer',
      label: lang === 'en' ? 'Thumbnail Resizer' : 'ইমেজ রিসাইজার',
      icon: <ImageIcon className="w-4 h-4 shrink-0" />,
    },
  ];

  return (
    <div className="bg-brand-tint min-h-[75vh]">
      <section className="bg-white border-b border-brand-border py-14 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-brand-accent mb-2">
            {lang === 'en' ? 'Free Marketing Utilities' : 'বিনামূল্যের মার্কেটিং টুল'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight">
            {lang === 'en' ? 'Free Marketing Tools' : 'ফ্রি মার্কেটিং টুলস'}
          </h1>
          <p className="mt-3 text-base text-brand-muted max-w-2xl leading-relaxed">
            {lang === 'en'
              ? 'Practical everyday tools built for small businesses, creators, and shop owners. No sign-up required.'
              : 'ব্যবসায়ী, কন্টেন্ট ক্রিয়েটর ও দোকানের মালিকদের জন্য প্রয়োজনীয় চারটি ফ্রি টুল। কোনো লগইনের প্রয়োজন নেই।'}
          </p>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label={lang === 'en' ? 'Marketing tools' : 'মার্কেটিং টুল'}
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-brand-primary text-white border-brand-primary'
                      : 'bg-brand-tint text-brand-ink border-brand-border hover:bg-brand-light hover:text-brand-primary'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        {activeTab === 'whatsapp' && <WhatsAppLinkTool />}
        {activeTab === 'qr' && <QrCodeTool />}
        {activeTab === 'hashtag' && <HashtagTool />}
        {activeTab === 'resizer' && <ThumbnailResizerTool />}
      </section>
    </div>
  );
}
