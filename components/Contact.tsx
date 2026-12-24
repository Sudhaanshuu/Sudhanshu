import React from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';
import { SectionBadge } from './OrganicShapes';
import Reveal from './Reveal';

const AVAILABLE_FOR = [
  'Full-time engineering roles',
  'Freelance web builds',
  'Security audits & reviews',
  'Open source collaboration',
];

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative bg-background py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      {/* Dotted trail + floating 3D paper plane decoration */}
      <div
        className="pointer-events-none select-none hidden lg:block absolute right-10 xl:right-20 top-10 w-56 h-36"
        aria-hidden="true"
      >
        <svg viewBox="0 0 240 130" fill="none" className="w-full h-full overflow-visible">
          <path
            d="M4 118 C64 116 108 70 156 54"
            stroke="var(--color-accent)"
            strokeWidth="2.5"
            strokeDasharray="6 8"
            strokeLinecap="round"
            opacity="0.58"
          />
        </svg>
        <picture className="absolute -right-2 -top-4 w-28 animate-float-slow">
          <source srcSet="/images/contact-paper-plane.webp" type="image/webp" />
          <img
            src="/images/contact-paper-plane.png"
            alt=""
            className="w-full h-auto object-contain illustration-blend"
            width={220}
            height={154}
            loading="lazy"
          />
        </picture>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Contact Info Column */}
          <Reveal className="lg:col-span-5">
            <div className="flex items-center justify-between gap-4">
              <SectionBadge
                variant="accent"
                icon={<Send className="w-3.5 h-3.5 text-accent" />}
                className="mb-4"
              >
                Get In Touch
              </SectionBadge>
              <picture className="lg:hidden w-16 sm:w-20 -mt-3 animate-float-slow">
                <source srcSet="/images/contact-paper-plane.webp" type="image/webp" />
                <img
                  src="/images/contact-paper-plane.png"
                  alt=""
                  className="w-full h-auto object-contain illustration-blend"
                  width={120}
                  height={84}
                  loading="lazy"
                />
              </picture>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight leading-[1.12]">
              Let&apos;s <span className="text-accent">Connect</span>
            </h2>

            <p className="mt-3.5 text-[15px] sm:text-base text-muted leading-relaxed max-w-md">
              Have a project in mind, need a security audit, or want to collaborate on something
              exciting? Feel free to reach out!
            </p>

            <div className="mt-7 space-y-3.5">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="surface-card-accent rounded-2xl p-4 flex items-center gap-4 hover:-translate-y-0.5 group"
              >
                <div className="w-11 h-11 rounded-xl surface-icon-chip-coral flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-surface" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-muted">Email</p>
                  <p className="text-sm sm:text-[15px] font-bold text-ink truncate">
                    {SITE_INFO.email}
                  </p>
                </div>
              </a>

              <div className="surface-card rounded-2xl p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl surface-icon-chip-teal flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-surface" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted">Phone</p>
                  <p className="text-sm sm:text-[15px] font-bold text-ink">
                    {SITE_INFO.phone}
                  </p>
                </div>
              </div>

              <div className="surface-card-multi rounded-2xl p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl surface-icon-chip-ink flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-surface" />
                </div>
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

          {/* Right Form Card (retains existing working Formspree endpoint) */}
          <Reveal delayMs={100} className="lg:col-span-7 lg:pt-8">
            <div className="surface-card rounded-[32px] overflow-hidden">
              <div className="h-1.5 w-full cta-accent-bar" aria-hidden="true" />
              <div className="p-6 sm:p-8 lg:p-10">
                <h3 className="text-2xl font-extrabold text-ink tracking-tight">
                  Send a Message
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  I&apos;ll get back to you as soon as possible.
                </p>

                <form
                  action={SITE_INFO.formspreeAction}
                  method="POST"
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
                      placeholder="Tell me about your project or just say hello..."
                      className="input-field w-full px-4 py-3 rounded-2xl text-sm resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="btn-accent w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-[15px] font-bold"
                    >
                      Send Message
                      <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                    </button>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="text-xs sm:text-sm font-semibold text-primary-dark hover:text-accent transition-colors"
                    >
                      Or email {SITE_INFO.email}
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
