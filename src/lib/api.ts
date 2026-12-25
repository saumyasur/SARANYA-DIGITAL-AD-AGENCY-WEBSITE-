import type { BrandConfig, EnquiryItem, PortfolioItem } from '../types';

export function isSafeMediaUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith('/api/uploads/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getVideoEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      if (/^[a-zA-Z0-9_-]{6,15}$/.test(id)) return `https://www.youtube.com/embed/${id}`;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname === '/watch') {
        const id = parsed.searchParams.get('v') || '';
        if (/^[a-zA-Z0-9_-]{6,15}$/.test(id)) return `https://www.youtube.com/embed/${id}`;
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.slice('/shorts/'.length).split('/')[0];
        if (/^[a-zA-Z0-9_-]{6,15}$/.test(id)) return `https://www.youtube.com/embed/${id}`;
      }
      if (parsed.pathname.startsWith('/embed/')) {
        const id = parsed.pathname.slice('/embed/'.length).split('/')[0];
        if (/^[a-zA-Z0-9_-]{6,15}$/.test(id)) return `https://www.youtube.com/embed/${id}`;
      }
    }
    if (host === 'vimeo.com') {
      const id = parsed.pathname.slice(1).split('/')[0];
      if (/^\d{5,15}$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
    return null;
  } catch {
    return null;
  }
}

export async function fetchBrandConfig(): Promise<BrandConfig> {
  const res = await fetch('/api/brand-config');
  if (!res.ok) return { hasCustomLogo: false, logoUrl: null, updatedAt: '' };
  return res.json() as Promise<BrandConfig>;
}

export async function fetchPortfolio(category = 'all'): Promise<PortfolioItem[]> {
  const qs = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
  const res = await fetch(`/api/portfolio${qs}`);
  if (!res.ok) throw new Error('Could not load portfolio items.');
  const data = (await res.json()) as { items?: PortfolioItem[] };
  return Array.isArray(data.items) ? data.items : [];
}

export async function submitEnquiry(payload: {
  customerName: string;
  businessName: string;
  mobileNumber: string;
  service: string;
  message: string;
  language: 'en' | 'bn';
}): Promise<{ ok: true; id: string; receivedAt: string }> {
  const res = await fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    id?: string;
    receivedAt?: string;
    error?: string;
  };
  if (!res.ok || !data.ok || !data.id) {
    throw new Error(data.error || 'Could not confirm enquiry submission.');
  }
  return { ok: true, id: data.id, receivedAt: data.receivedAt || new Date().toISOString() };
}

export async function generateHashtags(payload: {
  topic: string;
  platform: string;
  count: number;
  language: 'en' | 'bn';
}): Promise<string[]> {
  const res = await fetch('/api/hashtags', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as { hashtags?: string[]; error?: string };
  if (!res.ok || !Array.isArray(data.hashtags)) {
    throw new Error(data.error || 'Unable to generate hashtags right now.');
  }
  return data.hashtags;
}

export async function getAdminStatus(): Promise<{ configured: boolean; envManaged: boolean }> {
  const res = await fetch('/api/admin/status');
  if (!res.ok) throw new Error('Could not verify Owner Studio status.');
  return res.json() as Promise<{ configured: boolean; envManaged: boolean }>;
}

export async function setupAdminPassword(password: string): Promise<string> {
  const res = await fetch('/api/admin/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  const data = (await res.json().catch(() => ({}))) as { token?: string; error?: string };
  if (!res.ok || !data.token) throw new Error(data.error || 'Could not complete setup.');
  return data.token;
}

export async function loginAdmin(password: string): Promise<string> {
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  const data = (await res.json().catch(() => ({}))) as { token?: string; error?: string };
  if (!res.ok || !data.token) throw new Error(data.error || 'Sign-in failed.');
  return data.token;
}

export async function fetchAdminEnquiries(token: string): Promise<EnquiryItem[]> {
  const res = await fetch('/api/admin/enquiries', {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = (await res.json().catch(() => ({}))) as { enquiries?: EnquiryItem[]; error?: string };
  if (!res.ok) throw new Error(data.error || 'Failed to load enquiries.');
  return Array.isArray(data.enquiries) ? data.enquiries : [];
}

export async function deleteAdminEnquiry(token: string, id: string): Promise<void> {
  const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || 'Could not delete enquiry.');
  }
}

export async function createAdminPortfolioItem(
  token: string,
  payload: {
    title: string;
    category: string;
    mediaType: 'image' | 'video';
    mediaUrl?: string;
    imageDataUrl?: string;
    description: string;
  }
): Promise<PortfolioItem> {
  const res = await fetch('/api/admin/portfolio', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as { item?: PortfolioItem; error?: string };
  if (!res.ok || !data.item) throw new Error(data.error || 'Could not add portfolio item.');
  return data.item;
}

export async function deleteAdminPortfolioItem(token: string, id: string): Promise<void> {
  const res = await fetch(`/api/admin/portfolio/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || 'Could not delete portfolio item.');
  }
}

export async function uploadAdminLogo(token: string, imageDataUrl: string): Promise<BrandConfig> {
  const res = await fetch('/api/admin/logo', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ imageDataUrl }),
  });
  const data = (await res.json().catch(() => ({}))) as BrandConfig & { error?: string };
  if (!res.ok) throw new Error(data.error || 'Could not update brand logo.');
  return {
    hasCustomLogo: data.hasCustomLogo,
    logoUrl: data.logoUrl,
    updatedAt: data.updatedAt,
  };
}

export async function resetAdminLogo(token: string): Promise<BrandConfig> {
  const res = await fetch('/api/admin/logo', {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || 'Could not reset logo.');
  }
  return { hasCustomLogo: false, logoUrl: null, updatedAt: '' };
}
