'use client';

import React, { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
  Info,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolio';
import {
  buildMailtoHref,
  formatContactMessageText,
  isPlaceholderValue,
  validateContactForm,
  type ContactFormInput,
  type ContactValidationErrors,
} from '@/lib/portfolio-logic';
import { MotionReveal } from './MotionReveal';

const INITIAL_FORM: ContactFormInput = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [validatedSubmission, setValidatedSubmission] =
    useState<ContactFormInput | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const emailIsPlaceholder = isPlaceholderValue(PERSONAL_INFO.email);
  const linkedinIsPlaceholder = isPlaceholderValue(PERSONAL_INFO.linkedinUrl);

  const handleFieldChange = (field: keyof ContactFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (validatedSubmission) {
      setValidatedSubmission(null);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateContactForm(form);
    if (!result.isValid) {
      setErrors(result.errors);
      setValidatedSubmission(null);
      return;
    }

    setErrors({});
    setValidatedSubmission({ ...form });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyFormattedMessage = async () => {
    if (!validatedSubmission) return;
    try {
      await navigator.clipboard.writeText(
        formatContactMessageText(validatedSubmission)
      );
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="bg-[#0D1426] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-400">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Get in Touch
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Open to academic collaborations, software development projects, and
              learning opportunities.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Direct Channels */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-800/90 bg-[#111827]/80 p-6 sm:p-8 backdrop-blur-md">
                <h3 className="font-display text-lg font-semibold text-white">
                  Direct Contact Information
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Connect via email or follow my ongoing coding work on GitHub
                  and LinkedIn.
                </p>

                <div className="mt-6 divide-y divide-slate-800/80 border-t border-slate-800/80">
                  <div className="py-4 first:pt-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <Mail
                          className="h-4 w-4 text-cyan-400"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-slate-400">
                          Email
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                      >
                        {copiedEmail ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-emerald-400"
                              aria-hidden="true"
                            />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="mt-1.5 block break-all text-sm font-medium text-white hover:text-cyan-400 transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                    {emailIsPlaceholder && (
                      <p className="mt-1.5 text-xs text-slate-500">
                        Placeholder email — update in{' '}
                        <code className="font-mono text-slate-400">
                          data/portfolio.ts
                        </code>
                        .
                      </p>
                    )}
                  </div>

                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 transition-colors hover:text-white"
                  >
                    <div className="flex items-center gap-3">
                      <Github
                        className="h-5 w-5 text-cyan-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                          GitHub
                        </p>
                        <p className="text-xs text-slate-400">
                          github.com/vishwapatil437-hub
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 text-slate-400 group-hover:text-white transition-colors"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 pb-1 transition-colors hover:text-white"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin
                        className="h-5 w-5 text-blue-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                          LinkedIn
                        </p>
                        <p className="text-xs text-slate-400">
                          {linkedinIsPlaceholder
                            ? 'Placeholder link — update in data/portfolio.ts'
                            : PERSONAL_INFO.linkedinUrl}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 text-slate-400 group-hover:text-white transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Validated Contact Form */}
            <div className="rounded-2xl border border-slate-800/90 bg-[#111827]/80 p-6 sm:p-8 backdrop-blur-md lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) =>
                        handleFieldChange('name', e.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'contact-name-error' : undefined
                      }
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-slate-700 bg-[#0B1120] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) =>
                        handleFieldChange('email', e.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-slate-700 bg-[#0B1120] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Project collaboration or inquiry"
                    value={form.subject}
                    onChange={(e) =>
                      handleFieldChange('subject', e.target.value)
                    }
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-slate-700 bg-[#0B1120] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={(e) =>
                      handleFieldChange('message', e.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </button>
                </div>

                {/* Honest Feedback When Validated (No Backend Configured) */}
                {validatedSubmission && (
                  <div
                    role="status"
                    className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-4 text-sm text-slate-200"
                  >
                    <div className="flex items-start gap-3">
                      <Info
                        className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400"
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-white">
                          Your message is validated — connect an email service
                          to send directly
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          This static portfolio does not pretend to send emails
                          without a configured backend or email provider (such
                          as Formspree or Resend). You can launch your email app
                          with your message pre-filled or copy it below.
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <a
                            href={buildMailtoHref(
                              PERSONAL_INFO.email,
                              validatedSubmission
                            )}
                            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            Open in Email App
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyFormattedMessage}
                            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1120] px-4 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
                          >
                            {copiedMessage ? (
                              <>
                                <Check
                                  className="h-3.5 w-3.5 text-emerald-400"
                                  aria-hidden="true"
                                />
                                Copied Message
                              </>
                            ) : (
                              <>
                                <Copy
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                Copy Message
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
