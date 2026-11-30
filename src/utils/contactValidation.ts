export type InquiryType = 'hiring' | 'client' | 'design' | 'general';

export interface ContactFormInput {
  name: string;
  email: string;
  inquiryType: InquiryType;
  company?: string;
  message: string;
  website?: string; // Honeypot field — must stay empty
}

export interface ContactValidationResult {
  valid: boolean;
  isSpam: boolean;
  errors: Partial<Record<'name' | 'email' | 'inquiryType' | 'company' | 'message', string>>;
  sanitized?: {
    name: string;
    email: string;
    inquiryType: InquiryType;
    company: string;
    message: string;
  };
}

export const INQUIRY_TYPES: ReadonlyArray<{
  value: InquiryType;
  label: string;
  subjectPrefix: string;
}> = [
  { value: 'hiring', label: 'SDE / AI-ML Role', subjectPrefix: 'Hiring Inquiry' },
  { value: 'client', label: 'Engineering Project', subjectPrefix: 'Client Project' },
  { value: 'design', label: 'Dream Design Studio', subjectPrefix: 'Design Inquiry' },
  { value: 'general', label: 'General Note', subjectPrefix: 'Portfolio Inquiry' },
];

const VALID_INQUIRY_SET = new Set<string>(INQUIRY_TYPES.map((item) => item.value));
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactInput(raw: Partial<ContactFormInput>): ContactValidationResult {
  const honeypot = typeof raw.website === 'string' ? raw.website.trim() : '';
  if (honeypot.length > 0) {
    return { valid: false, isSpam: true, errors: {} };
  }

  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '';
  const company = typeof raw.company === 'string' ? raw.company.trim() : '';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';
  const inquiryType = typeof raw.inquiryType === 'string' ? raw.inquiryType : '';

  const errors: ContactValidationResult['errors'] = {};

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address so I can reply.';
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!VALID_INQUIRY_SET.has(inquiryType)) {
    errors.inquiryType = 'Please select what this inquiry is about.';
  }

  if (company.length > 120) {
    errors.company = 'Company or team name must be 120 characters or fewer.';
  }

  if (message.length < 15) {
    errors.message = 'Please share a brief note (at least 15 characters).';
  } else if (message.length > 3000) {
    errors.message = 'Message must be 3,000 characters or fewer.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, isSpam: false, errors };
  }

  return {
    valid: true,
    isSpam: false,
    errors: {},
    sanitized: {
      name,
      email,
      inquiryType: inquiryType as InquiryType,
      company,
      message,
    },
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildMailtoUrl(
  recipient: string,
  payload: {
    name: string;
    email: string;
    inquiryType: InquiryType;
    company?: string;
    message: string;
  },
): string {
  const meta = INQUIRY_TYPES.find((item) => item.value === payload.inquiryType);
  const subjectPrefix = meta ? meta.subjectPrefix : 'Portfolio Inquiry';
  const subject = `${subjectPrefix} from ${payload.name}${payload.company ? ` (${payload.company})` : ''}`;
  const bodyLines = [
    `Hi Samarth,`,
    '',
    payload.message,
    '',
    '---',
    `From: ${payload.name}`,
    `Reply-to: ${payload.email}`,
    payload.company ? `Organization: ${payload.company}` : '',
    `Topic: ${meta ? meta.label : payload.inquiryType}`,
  ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}
