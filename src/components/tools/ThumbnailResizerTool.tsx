import { useEffect, useRef, useState } from 'react';
import { Download, Image as ImageIcon, Upload } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface Preset {
  id: string;
  label: string;
  width: number;
  height: number;
}

const PRESETS: Preset[] = [
  { id: 'yt', label: 'YouTube Thumbnail', width: 1280, height: 720 },
  { id: 'ig-post', label: 'Instagram Post', width: 1080, height: 1350 },
  { id: 'ig-reel', label: 'Instagram Reel', width: 1080, height: 1920 },
];

export function ThumbnailResizerTool() {
  const { lang } = useLanguage();
  const [preset, setPreset] = useState<Preset>(PRESETS[0]);
  const [fitMode, setFitMode] = useState<'cover' | 'contain'>('cover');
  const [bgColor, setBgColor] = useState('#123B75');
  const [imageEl, setImageEl] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError(lang === 'en' ? 'Please choose a valid image file.' : 'অনুগ্রহ করে একটি সঠিক ছবির ফাইল নির্বাচন করুন।');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        setImageEl(img);
        setFileName(file.name.replace(/\.[^.]+$/, ''));
      };
      img.onerror = () => {
        setError(lang === 'en' ? 'Could not read that image.' : 'ছবিটি লোড করা যায়নি।');
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const drawToCanvas = (canvas: HTMLCanvasElement, img: HTMLImageElement) => {
    canvas.width = preset.width;
    canvas.height = preset.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, preset.width, preset.height);

    const srcRatio = img.width / img.height;
    const dstRatio = preset.width / preset.height;

    let drawW = preset.width;
    let drawH = preset.height;
    let offsetX = 0;
    let offsetY = 0;

    if (fitMode === 'cover') {
      if (srcRatio > dstRatio) {
        drawH = preset.height;
        drawW = preset.height * srcRatio;
        offsetX = (preset.width - drawW) / 2;
      } else {
        drawW = preset.width;
        drawH = preset.width / srcRatio;
        offsetY = (preset.height - drawH) / 2;
      }
    } else {
      if (srcRatio > dstRatio) {
        drawW = preset.width;
        drawH = preset.width / srcRatio;
        offsetY = (preset.height - drawH) / 2;
      } else {
        drawH = preset.height;
        drawW = preset.height * srcRatio;
        offsetX = (preset.width - drawW) / 2;
      }
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  useEffect(() => {
    if (!imageEl || !previewCanvasRef.current) return;
    drawToCanvas(previewCanvasRef.current, imageEl);
  });

  const handleDownload = (format: 'png' | 'jpeg') => {
    if (!imageEl) return;
    const exportCanvas = document.createElement('canvas');
    drawToCanvas(exportCanvas, imageEl);
    const mime = format === 'jpeg' ? 'image/jpeg' : 'image/png';
    const dataUrl = exportCanvas.toDataURL(mime, 0.94);
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${fileName || 'resized'}-${preset.width}x${preset.height}.${format === 'jpeg' ? 'jpg' : 'png'}`;
    link.click();
  };

  return (
    <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8">
      <div className="flex items-center gap-2.5 mb-2">
        <ImageIcon className="w-5 h-5 text-brand-primary" />
        <h2 className="text-xl font-bold text-brand-primary">
          {lang === 'en' ? 'Thumbnail & Social Image Resizer' : 'থাম্বনেইল ও ইমেজ রিসাইজার'}
        </h2>
      </div>
      <p className="text-sm text-brand-muted mb-6">
        {lang === 'en'
          ? 'Resize images for YouTube, Instagram Posts, and Instagram Reels directly inside your browser. Your images never leave your device.'
          : 'আপনার ব্রাউজারেই সরাসরি ইউটিউব থাম্বনেইল, ইনস্টাগ্রাম পোস্ট এবং রিলসের জন্য ছবি রিসাইজ করুন। ছবি কোথাও আপলোড হয় না।'}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-brand-primary bg-brand-light hover:bg-brand-border/60 border border-dashed border-brand-accent rounded-lg transition-colors cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>{lang === 'en' ? 'Choose Image from Device' : 'ডিভাইস থেকে ছবি নির্বাচন করুন'}</span>
            </button>
            {error && <p className="mt-1.5 text-xs text-[#991B1B]">{error}</p>}
          </div>

          <div>
            <p className="text-sm font-medium text-brand-ink mb-2">
              {lang === 'en' ? 'Output Size Preset' : 'আউটপুট সাইজ'}
            </p>
            <div className="space-y-2">
              {PRESETS.map((item) => {
                const active = preset.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreset(item)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-sm rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-primary text-white border-brand-primary'
                        : 'bg-white text-brand-ink border-brand-border hover:bg-brand-tint'
                    }`}
                  >
                    <span className="font-semibold">{item.label}</span>
                    <span className="font-mono text-xs tabular-nums opacity-90">
                      {item.width}×{item.height}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="fit-mode" className="block text-xs font-medium text-brand-ink mb-1">
                {lang === 'en' ? 'Fit Mode' : 'ফিট মোড'}
              </label>
              <select
                id="fit-mode"
                value={fitMode}
                onChange={(e) => setFitMode(e.target.value === 'contain' ? 'contain' : 'cover')}
                className="w-full px-3 py-2 text-sm border border-brand-border rounded-lg bg-white"
              >
                <option value="cover">{lang === 'en' ? 'Fill (Crop)' : 'ফিল (ক্রপ)'}</option>
                <option value="contain">{lang === 'en' ? 'Fit (Pad)' : 'ফিট (সম্পূর্ণ)'}</option>
              </select>
            </div>
            <div>
              <label htmlFor="pad-color" className="block text-xs font-medium text-brand-ink mb-1">
                {lang === 'en' ? 'Background' : 'ব্যাকগ্রাউন্ড'}
              </label>
              <input
                id="pad-color"
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-full h-[38px] p-1 border border-brand-border rounded-lg bg-white cursor-pointer"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={!imageEl}
              onClick={() => handleDownload('png')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{lang === 'en' ? 'Download PNG' : 'PNG ডাউনলোড'}</span>
            </button>
            <button
              type="button"
              disabled={!imageEl}
              onClick={() => handleDownload('jpeg')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-brand-primary bg-white border border-brand-border hover:bg-brand-light disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{lang === 'en' ? 'Download JPG' : 'JPG ডাউনলোড'}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 p-5 rounded-xl bg-brand-tint border border-brand-border flex flex-col items-center justify-center min-h-[280px]">
          {imageEl ? (
            <>
              <canvas
                ref={previewCanvasRef}
                className="max-w-full max-h-[420px] w-auto h-auto rounded-lg border border-brand-border shadow-sm"
                aria-label="Resized image preview"
              />
              <p className="mt-3 text-xs font-mono text-brand-muted tabular-nums">
                {preset.label} · {preset.width} × {preset.height} px
              </p>
            </>
          ) : (
            <div className="text-center text-brand-muted py-12">
              <ImageIcon className="w-10 h-10 mx-auto mb-3 opacity-50" />
              <p className="text-sm font-medium">
                {lang === 'en'
                  ? 'Upload an image to preview the resized output.'
                  : 'রিসাইজড প্রিভিউ দেখতে একটি ছবি আপলোড করুন।'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
