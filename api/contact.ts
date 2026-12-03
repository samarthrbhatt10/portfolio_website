import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import {
  escapeHtml,
  INQUIRY_TYPES,
  validateContactInput,
  type InquiryType,
} from '../src/utils/contactValidation.js';

interface VercelRequestLike {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface VercelResponseLike {
  status: (code: number) => VercelResponseLike;
  json: (payload: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

const CONTACT_TO_EMAIL = (process.env.CONTACT_TO_EMAIL || 'samarthrbhatt10@gmail.com').trim();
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
}): Promise<'resend' | 'smtp'> {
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

  throw new Error('Contact email delivery is not configured');
}

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ipKey =
    (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : undefined) ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(ipKey, Date.now())) {
    return res.status(429).json({
      ok: false,
      error: 'Too many messages sent from this connection. Please wait a few minutes or email directly.',
    });
  }

  let parsedBody: Record<string, unknown> = {};
  if (typeof req.body === 'string') {
    try {
      parsedBody = JSON.parse(req.body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    }
  } else if (req.body && typeof req.body === 'object') {
    parsedBody = req.body as Record<string, unknown>;
  }

  const validation = validateContactInput(parsedBody);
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

  let deliveryChannel: 'resend' | 'smtp';
  try {
    deliveryChannel = await deliverEmail({
      id: referenceId,
      ...validation.sanitized,
    });
  } catch (err) {
    console.error('Vercel contact transport error:', err instanceof Error ? err.message : err);
    return res.status(503).json({
      ok: false,
      error: 'Contact email is not configured or is temporarily unavailable. Please email directly instead.',
    });
  }

  return res.status(200).json({
    ok: true,
    referenceId,
    receivedAt,
    deliveryChannel,
    recipient: CONTACT_TO_EMAIL,
  });
}
