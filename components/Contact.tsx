import React, { useState } from "react";
import { BIO } from "../constants";
import { WhatsAppIcon, FacebookIcon } from "./SocialIcons";

const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BIO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const to = BIO.email;
    const emailSubject = encodeURIComponent(
      subject || `Portfolio Contact from ${name || "Visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    setSubmitted(true);
    setTimeout(() => {
      window.location.href = `mailto:${to}?subject=${emailSubject}&body=${body}`;
    }, 400);
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[color:var(--surface-2)] border-t border-[color:var(--border-subtle)] relative"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-indigo-500/5 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Info & Value Prop */}
          <div className="space-y-8" data-aos="fade-up">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.45em] text-[color:var(--accent-on-surface)]">
                Get In Touch
                <span className="h-px w-10 bg-gradient-to-r from-indigo-500 to-transparent" />
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[color:var(--fg-strong)] tracking-tight leading-tight">
                Let&apos;s Build Something{" "}
                <span className="hero-name-gradient">Exceptional</span>.
              </h2>
              <p className="text-[color:var(--fg-muted)] text-base md:text-lg leading-relaxed font-medium">
                I&apos;m actively seeking opportunities as a Full Stack
                Developer. Whether you have an open position, an exciting
                project in mind, or just want to connect — feel free to drop a
                message!
              </p>
            </div>

            {/* Contact Details Cards */}
            <div className="space-y-4">
              {/* Email Card with Copy Button */}
              <div className="surface-card p-5 rounded-2xl flex items-center justify-between gap-4 transition-all duration-300 hover:border-[color:var(--border-strong)]">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="h-12 w-12 rounded-xl badge-indigo flex items-center justify-center shrink-0">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--fg-muted)]">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${BIO.email}`}
                      className="text-sm sm:text-base font-bold text-[color:var(--fg-strong)] hover:text-[color:var(--accent-on-surface)] transition-colors truncate block"
                    >
                      {BIO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg glass border border-[color:var(--border-subtle)] text-xs font-bold text-[color:var(--fg-strong)] hover:border-[color:var(--border-strong)] transition-all shrink-0 cursor-pointer flex items-center gap-1.5"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span className="text-emerald-500">Copied!</span>
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* WhatsApp Card */}
              <div className="surface-card p-5 rounded-2xl flex items-center justify-between gap-4 transition-all duration-300 hover:border-[color:var(--border-strong)]">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="h-12 w-12 rounded-xl status-pill-emerald flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--fg-muted)]">
                      WhatsApp
                    </p>
                    <a
                      href={BIO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-bold text-[color:var(--fg-strong)] hover:text-emerald-500 transition-colors truncate block"
                    >
                      {BIO.whatsapp}
                    </a>
                  </div>
                </div>

                <a
                  href={BIO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg status-pill-emerald text-xs font-bold hover:opacity-90 transition-all shrink-0 inline-flex items-center gap-1.5"
                  title="Chat on WhatsApp"
                >
                  <span>Chat</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>

              {/* Location Card */}
              <div className="surface-card p-5 rounded-2xl flex items-center gap-4 transition-all duration-300 hover:border-[color:var(--border-strong)]">
                <div className="h-12 w-12 rounded-xl badge-purple flex items-center justify-center shrink-0">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--fg-muted)]">
                    Location &amp; Availability
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[color:var(--fg-strong)]">
                    {BIO.location}{" "}
                    <span className="text-xs font-medium text-[color:var(--fg-muted)]">
                      (Remote &amp; Relocation)
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[color:var(--fg-muted)] mb-3">
                  Professional Profiles
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={BIO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl surface-card hover:border-[color:var(--border-strong)] transition-all inline-flex items-center gap-2 text-xs font-bold text-[color:var(--fg-strong)]"
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                      className="w-3.5 h-3.5 invert"
                      alt="GitHub"
                    />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={BIO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl surface-card hover:border-[color:var(--border-strong)] transition-all inline-flex items-center gap-2 text-xs font-bold text-[color:var(--fg-strong)]"
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                      className="w-3.5 h-3.5"
                      alt="LinkedIn"
                    />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={BIO.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl surface-card hover:border-[color:var(--border-strong)] transition-all inline-flex items-center gap-2 text-xs font-bold text-[color:var(--fg-strong)]"
                  >
                    <FacebookIcon className="w-3.5 h-3.5" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={BIO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl surface-card hover:border-[color:var(--border-strong)] transition-all inline-flex items-center gap-2 text-xs font-bold text-[color:var(--fg-strong)]"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full status-pill-emerald text-xs font-bold">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Responds within 24h</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div
            className="surface-card p-6 sm:p-8 rounded-3xl relative"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            <h3 className="text-xl font-bold text-[color:var(--fg-strong)] mb-6">
              Send Me a Direct Message
            </h3>

            {submitted && (
              <div className="mb-6 p-4 rounded-2xl status-pill-emerald text-xs sm:text-sm font-semibold flex items-center gap-2 animate-fade-in">
                <span>✓</span>
                <span>
                  Opening your email client to send your message. Thank you for
                  reaching out!
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-bold text-[color:var(--fg-strong)] block"
                  >
                    Your Name <span className="text-indigo-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full px-4 py-3 rounded-xl themed-input text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-bold text-[color:var(--fg-strong)] block"
                  >
                    Your Email <span className="text-indigo-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl themed-input text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="text-xs font-bold text-[color:var(--fg-strong)] block"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Job Opportunity / Project Inquiry"
                  className="w-full px-4 py-3 rounded-xl themed-input text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-bold text-[color:var(--fg-strong)] block"
                >
                  Message <span className="text-indigo-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, team, or opportunity..."
                  className="w-full px-4 py-3 rounded-xl themed-input text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white keep-on-gradient font-bold text-xs uppercase tracking-widest hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Send Message</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
