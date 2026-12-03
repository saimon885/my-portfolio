import React from "react";
import profileImg from "../assets/sssss.png";
import { BIO, EDUCATION_LIST, CV_VIEW_URL, CV_DOWNLOAD_URL } from "../constants";
import { WhatsAppIcon, FacebookIcon } from "./SocialIcons";

const About: React.FC = () => {
  const handleDownloadCv = () => {
    const a = document.createElement("a");
    a.href = CV_DOWNLOAD_URL;
    a.rel = "noopener";
    a.download = "Saimon_Hossain_CV.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <section
      id="about"
      className="py-24 md:py-32 max-w-6xl mx-auto px-6 relative"
      data-aos="fade-up"
      data-aos-duration="800"
    >
      {/* Section Header */}
      <div className="mb-14 max-w-2xl">
        <span className="inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.4em] text-[color:var(--accent-on-surface)]">
          About Me
          <span className="h-px w-10 bg-gradient-to-r from-indigo-500 to-transparent" />
        </span>
        <h2 className="mt-3 text-3xl sm:text-4xl md:text-[2.75rem] font-black text-[color:var(--fg-strong)] tracking-tight leading-[1.15]">
          Developer focused on clean architecture &amp;{" "}
          <span className="hero-name-gradient">reliable products</span>.
        </h2>
      </div>

      <div className="grid lg:grid-cols-[360px_1fr] gap-10 lg:gap-14 items-start">
        {/* Left Column: Clean Executive Portrait Card */}
        <div
          className="lg:sticky lg:top-28 w-full max-w-sm mx-auto lg:mx-0"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="surface-card rounded-3xl overflow-hidden transition-all duration-300">
            {/* Portrait Image */}
            <div className="relative aspect-[5/4] w-full overflow-hidden bg-slate-900">
              <img
                src={profileImg}
                alt={BIO.name}
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                loading="lazy"
              />
            </div>

            {/* Clean Profile Metadata Below Image */}
            <div className="p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold text-[color:var(--fg-strong)] tracking-tight">
                    {BIO.name}
                  </h3>
                  <p className="text-xs font-semibold text-[color:var(--accent-on-surface)] mt-0.5">
                    {BIO.role}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full status-pill-emerald text-[10px] font-bold shrink-0">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Available
                </span>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-[color:var(--border-subtle)] text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[color:var(--fg-muted)] font-medium">
                    Location
                  </span>
                  <span className="font-semibold text-[color:var(--fg-strong)]">
                    {BIO.location}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[color:var(--fg-muted)] font-medium">
                    Core Stack
                  </span>
                  <span className="font-semibold text-[color:var(--fg-strong)]">
                    Next.js &middot; MERN &middot; PostgreSQL
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[color:var(--fg-muted)] font-medium">
                    Experience
                  </span>
                  <span className="font-semibold text-[color:var(--fg-strong)]">
                    {BIO.stats.experience} &middot; {BIO.stats.projects}{" "}
                    Projects
                  </span>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <a
                  href={CV_VIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleDownloadCv}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white keep-on-gradient font-bold text-xs text-center hover:from-indigo-500 hover:to-violet-500 transition-all shadow-md shadow-indigo-600/20 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Download CV</span>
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
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                </a>

                <div className="flex items-center justify-between pt-2 border-t border-[color:var(--border-subtle)]">
                  <span className="text-[11px] font-semibold text-[color:var(--fg-muted)]">
                    Connect
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={BIO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-8 w-8 rounded-lg glass border border-[color:var(--border-subtle)] hover:border-[color:var(--border-strong)] flex items-center justify-center transition-all"
                      title="GitHub"
                      aria-label="GitHub"
                    >
                      <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                        className="w-3.5 h-3.5 invert"
                        alt="GitHub"
                      />
                    </a>
                    <a
                      href={BIO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-8 w-8 rounded-lg glass border border-[color:var(--border-subtle)] hover:border-[color:var(--border-strong)] flex items-center justify-center transition-all"
                      title="LinkedIn"
                      aria-label="LinkedIn"
                    >
                      <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                        className="w-3.5 h-3.5"
                        alt="LinkedIn"
                      />
                    </a>
                    <a
                      href={BIO.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-8 w-8 rounded-lg glass border border-[color:var(--border-subtle)] hover:border-[color:var(--border-strong)] flex items-center justify-center transition-all"
                      title="Facebook"
                      aria-label="Facebook"
                    >
                      <FacebookIcon className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={BIO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-8 w-8 rounded-lg glass border border-[color:var(--border-subtle)] hover:border-[color:var(--border-strong)] flex items-center justify-center transition-all"
                      title={`WhatsApp: ${BIO.whatsapp}`}
                      aria-label="WhatsApp"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Clean, Scannable Narrative + Focus + Education */}
        <div className="space-y-10" data-aos="fade-up" data-aos-delay="150">
          {/* Concise Bio */}
          <div className="space-y-4 text-[color:var(--fg)] text-base leading-relaxed font-normal">
            <p>
              I&apos;m{" "}
              <strong className="font-bold text-[color:var(--fg-strong)]">
                {BIO.name}
              </strong>
              , a Full Stack Developer from {BIO.location}. I design and build
              modern web applications that pair responsive, accessible
              interfaces with secure, well-structured backend systems.
            </p>
            <p className="text-[color:var(--fg-muted)]">
              Working across{" "}
              <span className="text-[color:var(--fg-strong)] font-semibold">
                React, Next.js, TypeScript, Node.js, Express, MongoDB, and
                PostgreSQL (Prisma)
              </span>
              , I take products from data modeling and REST API authentication
              through to production deployment—prioritizing clean code,
              maintainability, and real-world usability.
            </p>
          </div>

          {/* Two Simple Core Specialization Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="surface-card p-5 rounded-2xl space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg badge-indigo flex items-center justify-center shrink-0">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
                    />
                  </svg>
                </span>
                <h3 className="text-sm font-bold text-[color:var(--fg-strong)]">
                  Frontend Engineering
                </h3>
              </div>
              <p className="text-xs text-[color:var(--fg-muted)] leading-relaxed">
                Modular React &amp; Next.js applications with TypeScript,
                Tailwind CSS, clean state management, and responsive layouts.
              </p>
            </div>

            <div className="surface-card p-5 rounded-2xl space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg badge-purple flex items-center justify-center shrink-0">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                    />
                  </svg>
                </span>
                <h3 className="text-sm font-bold text-[color:var(--fg-strong)]">
                  Backend &amp; Databases
                </h3>
              </div>
              <p className="text-xs text-[color:var(--fg-muted)] leading-relaxed">
                RESTful APIs in Node.js &amp; Express with JWT/RBAC security,
                backed by MongoDB or PostgreSQL with Prisma ORM.
              </p>
            </div>
          </div>

          {/* Minimal, Clean Education & Training Timeline */}
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-[color:var(--border-subtle)] pb-3">
              <h3 className="text-xs font-black uppercase tracking-[0.25em] text-[color:var(--fg-strong)]">
                Education &amp; Training
              </h3>
              <span className="text-xs font-semibold text-[color:var(--fg-muted)]">
                2021 — Present
              </span>
            </div>

            <div className="relative space-y-5">
              {/* Thin Vertical Timeline Connector */}
              <div
                className="absolute left-[22px] top-4 bottom-4 w-px -translate-x-1/2 bg-[color:var(--border-subtle)]"
                aria-hidden="true"
              />

              {EDUCATION_LIST.map((item) => (
                <div
                  key={item.title}
                  className="relative flex items-start gap-5 group"
                >
                  {/* Rounded-Square Icon Node matching clean timeline style */}
                  <div className="relative z-10 shrink-0 pt-1">
                    <div className="h-11 w-11 rounded-2xl bg-[color:var(--timeline-node-bg)] border border-[color:var(--border-subtle)] shadow-sm flex items-center justify-center text-[color:var(--timeline-icon)] group-hover:border-[color:var(--border-strong)] transition-all duration-300">
                      {item.icon === "briefcase" ? (
                        <svg
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                          <rect width="20" height="14" x="2" y="6" rx="2" />
                        </svg>
                      ) : (
                        <svg
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                          <path d="M22 10v6" />
                          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                        </svg>
                      )}
                    </div>
                  </div>

                  {/* Education Card */}
                  <div className="surface-card flex-1 rounded-2xl p-5 transition-all duration-300 group-hover:border-[color:var(--border-strong)]">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-[color:var(--fg-strong)]">
                          {item.title}
                        </h4>
                        <p className="text-xs font-semibold text-[color:var(--accent-on-surface)] mt-0.5">
                          {item.label} &middot;{" "}
                          <span className="text-[color:var(--fg-muted)] font-medium">
                            {item.meta}
                          </span>
                        </p>
                      </div>
                      <span className="inline-flex self-start sm:self-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider badge-indigo shrink-0">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs sm:text-sm text-[color:var(--fg-muted)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
