import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import type { Request, Response } from 'express';
import {
  escapeHtml,
  INQUIRY_TYPES,
  validateContactInput,
  type InquiryType,
} from '../src/utils/contactValidation';

const CONTACT_TO_EMAIL = (process.env.CONTACT_TO_EMAIL || 'samarthrbhatt10@gmail.com').trim();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

type Inquiry = {
  id: string;
  name: string;
  email: string;
  company: string;
  inquiryType: InquiryType;
  message: string;
};

function isRateLimited(ipKey: string, now: number): boolean {
  const recent = (rateBuckets.get(ipKey) || []).filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ipKey, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ipKey, recent);
  return false;
}

function buildEmail(record: Inquiry) {
  const typeMeta = INQUIRY_TYPES.find((type) => type.value === record.inquiryType);
  const label = typeMeta?.label || record.inquiryType;
  const prefix = typeMeta?.subjectPrefix || 'Portfolio Inquiry';
  const subject = `[${prefix}] ${record.name}${record.company ? ` — ${record.company}` : ''}`;
  const text = [
    `New portfolio message (${record.id})`,
    `Topic: ${label}`,
    `From: ${record.name} <${record.email}>`,
    record.company ? `Organization: ${record.company}` : null,
    '',
    record.message,
  ].filter(Boolean).join('\n');
  const html = `<div style="font-family: sans-serif; color: #0f171a; max-width: 600px; line-height: 1.6;"><p>Portfolio Inquiry · Reference ${escapeHtml(record.id)}</p><h2>${escapeHtml(label)} from ${escapeHtml(record.name)}</h2><p>Reply to: <a href="mailto:${escapeHtml(record.email)}">${escapeHtml(record.email)}</a></p>${record.company ? `<p>Organization: ${escapeHtml(record.company)}</p>` : ''}<div style="padding: 16px; background: #f7f8f7; white-space: pre-wrap;">${escapeHtml(record.message)}</div></div>`;
  return { subject, text, html };
}

async function deliverEmail(record: Inquiry): Promise<'resend' | 'smtp'> {
  const { subject, text, html } = buildEmail(record);
  const resendKey = process.env.RESEND_API_KEY?.trim();

  if (resendKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL?.trim() || 'Samarth Portfolio <onboarding@resend.dev>',
        to: [CONTACT_TO_EMAIL],
        reply_to: record.email,
        subject,
        text,
        html,
      }),
    });
    if (!response.ok) {
      throw new Error(`Email delivery failed with status ${response.status}`);
    }
    return 'resend';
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
      auth: { user: smtpUser, pass: smtpPass },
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

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const ipKey = (req.headers['x-forwarded-for']?.toString().split(',')[0] || req.socket.remoteAddress || 'unknown').trim();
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

  const inquiry: Inquiry = {
    id: `INQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    ...validation.sanitized,
  };

  try {
    const deliveryChannel = await deliverEmail(inquiry);
    return res.status(200).json({
      ok: true,
      referenceId: inquiry.id,
      receivedAt: new Date().toISOString(),
      deliveryChannel,
      recipient: CONTACT_TO_EMAIL,
    });
  } catch (error) {
    console.error('Contact email delivery failed:', error instanceof Error ? error.message : error);
    return res.status(503).json({
      ok: false,
      error: 'Contact email is temporarily unavailable. Please email directly instead.',
    });
  }
}
