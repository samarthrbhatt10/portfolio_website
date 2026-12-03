import 'dotenv/config';
import crypto from 'node:crypto';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'node:http';
import express from 'express';
import nodemailer from 'nodemailer';
import {
  escapeHtml,
  INQUIRY_TYPES,
  validateContactInput,
  type InquiryType,
} from './src/utils/contactValidation.ts';

const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const HAS_BUILT_DIST = fsSync.existsSync(path.join(DIST_DIR, 'index.html'));
const IS_DEV =
  process.env.NODE_ENV === 'development' ||
  (!HAS_BUILT_DIST && process.env.NODE_ENV !== 'production');
const CONTACT_TO_EMAIL = (process.env.CONTACT_TO_EMAIL || 'samarthrbhatt10@gmail.com').trim();

// Sliding-window rate limiter (5 inquiries per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ipKey: string, now: number): boolean {
  const recent = (rateBuckets.get(ipKey) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ipKey, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ipKey, recent);
  return false;
}

interface StoredInquiry {
  id: string;
  receivedAt: string;
  name: string;
  email: string;
  company: string;
  inquiryType: InquiryType;
  message: string;
  deliveryChannel: 'resend' | 'smtp' | 'inbox_store';
}

async function persistInquiry(record: StoredInquiry): Promise<void> {
  const dataDir = path.resolve(process.cwd(), 'data');
  const filePath = path.resolve(dataDir, 'inquiries.json');
  if (!filePath.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid inquiry storage path');
  }
  await fs.mkdir(dataDir, { recursive: true });
  let existing: StoredInquiry[] = [];
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.unshift(record);
  await fs.writeFile(filePath, JSON.stringify(existing.slice(0, 500), null, 2), 'utf8');
}

function buildEmailBodies(record: {
  id: string;
  name: string;
  email: string;
  company: string;
  inquiryType: InquiryType;
  message: string;
}) {
  const typeMeta = INQUIRY_TYPES.find((t) => t.value === record.inquiryType);
  const label = typeMeta ? typeMeta.label : record.inquiryType;
  const subjectPrefix = typeMeta ? typeMeta.subjectPrefix : 'Portfolio Inquiry';
  const subject = `[${subjectPrefix}] ${record.name}${record.company ? ` — ${record.company}` : ''}`;

  const text = [
    `New portfolio message (${record.id})`,
    `Topic: ${label}`,
    `From: ${record.name} <${record.email}>`,
    record.company ? `Organization: ${record.company}` : null,
    '',
    record.message,
  ]
    .filter(Boolean)
    .join('\n');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0f171a; max-width: 600px; line-height: 1.6;">
      <p style="font-size: 12px; color: #5a6a72; margin: 0 0 12px;">Portfolio Inquiry · Reference ${escapeHtml(record.id)}</p>
      <h2 style="margin: 0 0 16px; font-size: 20px;">${escapeHtml(label)} from ${escapeHtml(record.name)}</h2>
      <table style="border-collapse: collapse; width: 100%; margin-bottom: 20px; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #5a6a72; width: 120px;">Sender</td><td style="padding: 6px 0;"><strong>${escapeHtml(record.name)}</strong></td></tr>
        <tr><td style="padding: 6px 0; color: #5a6a72;">Reply-to</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(record.email)}">${escapeHtml(record.email)}</a></td></tr>
        ${record.company ? `<tr><td style="padding: 6px 0; color: #5a6a72;">Organization</td><td style="padding: 6px 0;">${escapeHtml(record.company)}</td></tr>` : ''}
      </table>
      <div style="padding: 16px; background: #f7f8f7; border: 1px solid #dde3e0; border-radius: 8px; white-space: pre-wrap; font-size: 15px;">${escapeHtml(record.message)}</div>
    </div>
  `;

  return { subject, text, html };
}

async function deliverEmail(record: {
  id: string;
  name: string;
  email: string;
  company: string;
  inquiryType: InquiryType;
  message: string;
}): Promise<'resend' | 'smtp' | 'inbox_store'> {
  const { subject, text, html } = buildEmailBodies(record);

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromAddress =
      process.env.RESEND_FROM_EMAIL?.trim() || 'Samarth Portfolio <onboarding@resend.dev>';
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [CONTACT_TO_EMAIL],
        reply_to: record.email,
        subject,
        text,
        html,
      }),
    });
    if (response.ok) {
      return 'resend';
    }
    console.warn('Resend delivery returned non-OK status:', response.status);
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpHost && smtpUser && smtpPass) {
    const smtpPort = Number(process.env.SMTP_PORT) || 465;
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });
    await transporter.sendMail({
      from: `"Samarth Portfolio" <${smtpUser}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: record.email,
      subject,
      text,
      html,
    });
    return 'smtp';
  }

  return 'inbox_store';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));
  const httpServer = createServer(app);

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      mode: IS_DEV ? 'development' : 'production',
      mailConfigured: Boolean(
        process.env.RESEND_API_KEY?.trim() ||
          (process.env.SMTP_HOST?.trim() &&
            process.env.SMTP_USER?.trim() &&
            process.env.SMTP_PASS?.trim()),
      ),
    });
  });

  app.post('/api/contact', async (req, res) => {
    const ipKey = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(ipKey, Date.now())) {
      return res.status(429).json({
        ok: false,
        error: 'Too many messages sent from this connection. Please wait a few minutes or email directly.',
      });
    }

    const validation = validateContactInput(req.body || {});
    if (validation.isSpam) {
      return res.status(200).json({
        ok: true,
        referenceId: `INQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
        deliveryChannel: 'inbox_store',
        recipient: CONTACT_TO_EMAIL,
      });
    }

    if (!validation.valid || !validation.sanitized) {
      return res.status(400).json({
        ok: false,
        errors: validation.errors,
        error: 'Please check the highlighted fields before sending.',
      });
    }

    const referenceId = `INQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    let deliveryChannel: 'resend' | 'smtp' | 'inbox_store' = 'inbox_store';
    try {
      deliveryChannel = await deliverEmail({
        id: referenceId,
        ...validation.sanitized,
      });
    } catch (err) {
      console.error('Mail transport error, preserving in server inbox:', err instanceof Error ? err.message : err);
      deliveryChannel = 'inbox_store';
    }

    try {
      await persistInquiry({
        id: referenceId,
        receivedAt,
        ...validation.sanitized,
        deliveryChannel,
      });
    } catch (err) {
      console.error('Failed to persist inquiry:', err instanceof Error ? err.message : err);
    }

    return res.status(200).json({
      ok: true,
      referenceId,
      receivedAt,
      deliveryChannel,
      recipient: CONTACT_TO_EMAIL,
    });
  });

  if (IS_DEV) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR, { maxAge: '1h' }));
    app.use((req, res, next) => {
      if (req.method === 'GET' && !req.path.startsWith('/api/')) {
        return res.sendFile(path.join(DIST_DIR, 'index.html'));
      }
      return next();
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Portfolio server running on http://0.0.0.0:${PORT} (${IS_DEV ? 'development' : 'production'})`,
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start portfolio server:', err);
  process.exit(1);
});
