import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FolderPlus,
  Image as ImageIcon,
  Inbox,
  Lock,
  LogOut,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CATEGORIES, buildWhatsAppUrl } from '../data/content';
import {
  createAdminPortfolioItem,
  deleteAdminEnquiry,
  deleteAdminPortfolioItem,
  fetchAdminEnquiries,
  fetchPortfolio,
  getAdminStatus,
  loginAdmin,
  resetAdminLogo,
  setupAdminPassword,
  uploadAdminLogo,
} from '../lib/api';
import type { EnquiryItem, PortfolioItem } from '../types';

type StudioTab = 'portfolio' | 'enquiries' | 'logo';

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Could not read file.'));
    };
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.readAsDataURL(file);
  });
}

export function OwnerStudioPage() {
  const { lang } = useLanguage();
  const { brand, setBrand } = useBrand();

  // Keep Bearer session token strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string>('');
  const [statusLoading, setStatusLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [envManaged, setEnvManaged] = useState(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<StudioTab>('portfolio');
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [panelError, setPanelError] = useState('');
  const [panelSuccess, setPanelSuccess] = useState('');

  // Add portfolio item form state
  const [pfTitle, setPfTitle] = useState('');
  const [pfCategory, setPfCategory] = useState('poster-designs');
  const [pfMediaType, setPfMediaType] = useState<'image' | 'video'>('image');
  const [pfMediaUrl, setPfMediaUrl] = useState('');
  const [pfDescription, setPfDescription] = useState('');
  const [pfFileDataUrl, setPfFileDataUrl] = useState('');
  const [pfFileName, setPfFileName] = useState('');
  const [pfBusy, setPfBusy] = useState(false);
  const pfInputRef = useRef<HTMLInputElement | null>(null);

  // Brand logo uploader state
  const [logoBusy, setLogoBusy] = useState(false);
  const logoInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    getAdminStatus()
      .then((s) => {
        setConfigured(s.configured);
        setEnvManaged(s.envManaged);
      })
      .catch(() => {
        setAuthError('Could not connect to Owner Studio service.');
      })
      .finally(() => setStatusLoading(false));
  }, []);

  const loadData = useCallback(async (activeToken: string) => {
    setPanelError('');
    try {
      const [enq, pf] = await Promise.all([
        fetchAdminEnquiries(activeToken),
        fetchPortfolio('all'),
      ]);
      setEnquiries(enq);
      setPortfolioItems(pf);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load data.';
      if (msg.toLowerCase().includes('session') || msg.toLowerCase().includes('authentication')) {
        setToken('');
      }
      setPanelError(msg);
    }
  }, []);

  useEffect(() => {
    if (token) {
      void loadData(token);
    }
  }, [token, loadData]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!configured && !envManaged) {
      if (password.length < 8) {
        setAuthError('Please choose a password with at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
      setAuthBusy(true);
      try {
        const newToken = await setupAdminPassword(password);
        setConfigured(true);
        setPassword('');
        setConfirmPassword('');
        setToken(newToken);
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : 'Setup failed.');
      } finally {
        setAuthBusy(false);
      }
      return;
    }

    setAuthBusy(true);
    try {
      const newToken = await loginAdmin(password);
      setPassword('');
      setToken(newToken);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handlePfFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setPanelError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setPanelError('Please select a PNG, JPG, or WebP image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPanelError('Image file must be 5 MB or smaller.');
      return;
    }
    const dataUrl = await readFileAsDataUrl(file);
    setPfFileDataUrl(dataUrl);
    setPfFileName(file.name);
    setPfMediaUrl('');
  };

  const handleAddPortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    setPanelError('');
    setPanelSuccess('');
    if (!pfTitle.trim()) {
      setPanelError('Please enter a project title.');
      return;
    }
    if (pfMediaType === 'image' && !pfFileDataUrl && !pfMediaUrl.trim()) {
      setPanelError('Please upload an image file or provide an image URL.');
      return;
    }
    if (pfMediaType === 'video' && !pfMediaUrl.trim()) {
      setPanelError('Please provide a YouTube, Vimeo, or direct video URL.');
      return;
    }

    setPfBusy(true);
    try {
      const item = await createAdminPortfolioItem(token, {
        title: pfTitle.trim(),
        category: pfCategory,
        mediaType: pfMediaType,
        mediaUrl: pfMediaUrl.trim() || undefined,
        imageDataUrl: pfMediaType === 'image' && pfFileDataUrl ? pfFileDataUrl : undefined,
        description: pfDescription.trim(),
      });
      setPortfolioItems((prev) => [item, ...prev]);
      setPfTitle('');
      setPfDescription('');
      setPfMediaUrl('');
      setPfFileDataUrl('');
      setPfFileName('');
      if (pfInputRef.current) pfInputRef.current.value = '';
      setPanelSuccess('Portfolio item published successfully.');
    } catch (err) {
      setPanelError(err instanceof Error ? err.message : 'Could not publish portfolio item.');
    } finally {
      setPfBusy(false);
    }
  };

  const handleDeletePortfolio = async (id: string) => {
    setPanelError('');
    setPanelSuccess('');
    try {
      await deleteAdminPortfolioItem(token, id);
      setPortfolioItems((prev) => prev.filter((item) => item.id !== id));
      setPanelSuccess('Portfolio item removed.');
    } catch (err) {
      setPanelError(err instanceof Error ? err.message : 'Could not delete item.');
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    setPanelError('');
    setPanelSuccess('');
    try {
      await deleteAdminEnquiry(token, id);
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      setPanelSuccess('Enquiry removed.');
    } catch (err) {
      setPanelError(err instanceof Error ? err.message : 'Could not remove enquiry.');
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setPanelError('');
    setPanelSuccess('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setPanelError('Please upload a PNG, JPG, or WebP logo file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setPanelError('Logo file must be 2 MB or smaller.');
      return;
    }
    setLogoBusy(true);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const updated = await uploadAdminLogo(token, dataUrl);
      setBrand(updated);
      setPanelSuccess('Original brand logo updated across header, footer, and favicon.');
    } catch (err) {
      setPanelError(err instanceof Error ? err.message : 'Could not update brand logo.');
    } finally {
      setLogoBusy(false);
      if (logoInputRef.current) logoInputRef.current.value = '';
    }
  };

  const handleLogoReset = async () => {
    setPanelError('');
    setPanelSuccess('');
    setLogoBusy(true);
    try {
      const updated = await resetAdminLogo(token);
      setBrand(updated);
      setPanelSuccess('Restored default blue brand mark.');
    } catch (err) {
      setPanelError(err instanceof Error ? err.message : 'Could not reset logo.');
    } finally {
      setLogoBusy(false);
    }
  };

  if (statusLoading) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-brand-tint">
        <p className="text-sm text-brand-muted">Loading Owner Studio...</p>
      </div>
    );
  }

  if (!token) {
    const isSetupMode = !configured && !envManaged;
    return (
      <div className="min-h-[75vh] bg-brand-tint py-16 px-4">
        <div className="max-w-md mx-auto bg-white border border-brand-border rounded-xl p-8">
          <div className="w-11 h-11 rounded-lg bg-brand-light text-brand-primary flex items-center justify-center mb-4">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-bold text-brand-primary">
            {isSetupMode ? 'Set Up Owner Studio' : 'Owner Studio Sign In'}
          </h1>
          <p className="mt-2 text-sm text-brand-muted leading-relaxed">
            {isSetupMode
              ? 'Create your owner password to manage real portfolio items, view submitted customer enquiries, and upload your original logo file.'
              : 'Enter your owner password to manage portfolio uploads, client enquiries, and brand logo.'}
          </p>

          {authError && (
            <div
              role="alert"
              className="mt-4 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="owner-pw" className="block text-sm font-medium text-brand-ink mb-1.5">
                {isSetupMode ? 'New Owner Password' : 'Owner Password'}
              </label>
              <input
                id="owner-pw"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isSetupMode ? 'At least 8 characters' : 'Enter password'}
                className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg focus:border-brand-accent focus:outline-none"
              />
            </div>

            {isSetupMode && (
              <div>
                <label htmlFor="owner-pw2" className="block text-sm font-medium text-brand-ink mb-1.5">
                  Confirm Password
                </label>
                <input
                  id="owner-pw2"
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full px-3.5 py-2.5 text-sm border border-brand-border rounded-lg focus:border-brand-accent focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="w-full py-2.5 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {authBusy ? 'Please wait...' : isSetupMode ? 'Create Owner Password' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-tint min-h-[75vh] pb-16">
      <section className="bg-white border-b border-brand-border py-10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-brand-primary">Owner Studio</h1>
            <p className="mt-1 text-sm text-brand-muted">
              Manage real portfolio projects, submitted client enquiries, and your original brand logo.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setToken('')}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-brand-ink border border-brand-border hover:bg-brand-tint rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('portfolio')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border cursor-pointer ${
              activeTab === 'portfolio'
                ? 'bg-brand-primary text-white border-brand-primary'
                : 'bg-brand-tint text-brand-ink border-brand-border hover:bg-brand-light'
            }`}
          >
            <FolderPlus className="w-4 h-4" />
            <span>Portfolio ({portfolioItems.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('enquiries')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border cursor-pointer ${
              activeTab === 'enquiries'
                ? 'bg-brand-primary text-white border-brand-primary'
                : 'bg-brand-tint text-brand-ink border-brand-border hover:bg-brand-light'
            }`}
          >
            <Inbox className="w-4 h-4" />
            <span>Enquiries ({enquiries.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('logo')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border cursor-pointer ${
              activeTab === 'logo'
                ? 'bg-brand-primary text-white border-brand-primary'
                : 'bg-brand-tint text-brand-ink border-brand-border hover:bg-brand-light'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Brand Logo</span>
          </button>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {panelError && (
          <div className="mb-5 p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm flex items-start gap-2">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{panelError}</span>
          </div>
        )}
        {panelSuccess && (
          <div className="mb-5 p-4 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-sm flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{panelSuccess}</span>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddPortfolio}
              className="lg:col-span-5 bg-white border border-brand-border rounded-xl p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-brand-primary">Add Portfolio Item</h2>

              <div>
                <label className="block text-sm font-medium text-brand-ink mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={pfTitle}
                  onChange={(e) => setPfTitle(e.target.value)}
                  placeholder="e.g. Festive Offer Poster"
                  className="w-full px-3.5 py-2 text-sm border border-brand-border rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-brand-ink mb-1">Category</label>
                  <select
                    value={pfCategory}
                    onChange={(e) => setPfCategory(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-brand-border rounded-lg bg-white"
                  >
                    {PORTFOLIO_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-ink mb-1">Media Type</label>
                  <select
                    value={pfMediaType}
                    onChange={(e) => {
                      setPfMediaType(e.target.value === 'video' ? 'video' : 'image');
                      setPfFileDataUrl('');
                      setPfFileName('');
                    }}
                    className="w-full px-3 py-2 text-sm border border-brand-border rounded-lg bg-white"
                  >
                    <option value="image">Image</option>
                    <option value="video">Video URL</option>
                  </select>
                </div>
              </div>

              {pfMediaType === 'image' && (
                <div>
                  <label className="block text-sm font-medium text-brand-ink mb-1">
                    Upload Image (PNG, JPG, WebP up to 5 MB)
                  </label>
                  <input
                    ref={pfInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handlePfFileSelect}
                    className="w-full text-xs text-brand-muted file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-brand-light file:text-brand-primary file:font-semibold"
                  />
                  {pfFileName && (
                    <p className="mt-1 text-xs text-[#065F46]">Selected: {pfFileName}</p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-brand-ink mb-1">
                  {pfMediaType === 'video'
                    ? 'YouTube, Vimeo, or Direct Video URL *'
                    : 'Or External Image URL (optional)'}
                </label>
                <input
                  type="url"
                  value={pfMediaUrl}
                  onChange={(e) => {
                    setPfMediaUrl(e.target.value);
                    if (e.target.value) {
                      setPfFileDataUrl('');
                      setPfFileName('');
                    }
                  }}
                  placeholder={
                    pfMediaType === 'video'
                      ? 'https://www.youtube.com/watch?v=...'
                      : 'https://example.com/poster.jpg'
                  }
                  className="w-full px-3.5 py-2 text-sm border border-brand-border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-ink mb-1">Description</label>
                <textarea
                  rows={3}
                  value={pfDescription}
                  onChange={(e) => setPfDescription(e.target.value)}
                  placeholder="Optional short note about this creative work."
                  className="w-full px-3.5 py-2 text-sm border border-brand-border rounded-lg"
                />
              </div>

              <button
                type="submit"
                disabled={pfBusy}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark disabled:opacity-60 rounded-lg cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>{pfBusy ? 'Publishing...' : 'Publish to Portfolio'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-brand-border rounded-xl p-6">
              <h2 className="text-lg font-bold text-brand-primary mb-4">Published Items</h2>
              {portfolioItems.length === 0 ? (
                <p className="text-sm text-brand-muted py-8">
                  No portfolio items have been added yet. Use the form to upload your real posters, reels, or campaigns.
                </p>
              ) : (
                <div className="space-y-3">
                  {portfolioItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 p-3.5 border border-brand-border rounded-lg"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-brand-primary truncate">{item.title}</p>
                        <p className="text-xs text-brand-muted">
                          {item.mediaType.toUpperCase()} · {item.category}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeletePortfolio(item.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#991B1B] border border-[#FECACA] hover:bg-[#FEF2F2] rounded-lg cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'enquiries' && (
          <div className="bg-white border border-brand-border rounded-xl p-6">
            <h2 className="text-lg font-bold text-brand-primary mb-4">Submitted Client Enquiries</h2>
            {enquiries.length === 0 ? (
              <p className="text-sm text-brand-muted py-8">No enquiries submitted yet.</p>
            ) : (
              <div className="space-y-4">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-5 border border-brand-border rounded-xl bg-brand-tint/40 space-y-2"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-base font-bold text-brand-primary">
                          {enq.customerName} — {enq.businessName}
                        </p>
                        <p className="text-xs text-brand-muted tabular-nums">
                          {enq.service} · {enq.mobileNumber} · {new Date(enq.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={buildWhatsAppUrl(
                            `Hello ${enq.customerName}, thank you for contacting SARANYA DIGITAL AD AGENCY regarding ${enq.service}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg"
                        >
                          Reply on WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDeleteEnquiry(enq.id)}
                          className="p-1.5 text-[#991B1B] border border-[#FECACA] hover:bg-[#FEF2F2] rounded-lg cursor-pointer"
                          aria-label="Delete enquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-brand-ink leading-relaxed">{enq.message}</p>
                    <p className="text-[11px] font-mono text-brand-muted">Ref: {enq.id}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'logo' && (
          <div className="max-w-xl bg-white border border-brand-border rounded-xl p-6 sm:p-8 space-y-5">
            <h2 className="text-lg font-bold text-brand-primary">Official Brand Logo</h2>
            <p className="text-sm text-brand-muted leading-relaxed">
              Upload your original SARANYA DIGITAL AD AGENCY logo file (PNG, JPG, or WebP, max 2 MB). It will be displayed without distortion in the header, footer, and browser favicon.
            </p>

            <div className="p-6 rounded-xl bg-brand-tint border border-brand-border flex items-center justify-center">
              <img
                src={
                  brand.hasCustomLogo && brand.logoUrl
                    ? brand.logoUrl
                    : '/assets/aistudio/image-gen-_9836c3c5.png'
                }
                alt="Current brand logo"
                className="max-h-24 w-auto object-contain rounded-lg"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <input
                ref={logoInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleLogoUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={logoBusy}
                onClick={() => logoInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark disabled:opacity-60 rounded-lg cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>{logoBusy ? 'Updating...' : 'Upload Original Logo'}</span>
              </button>

              {brand.hasCustomLogo && (
                <button
                  type="button"
                  disabled={logoBusy}
                  onClick={handleLogoReset}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-brand-primary border border-brand-border hover:bg-brand-light rounded-lg cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset to Default Mark</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
