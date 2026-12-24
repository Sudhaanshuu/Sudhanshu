import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
} from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';
import Reveal from './Reveal';

const AVAILABLE_FOR = [
  'Full-time engineering roles',
  'Freelance web builds',
  'Security audits & reviews',
  'Open source collaboration',
];

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(SITE_INFO.formspreeAction, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        form.reset();
        setStatus('success');
        return;
      }

      const payload = await response.json().catch(() => null);
      const apiError =
        payload && Array.isArray(payload.errors) && payload.errors.length > 0
          ? payload.errors
              .map((err: { message?: string }) => err.message)
              .filter(Boolean)
              .join(' ')
          : '';
      setErrorMessage(
        apiError || `Could not submit the form right now. Please try again or email ${SITE_INFO.email}.`
      );
      setStatus('error');
    } catch {
      setErrorMessage(
        `Network error while submitting. Please check your connection or email ${SITE_INFO.email}.`
      );
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-background py-16 sm:py-20 lg:py-24 overflow-x-clip scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Single paper plane + flight trail across all viewports; curve leads directly into plane tail */}
        <div
          className="pointer-events-none select-none absolute right-4 sm:right-6 lg:right-8 -top-3 lg:-top-4 z-20 flex items-end"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 180 68"
            fill="none"
            className="hidden lg:block w-44 h-[68px] -mr-7 mb-1 overflow-visible"
          >
            <path
              d="M6 62 C58 62 114 52 174 44"
              stroke="var(--color-accent)"
              strokeWidth="2.5"
              strokeDasharray="6 8"
              strokeLinecap="round"
              opacity="0.65"
            />
          </svg>
          <picture className="block w-16 sm:w-20 lg:w-24 animate-float-slow">
            <source srcSet="/images/contact-paper-plane.webp" type="image/webp" />
            <img
              src="/images/contact-paper-plane.png"
              alt=""
              className="w-full h-auto object-contain"
              width={520}
              height={364}
              loading="lazy"
            />
          </picture>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Contact Info Column */}
          <Reveal className="lg:col-span-5">
            <div className="pr-20 sm:pr-24 lg:pr-0">
              <span className="inline-block px-3.5 py-1.5 rounded-lg badge-accent-soft text-xs font-extrabold uppercase tracking-[0.14em] mb-4">
                Contact
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight leading-[1.12]">
                Start a <span className="text-accent">Conversation</span>
              </h2>
            </div>

            <p className="mt-3.5 text-[15px] sm:text-base text-muted leading-relaxed max-w-md">
              Have a build in mind, need a web security audit, or want to collaborate on open-source
              or AI work? Send a note below.
            </p>

            <div className="mt-7 divide-y divide-line-soft border-y border-line-soft">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="py-4 flex items-center gap-3.5 group transition-colors hover:text-accent"
              >
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-muted">Email</p>
                  <p className="text-sm sm:text-[15px] font-bold text-ink group-hover:text-accent truncate transition-colors">
                    {SITE_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={SITE_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center gap-3.5 group transition-colors hover:text-primary-dark"
              >
                <Linkedin className="w-5 h-5 text-primary-dark flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-muted">LinkedIn</p>
                  <p className="text-sm sm:text-[15px] font-bold text-ink group-hover:text-primary-dark truncate transition-colors">
                    linkedin.com/in/sudhanshuu
                  </p>
                </div>
              </a>

              <div className="py-4 flex items-center gap-3.5">
                <MapPin className="w-5 h-5 text-ink flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-muted">Location</p>
                  <p className="text-sm sm:text-[15px] font-bold text-ink">
                    {SITE_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <p className="text-sm font-extrabold text-ink mb-3">Available for:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-muted">
                {AVAILABLE_FOR.map((item, idx) => (
                  <li key={item} className="flex items-center gap-2 font-medium">
                    <CheckCircle2
                      className={`w-4 h-4 flex-shrink-0 ${
                        idx % 2 === 0 ? 'text-primary' : 'text-accent'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Form Card (ample top padding so paper plane + trail stay cleanly above card) */}
          <Reveal delayMs={100} className="lg:col-span-7 lg:pt-20">
            <div className="surface-card rounded-[32px] overflow-hidden">
              <div className="h-1.5 w-full cta-accent-bar" aria-hidden="true" />
              <div className="p-6 sm:p-8 lg:p-10">
                <h3 className="text-2xl font-extrabold text-ink tracking-tight">
                  Send a Message
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  I typically reply within a day.
                </p>

                {status === 'success' ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 surface-card-soft rounded-3xl p-6 sm:p-8 text-center"
                  >
                    <div className="w-14 h-14 mx-auto rounded-2xl surface-icon-chip-teal flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-surface" strokeWidth={2.3} />
                    </div>
                    <h4 className="mt-4 text-xl font-extrabold text-ink tracking-tight">
                      Message sent!
                    </h4>
                    <p className="mt-2 text-sm text-muted leading-relaxed max-w-md mx-auto">
                      Thanks for reaching out. Your note has been delivered and I&apos;ll follow up
                      shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-6 btn-secondary inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    action={SITE_INFO.formspreeAction}
                    method="POST"
                    onSubmit={handleSubmit}
                    className="mt-6 space-y-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-bold text-ink mb-1.5"
                        >
                          Name
                        </label>
                        <input
                          type="text"
                          id="contact-name"
                          name="name"
                          autoComplete="name"
                          required
                          placeholder="Your Name"
                          className="input-field w-full px-4 py-3 rounded-2xl text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-bold text-ink mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          autoComplete="email"
                          required
                          placeholder="your.email@example.com"
                          className="input-field w-full px-4 py-3 rounded-2xl text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-bold text-ink mb-1.5"
                      >
                        Subject
                      </label>
                      <input
                        type="text"
                        id="contact-subject"
                        name="subject"
                        required
                        placeholder="What's this about?"
                        className="input-field w-full px-4 py-3 rounded-2xl text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-bold text-ink mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        placeholder="Tell me about your project or question..."
                        className="input-field w-full px-4 py-3 rounded-2xl text-sm resize-y"
                      />
                    </div>

                    {status === 'error' && (
                      <div
                        role="alert"
                        className="rounded-2xl badge-accent-soft px-4 py-3 flex items-start gap-2.5 text-sm font-medium"
                      >
                        <AlertCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="btn-accent w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-[15px] font-bold disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                          </>
                        )}
                      </button>
                      <a
                        href={`mailto:${SITE_INFO.email}`}
                        className="text-xs sm:text-sm font-semibold text-primary-dark hover:text-accent transition-colors"
                      >
                        Or email {SITE_INFO.email}
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
