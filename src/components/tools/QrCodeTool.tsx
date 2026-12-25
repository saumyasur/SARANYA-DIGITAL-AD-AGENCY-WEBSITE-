import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download, QrCode } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function QrCodeTool() {
  const { lang } = useLanguage();
  const [text, setText] = useState('https://wa.me/918918329765');
  const [size, setSize] = useState(320);
  const [error, setError] = useState('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const trimmed = text.trim();
    if (!trimmed) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      setError('');
      return;
    }

    QRCode.toCanvas(
      canvas,
      trimmed,
      {
        width: size,
        margin: 2,
        color: {
          dark: '#123B75',
          light: '#FFFFFF',
        },
      },
      (err) => {
        if (err) {
          setError(
            lang === 'en'
              ? 'Could not generate QR code for this text.'
              : 'এই টেক্সটের জন্য QR কোড তৈরি করা যায়নি।'
          );
        } else {
          setError('');
        }
      }
    );
  }, [text, size, lang]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || !text.trim()) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `saranya-qr-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8">
      <div className="flex items-center gap-2.5 mb-2">
        <QrCode className="w-5 h-5 text-brand-primary" />
        <h2 className="text-xl font-bold text-brand-primary">
          {lang === 'en' ? 'QR Code Generator' : 'QR কোড জেনারেটর'}
        </h2>
      </div>
      <p className="text-sm text-brand-muted mb-6">
        {lang === 'en'
          ? 'Enter any website URL, WhatsApp link, phone number, or text to generate and download a crisp PNG QR code.'
          : 'যেকোনো ওয়েবসাইট URL, হোয়াটসঅ্যাপ লিংক বা টেক্সট দিয়ে PNG ফরম্যাটে QR কোড তৈরি ও ডাউনলোড করুন।'}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 space-y-4">
          <div>
            <label htmlFor="qr-input" className="block text-sm font-medium text-brand-ink mb-1.5">
              {lang === 'en' ? 'URL or Text' : 'URL বা টেক্সট'}
            </label>
            <textarea
              id="qr-input"
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg focus:border-brand-accent focus:outline-none resize-y"
            />
          </div>

          <div>
            <label htmlFor="qr-size" className="block text-sm font-medium text-brand-ink mb-1.5">
              {lang === 'en' ? 'PNG Size' : 'PNG আকার'}: <span className="font-mono tabular-nums">{size}×{size}px</span>
            </label>
            <select
              id="qr-size"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="px-3.5 py-2 text-sm border border-brand-border rounded-lg bg-white focus:border-brand-accent focus:outline-none"
            >
              <option value={256}>256 × 256 px</option>
              <option value={320}>320 × 320 px</option>
              <option value={512}>512 × 512 px</option>
              <option value={1024}>1024 × 1024 px</option>
            </select>
          </div>

          {error && <p className="text-xs text-[#991B1B]">{error}</p>}

          <button
            type="button"
            disabled={!text.trim() || Boolean(error)}
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{lang === 'en' ? 'Download PNG' : 'PNG ডাউনলোড করুন'}</span>
          </button>
        </div>

        <div className="md:col-span-5 flex flex-col items-center justify-center p-5 bg-brand-tint border border-brand-border rounded-xl min-h-[240px]">
          <canvas
            ref={canvasRef}
            className="max-w-[220px] max-h-[220px] w-full h-auto bg-white rounded-lg border border-brand-border"
            aria-label="Generated QR Code"
          />
          {!text.trim() && (
            <p className="mt-2 text-xs text-brand-muted">
              {lang === 'en' ? 'Enter text to preview QR code.' : 'QR কোড দেখতে টেক্সট লিখুন।'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
