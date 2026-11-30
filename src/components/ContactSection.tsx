import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoUrl,
  INQUIRY_TYPES,
  validateContactInput,
  type InquiryType,
} from '../utils/contactValidation';
import { ScrollReveal } from './ScrollReveal';

interface ContactSectionProps {
  presetInquiry?: {
    type: InquiryType;
    prefillMessage?: string;
    nonce: number;
  } | null;
  onOpenResume: () => void;
}

interface SubmissionReceipt {
  referenceId: string;
  deliveryChannel: 'resend' | 'smtp' | 'inbox_store';
  recipient: string;
  mailtoHref: string;
  senderName: string;
}

export function ContactSection({ presetInquiry, onOpenResume }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('hiring');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Hidden honeypot

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<'name' | 'email' | 'inquiryType' | 'company' | 'message', string>>
  >({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!presetInquiry) return;
    setInquiryType(presetInquiry.type);
    if (presetInquiry.prefillMessage) {
      setMessage(presetInquiry.prefillMessage);
    }
    setReceipt(null);
    setServerError(null);
  }, [presetInquiry]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const check = validateContactInput({
      name,
      email,
      company,
      inquiryType,
      message,
      website,
    });

    if (!check.valid && !check.isSpam) {
      setFieldErrors(check.errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          inquiryType,
          message,
          website,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setServerError(
          data.error || 'Could not send your message right now. Please try emailing directly.',
        );
        return;
      }

      const mailtoHref = buildMailtoUrl(data.recipient || PROFILE.email, {
        name: name.trim(),
        email: email.trim(),
        inquiryType,
        company: company.trim(),
        message: message.trim(),
      });

      setReceipt({
        referenceId: data.referenceId,
        deliveryChannel: data.deliveryChannel,
        recipient: data.recipient || PROFILE.email,
        mailtoHref,
        senderName: name.trim(),
      });

      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
      setWebsite('');
    } catch {
      setServerError(
        'Network error while reaching the server. You can reach me directly at samarthrbhatt10@gmail.com.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left column: Direct contact channels */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[var(--accent)]">05. Contact</p>
              <h2 className="font-display text-balance mt-3 text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Best way to reach me is email or LinkedIn — I read both.
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-[var(--text-secondary)]">
                Open to SDE-I and AI/ML engineering roles, technical freelance engagements, and select Dream Design studio projects.
              </p>

              {/* Direct Email Copy Card */}
              <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-5">
                <p className="font-mono text-xs text-[var(--text-muted)]">Direct inbox</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-base font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] break-all"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-base)] px-3 text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Profiles & Resume links */}
              <div className="mt-6 space-y-2 border-t border-[var(--border)] pt-6">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center justify-between text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]" aria-hidden="true" />
                    <span>GitHub · samarthrbhatt10</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center justify-between text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]" aria-hidden="true" />
                    <span>LinkedIn · Samarth Bhatt</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="group flex min-h-[44px] w-full items-center justify-between text-left text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]" aria-hidden="true" />
                    <span>One-page Engineering Resume (PDF / Print)</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right column: Working Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
                {receipt ? (
                  <div role="status" aria-live="polite" className="space-y-5 py-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[var(--accent)]">
                        Message received · Reference {receipt.referenceId}
                      </p>
                      <h3 className="font-display mt-2 text-2xl font-medium text-[var(--text-primary)]">
                        Thank you, {receipt.senderName}.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {receipt.deliveryChannel === 'resend' || receipt.deliveryChannel === 'smtp'
                          ? `Your note has been emailed directly to ${receipt.recipient}. I typically reply within 24 hours.`
                          : `Your inquiry has been logged securely on the server for ${receipt.recipient}. If you'd like an instant copy in your own sent folder, you can also send it directly via your mail client below.`}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                      <a
                        href={receipt.mailtoHref}
                        className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open copy in mail app</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setReceipt(null)}
                        className="inline-flex h-10 items-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-base)] px-4 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--accent)]"
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        What are you reaching out about?
                      </p>
                      <div
                        role="radiogroup"
                        aria-label="Inquiry topic"
                        className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4"
                      >
                        {INQUIRY_TYPES.map((option) => {
                          const selected = inquiryType === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => setInquiryType(option.value)}
                              className={`min-h-[40px] rounded-md border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                                selected
                                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                                  : 'border-[var(--border)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                      {fieldErrors.inquiryType && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-500">
                          {fieldErrors.inquiryType}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[var(--text-primary)]"
                        >
                          Your name <span className="text-[var(--accent)]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (fieldErrors.name) {
                              setFieldErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                          placeholder="Priya Nair"
                          className="mt-1.5 h-11 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-base)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                        />
                        {fieldErrors.name && (
                          <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-500">
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[var(--text-primary)]"
                        >
                          Email address <span className="text-[var(--accent)]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (fieldErrors.email) {
                              setFieldErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                          placeholder="priya@company.com"
                          className="mt-1.5 h-11 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-base)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                        />
                        {fieldErrors.email && (
                          <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-500">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-medium text-[var(--text-primary)]"
                      >
                        Company or team <span className="text-xs font-normal text-[var(--text-muted)]">(optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Acme Engineering or Studio Name"
                        className="mt-1.5 h-11 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-base)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    {/* Honeypot field hidden from human users */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[var(--text-primary)]"
                      >
                        Message <span className="text-[var(--accent)]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (fieldErrors.message) {
                            setFieldErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(fieldErrors.message)}
                        aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                        placeholder="Tell me about the role, technical problem, or project timeline..."
                        className="mt-1.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-base)] p-3.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                      {fieldErrors.message && (
                        <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-500">
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="rounded-md border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-400"
                      >
                        {serverError}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-[var(--text-muted)]">
                        Delivered to {PROFILE.email}
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex h-11 items-center gap-2 rounded-md bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Clean editorial footer */}
        <footer className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-8 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              Email
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              Resume
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
