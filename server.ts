import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');
const PORTFOLIO_FILE = path.resolve(DATA_DIR, 'portfolio.json');
const ADMIN_FILE = path.resolve(DATA_DIR, 'admin.json');
const BRAND_FILE = path.resolve(DATA_DIR, 'brand.json');

const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

const ALLOWED_SERVICES = new Set([
  'Poster Design',
  'Reels & Video Ads',
  'Social Media Management',
  'Custom Package',
]);

const ALLOWED_CATEGORIES = new Set([
  'poster-designs',
  'promotional-reels',
  'video-advertisements',
  'social-media-campaigns',
]);

const ALLOWED_MIME_EXT: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp',
};

const EXT_TO_MIME: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
};

interface EnquiryRecord {
  id: string;
  customerName: string;
  businessName: string;
  mobileNumber: string;
  service: string;
  message: string;
  language: 'en' | 'bn';
  createdAt: string;
}

interface PortfolioRecord {
  id: string;
  title: string;
  category: string;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  description: string;
  createdAt: string;
  uploadedFilename?: string;
}

interface AdminRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

interface BrandRecord {
  logoFilename: string | null;
  updatedAt: string;
}

function ensureStorage(): void {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  if (!fs.existsSync(ENQUIRIES_FILE)) fs.writeFileSync(ENQUIRIES_FILE, '[]', 'utf-8');
  if (!fs.existsSync(PORTFOLIO_FILE)) fs.writeFileSync(PORTFOLIO_FILE, '[]', 'utf-8');
  if (!fs.existsSync(BRAND_FILE)) {
    fs.writeFileSync(BRAND_FILE, JSON.stringify({ logoFilename: null, updatedAt: '' }, null, 2), 'utf-8');
  }
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonFile(filePath: string, data: unknown): void {
  const tempPath = `${filePath}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tempPath, filePath);
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function isSafeHttpOrUploadUrl(value: string): boolean {
  if (value.startsWith('/api/uploads/')) {
    const fname = value.slice('/api/uploads/'.length);
    return /^[a-zA-Z0-9_-]+\.(png|jpg|webp)$/.test(fname);
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function parseImageDataUrl(dataUrl: string, maxBytes: number): { buffer: Buffer; ext: string } | null {
  const match = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=\s]+)$/.exec(dataUrl);
  if (!match) return null;
  const mime = match[1];
  const ext = ALLOWED_MIME_EXT[mime];
  if (!ext) return null;
  const buffer = Buffer.from(match[2].replace(/\s+/g, ''), 'base64');
  if (buffer.length === 0 || buffer.length > maxBytes) return null;

  // Validate magic bytes match declared MIME
  if (mime === 'image/png') {
    const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47]);
    if (buffer.length < 8 || !buffer.subarray(0, 4).equals(pngSig)) return null;
  } else if (mime === 'image/jpeg') {
    if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8 || buffer[2] !== 0xff) return null;
  } else if (mime === 'image/webp') {
    if (
      buffer.length < 12 ||
      buffer.subarray(0, 4).toString('ascii') !== 'RIFF' ||
      buffer.subarray(8, 12).toString('ascii') !== 'WEBP'
    ) {
      return null;
    }
  }
  return { buffer, ext };
}

function saveUploadedImage(buffer: Buffer, ext: string, prefix: string): string {
  const safePrefix = prefix.replace(/[^a-z0-9_-]/gi, '');
  const filename = `${safePrefix}_${Date.now()}_${crypto.randomBytes(6).toString('hex')}${ext}`;
  const target = path.resolve(UPLOADS_DIR, filename);
  if (!target.startsWith(UPLOADS_DIR + path.sep)) {
    throw new Error('Invalid upload target path');
  }
  fs.writeFileSync(target, buffer);
  return filename;
}

function safeUnlinkUpload(filename: string | undefined | null): void {
  if (!filename || !/^[a-zA-Z0-9_-]+\.(png|jpg|webp)$/.test(filename)) return;
  const target = path.resolve(UPLOADS_DIR, filename);
  if (target.startsWith(UPLOADS_DIR + path.sep) && fs.existsSync(target)) {
    try {
      fs.unlinkSync(target);
    } catch {
      // ignore unlink failure
    }
  }
}

function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const actualBuf = Buffer.from(hashPassword(password, salt).hash, 'hex');
  const expectedBuf = Buffer.from(expectedHash, 'hex');
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

function verifyPasscodePlain(input: string, configured: string): boolean {
  const a = Buffer.from(crypto.createHash('sha256').update(input).digest());
  const b = Buffer.from(crypto.createHash('sha256').update(configured).digest());
  return crypto.timingSafeEqual(a, b);
}

function createSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({ role: 'owner', exp: Date.now() + SESSION_TTL_MS }),
    'utf-8'
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'owner' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireOwnerAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required. Please sign in to Owner Studio.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Your session expired. Please sign in again.' });
    return;
  }
  next();
}

function getAdminState(): { configured: boolean; envManaged: boolean } {
  const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
  if (envPasscode.length > 0) {
    return { configured: true, envManaged: true };
  }
  if (!fs.existsSync(ADMIN_FILE)) {
    return { configured: false, envManaged: false };
  }
  const rec = readJsonFile<Partial<AdminRecord>>(ADMIN_FILE, {});
  return {
    configured: Boolean(rec.salt && rec.hash),
    envManaged: false,
  };
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer(): Promise<void> {
  ensureStorage();

  const app = express();
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '8mb' }));

  // Simple in-memory rate limit for public lead submissions and AI hashtag requests
  const rateBuckets = new Map<string, { count: number; resetAt: number }>();
  function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
    const now = Date.now();
    const bucket = rateBuckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    if (bucket.count >= maxRequests) return false;
    bucket.count += 1;
    return true;
  }

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Public brand config
  app.get('/api/brand-config', (_req, res) => {
    const brand = readJsonFile<BrandRecord>(BRAND_FILE, { logoFilename: null, updatedAt: '' });
    if (brand.logoFilename && /^[a-zA-Z0-9_-]+\.(png|jpg|webp)$/.test(brand.logoFilename)) {
      const target = path.resolve(UPLOADS_DIR, brand.logoFilename);
      if (target.startsWith(UPLOADS_DIR + path.sep) && fs.existsSync(target)) {
        res.json({
          hasCustomLogo: true,
          logoUrl: `/api/uploads/${brand.logoFilename}`,
          updatedAt: brand.updatedAt,
        });
        return;
      }
    }
    res.json({ hasCustomLogo: false, logoUrl: null, updatedAt: '' });
  });

  // Safely serve uploaded images from confined UPLOADS_DIR
  app.get('/api/uploads/:filename', (req, res) => {
    const filename = path.basename(String(req.params.filename || ''));
    if (!/^[a-zA-Z0-9_-]+\.(png|jpg|webp)$/.test(filename)) {
      res.status(400).json({ error: 'Invalid filename.' });
      return;
    }
    const target = path.resolve(UPLOADS_DIR, filename);
    if (!target.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(target)) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    const ext = path.extname(filename).toLowerCase();
    const mime = EXT_TO_MIME[ext];
    if (!mime) {
      res.status(400).json({ error: 'Unsupported media type.' });
      return;
    }
    res.setHeader('Content-Type', mime);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.sendFile(target);
  });

  // Public portfolio listing
  app.get('/api/portfolio', (req, res) => {
    const category = cleanText(req.query.category, 40);
    const items = readJsonFile<PortfolioRecord[]>(PORTFOLIO_FILE, []);
    const filtered =
      category && category !== 'all' && ALLOWED_CATEGORIES.has(category)
        ? items.filter((item) => item.category === category)
        : items;
    res.json({ items: filtered });
  });

  // Public lead enquiry submission (confirmed only after persisting to disk)
  app.post('/api/enquiries', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`enq:${ip}`, 15, 10 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many submissions. Please try again in a few minutes or WhatsApp us.' });
      return;
    }

    const customerName = cleanText(req.body?.customerName, 100);
    const businessName = cleanText(req.body?.businessName, 120);
    const rawMobile = typeof req.body?.mobileNumber === 'string' ? req.body.mobileNumber : '';
    const mobileDigits = rawMobile.replace(/\D/g, '');
    const service = cleanText(req.body?.service, 60);
    const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 1500) : '';
    const language = req.body?.language === 'bn' ? 'bn' : 'en';

    if (customerName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (businessName.length < 2) {
      res.status(400).json({ error: 'Please enter your business name.' });
      return;
    }
    if (mobileDigits.length < 10 || mobileDigits.length > 13) {
      res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    if (!ALLOWED_SERVICES.has(service)) {
      res.status(400).json({ error: 'Please select a valid required service.' });
      return;
    }
    if (message.length < 5) {
      res.status(400).json({ error: 'Please include a short message about your requirement.' });
      return;
    }

    try {
      const enquiries = readJsonFile<EnquiryRecord[]>(ENQUIRIES_FILE, []);
      const record: EnquiryRecord = {
        id: `SDA-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`,
        customerName,
        businessName,
        mobileNumber: mobileDigits,
        service,
        message,
        language,
        createdAt: new Date().toISOString(),
      };
      enquiries.unshift(record);
      writeJsonFile(ENQUIRIES_FILE, enquiries);
      res.status(201).json({ ok: true, id: record.id, receivedAt: record.createdAt });
    } catch (err) {
      console.error('Failed to persist enquiry:', err);
      res.status(500).json({
        error: 'We could not record your enquiry right now. Please contact us directly on WhatsApp or call 8918329765.',
      });
    }
  });

  // Server-side Gemini API Hashtag Generator
  app.post('/api/hashtags', async (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`hash:${ip}`, 20, 5 * 60 * 1000)) {
      res.status(429).json({ error: 'Rate limit reached. Please wait a minute before generating again.' });
      return;
    }

    const topic = cleanText(req.body?.topic, 200);
    const platform = cleanText(req.body?.platform, 40);
    const count = Math.min(30, Math.max(15, Number(req.body?.count) || 20));
    const language = req.body?.language === 'bn' ? 'bn' : 'en';

    const allowedPlatforms = ['Instagram', 'Facebook', 'YouTube', 'LinkedIn'];
    const safePlatform = allowedPlatforms.includes(platform) ? platform : 'Instagram';

    if (topic.length < 2) {
      res.status(400).json({ error: 'Please enter a business type or post topic.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Hashtag generation service is not configured yet. Please add GEMINI_API_KEY in Settings > Secrets and try again.',
      });
      return;
    }

    try {
      const prompt = [
        `Generate exactly ${count} relevant, high-reach ${safePlatform} hashtags for this business or post topic: "${topic}".`,
        language === 'bn'
          ? 'Include a practical mix of English marketing hashtags and relevant Bengali/West Bengal regional tags (using clean #hashtag format with no spaces inside each tag).'
          : 'Include a balanced mix of niche, local (India/Kolkata/West Bengal when naturally relevant), and broad discoverability hashtags.',
        'Every item must start with #, contain no spaces, no duplicate hashtags, and no offensive words.',
      ].join(' ');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction:
          'You are a digital marketing strategist returning clean, practical social media hashtags strictly in JSON format.',
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              hashtags: {
                type: 'array',
                items: { type: 'string' },
                description: 'Array of unique hashtags each starting with #.',
              },
            },
            required: ['hashtags'],
          },
        },
      });

      const rawText = (interaction.output_text || '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'Received an empty response from the hashtag service. Please try again.' });
        return;
      }

      const parsed = JSON.parse(rawText) as { hashtags?: unknown };
      if (!Array.isArray(parsed.hashtags)) {
        res.status(502).json({ error: 'Unexpected hashtag format returned. Please try again.' });
        return;
      }

      const seen = new Set<string>();
      const cleaned: string[] = [];
      for (const item of parsed.hashtags) {
        if (typeof item !== 'string') continue;
        const normalized = item
          .trim()
          .replace(/\s+/g, '')
          .replace(/^#+/, '#');
        const tag = normalized.startsWith('#') ? normalized : `#${normalized}`;
        if (tag.length < 2 || tag.length > 50) continue;
        const lower = tag.toLowerCase();
        if (!seen.has(lower)) {
          seen.add(lower);
          cleaned.push(tag);
        }
        if (cleaned.length >= 30) break;
      }

      if (cleaned.length === 0) {
        res.status(502).json({ error: 'Could not generate valid hashtags for that topic. Try adding more detail.' });
        return;
      }

      res.json({ hashtags: cleaned, platform: safePlatform, topic });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      console.error('Gemini hashtag generation error:', msg);
      if (msg.includes('403') || msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID')) {
        res.status(502).json({
          error: 'Please check your GEMINI_API_KEY configuration in Settings > Secrets and try again.',
        });
        return;
      }
      if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'Hashtag service quota is temporarily full. Please wait a moment and try again.',
        });
        return;
      }
      res.status(502).json({ error: 'Unable to generate hashtags right now. Please try again shortly.' });
    }
  });

  // Owner auth endpoints
  app.get('/api/admin/status', (_req, res) => {
    res.json(getAdminState());
  });

  app.post('/api/admin/setup', (req, res) => {
    const state = getAdminState();
    if (state.envManaged) {
      res.status(409).json({ error: 'Owner passcode is already managed by the server environment.' });
      return;
    }
    if (state.configured) {
      res.status(409).json({ error: 'Owner password has already been claimed. Please sign in.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Please choose an owner password between 8 and 128 characters.' });
      return;
    }
    const { salt, hash } = hashPassword(password);
    const rec: AdminRecord = { salt, hash, createdAt: new Date().toISOString() };
    writeJsonFile(ADMIN_FILE, rec);
    const token = createSessionToken();
    res.status(201).json({ ok: true, token });
  });

  app.post('/api/admin/login', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`login:${ip}`, 10, 5 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many sign-in attempts. Please wait a few minutes.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({ error: 'Please enter your owner password.' });
      return;
    }

    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      if (!verifyPasscodePlain(password, envPasscode)) {
        res.status(401).json({ error: 'Incorrect owner passcode.' });
        return;
      }
      res.json({ ok: true, token: createSessionToken() });
      return;
    }

    if (!fs.existsSync(ADMIN_FILE)) {
      res.status(400).json({ error: 'Owner Studio has not been set up yet. Please create an owner password first.' });
      return;
    }
    const rec = readJsonFile<Partial<AdminRecord>>(ADMIN_FILE, {});
    if (!rec.salt || !rec.hash || !verifyPassword(password, rec.salt, rec.hash)) {
      res.status(401).json({ error: 'Incorrect owner password.' });
      return;
    }
    res.json({ ok: true, token: createSessionToken() });
  });

  // Protected Owner Studio endpoints
  app.get('/api/admin/enquiries', requireOwnerAuth, (_req, res) => {
    const enquiries = readJsonFile<EnquiryRecord[]>(ENQUIRIES_FILE, []);
    res.json({ enquiries });
  });

  app.delete('/api/admin/enquiries/:id', requireOwnerAuth, (req, res) => {
    const id = cleanText(req.params.id, 60);
    const enquiries = readJsonFile<EnquiryRecord[]>(ENQUIRIES_FILE, []);
    const next = enquiries.filter((item) => item.id !== id);
    if (next.length === enquiries.length) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }
    writeJsonFile(ENQUIRIES_FILE, next);
    res.json({ ok: true });
  });

  app.post('/api/admin/portfolio', requireOwnerAuth, (req, res) => {
    const title = cleanText(req.body?.title, 120);
    const category = cleanText(req.body?.category, 40);
    const mediaType = req.body?.mediaType === 'video' ? 'video' : 'image';
    const description = typeof req.body?.description === 'string' ? req.body.description.trim().slice(0, 500) : '';
    const externalUrl = typeof req.body?.mediaUrl === 'string' ? req.body.mediaUrl.trim().slice(0, 500) : '';
    const imageDataUrl = typeof req.body?.imageDataUrl === 'string' ? req.body.imageDataUrl : '';

    if (title.length < 2) {
      res.status(400).json({ error: 'Please provide a title for the portfolio item.' });
      return;
    }
    if (!ALLOWED_CATEGORIES.has(category)) {
      res.status(400).json({ error: 'Please choose a valid portfolio category.' });
      return;
    }

    let finalUrl = '';
    let uploadedFilename: string | undefined;

    if (mediaType === 'image' && imageDataUrl) {
      const parsed = parseImageDataUrl(imageDataUrl, 5 * 1024 * 1024);
      if (!parsed) {
        res.status(400).json({ error: 'Please upload a valid PNG, JPG, or WebP image (maximum 5 MB).' });
        return;
      }
      uploadedFilename = saveUploadedImage(parsed.buffer, parsed.ext, 'portfolio');
      finalUrl = `/api/uploads/${uploadedFilename}`;
    } else if (externalUrl && isSafeHttpOrUploadUrl(externalUrl)) {
      finalUrl = externalUrl;
    } else {
      res.status(400).json({ error: 'Please upload an image file or provide a valid http(s) media URL.' });
      return;
    }

    const items = readJsonFile<PortfolioRecord[]>(PORTFOLIO_FILE, []);
    const record: PortfolioRecord = {
      id: `pf_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`,
      title,
      category,
      mediaType,
      mediaUrl: finalUrl,
      description,
      createdAt: new Date().toISOString(),
      ...(uploadedFilename ? { uploadedFilename } : {}),
    };
    items.unshift(record);
    writeJsonFile(PORTFOLIO_FILE, items);
    res.status(201).json({ ok: true, item: record });
  });

  app.delete('/api/admin/portfolio/:id', requireOwnerAuth, (req, res) => {
    const id = cleanText(req.params.id, 60);
    const items = readJsonFile<PortfolioRecord[]>(PORTFOLIO_FILE, []);
    const target = items.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({ error: 'Portfolio item not found.' });
      return;
    }
    safeUnlinkUpload(target.uploadedFilename);
    writeJsonFile(
      PORTFOLIO_FILE,
      items.filter((item) => item.id !== id)
    );
    res.json({ ok: true });
  });

  app.post('/api/admin/logo', requireOwnerAuth, (req, res) => {
    const imageDataUrl = typeof req.body?.imageDataUrl === 'string' ? req.body.imageDataUrl : '';
    const parsed = parseImageDataUrl(imageDataUrl, 2 * 1024 * 1024);
    if (!parsed) {
      res.status(400).json({ error: 'Please upload a valid PNG, JPG, or WebP logo file (maximum 2 MB).' });
      return;
    }
    const existing = readJsonFile<BrandRecord>(BRAND_FILE, { logoFilename: null, updatedAt: '' });
    const filename = saveUploadedImage(parsed.buffer, parsed.ext, 'brand_logo');
    const updated: BrandRecord = { logoFilename: filename, updatedAt: new Date().toISOString() };
    writeJsonFile(BRAND_FILE, updated);
    safeUnlinkUpload(existing.logoFilename);
    res.json({ ok: true, hasCustomLogo: true, logoUrl: `/api/uploads/${filename}`, updatedAt: updated.updatedAt });
  });

  app.delete('/api/admin/logo', requireOwnerAuth, (_req, res) => {
    const existing = readJsonFile<BrandRecord>(BRAND_FILE, { logoFilename: null, updatedAt: '' });
    safeUnlinkUpload(existing.logoFilename);
    writeJsonFile(BRAND_FILE, { logoFilename: null, updatedAt: new Date().toISOString() });
    res.json({ ok: true, hasCustomLogo: false, logoUrl: null });
  });

  // Frontend middleware / static production serving
  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SARANYA DIGITAL AD AGENCY server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
