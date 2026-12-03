import React from "react";
import {
  BIO,
  HERO_TECH_LEFT,
  HERO_TECH_RIGHT,
  CV_DOWNLOAD_URL,
  CV_VIEW_URL,
  type HeroTech,
} from "../constants";
import { WhatsAppIcon, FacebookIcon } from "./SocialIcons";

const Hero: React.FC = () => {
  const handleDownloadCv = () => {
    const a = document.createElement("a");
    a.href = CV_DOWNLOAD_URL;
    a.rel = "noopener";
    a.download = "Saimon_Hossain_CV.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const TechIcon = ({
    item,
    i,
    side,
  }: {
    item: HeroTech;
    i: number;
    side: "left" | "right";
  }) => (
    <div
      className="group relative rounded-2xl hero-float"
      style={{
        animationDelay: `${i * 140}ms`,
        animationDuration: `${4200 + i * 260}ms`,
      }}
      data-side={side}
    >
      <div className="h-16 w-16 rounded-2xl surface-card flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[color:var(--border-strong)] overflow-hidden relative">
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-cyan-500/10" />
        {item.name === "Express.js" ? (
          <div className="skill-icon-express-wrap relative z-10 flex h-8 w-8 items-center justify-center">
            <img
              src={item.icon}
              alt={item.name}
              className="skill-icon-express h-7 w-7 object-contain"
              loading="eager"
            />
          </div>
        ) : (
          <img
            src={item.icon}
            alt={item.name}
            className={`relative z-10 h-8 w-8 block object-contain ${
              item.name === "Next.js" ? "skill-icon-invert-light" : ""
            }`}
            loading="eager"
          />
        )}
      </div>

      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 opacity-0 translate-x-0 group-hover:opacity-100 transition-all duration-300 z-40 ${
          side === "left"
            ? "left-[calc(100%+12px)] group-hover:translate-x-1"
            : "right-[calc(100%+12px)] group-hover:-translate-x-1"
        }`}
        aria-hidden="true"
      >
        <div className="whitespace-nowrap rounded-xl px-3 py-1.5 text-[11px] font-bold tracking-wide bg-[color:var(--tooltip-bg)] text-[color:var(--tooltip-text)] keep-on-gradient shadow-xl border border-[color:var(--border-subtle)]">
          {item.name}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="home"
      className="relative min-h-[86vh] flex items-center pt-24 pb-12 overflow-hidden mesh-gradient"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full bg-indigo-500/[0.04] blur-[120px]" />
        <div className="absolute -bottom-32 left-[-120px] h-[520px] w-[520px] rounded-full bg-fuchsia-500/[0.035] blur-[140px]" />
        <div className="absolute -bottom-40 right-[-160px] h-[520px] w-[520px] rounded-full bg-cyan-500/[0.03] blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative">
        <div className="grid lg:grid-cols-[88px_1fr_88px] gap-6 lg:gap-8 items-center">
          {/* Left Stack - Frontend */}
          <div className="flex lg:flex-col flex-row flex-wrap items-center justify-center gap-4 order-2 lg:order-1 overflow-visible relative">
            <span className="hidden lg:block absolute -top-8 left-1/2 -translate-x-1/2 text-[9px] font-black uppercase tracking-[0.35em] text-[color:var(--accent-on-surface)] whitespace-nowrap">
              Frontend
            </span>
            {HERO_TECH_LEFT.map((item, i) => (
              <TechIcon key={item.name} item={item} i={i} side="left" />
            ))}
          </div>

          {/* Center Content */}
          <div className="text-center space-y-6 animate-fade-in opacity-100 transition-all duration-1000 order-1 lg:order-2 relative z-30">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full status-pill-emerald text-[11px] font-bold tracking-wide shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{BIO.status}</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2.5">
              <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-black tracking-tight text-[color:var(--fg-strong)] leading-[1.06]">
                <span>Hi, I&apos;m </span>
                <span className="hero-name-gradient">{BIO.name}</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl font-bold text-[color:var(--accent-on-surface)] tracking-tight uppercase">
                {BIO.role} &middot;
              </p>
            </div>

            {/* Clean Minimal Value Highlights */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-[color:var(--fg-muted)]">
              {["Clean Architecture", "Scalable APIs", "Production Ready"].map(
                (label) => (
                  <span key={label} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    <span>{label}</span>
                  </span>
                ),
              )}
            </div>

            {/* Concise Bio */}
            <p className="text-sm md:text-base text-[color:var(--fg-muted)] max-w-xl mx-auto leading-relaxed font-medium">
              {BIO.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="#work"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white keep-on-gradient text-sm font-bold hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-600/25 inline-flex items-center gap-2 group"
              >
                <span>Explore Projects</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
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
              </a>

              <a
                href={CV_VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDownloadCv}
                className="px-5 py-2.5 rounded-xl surface-card text-[color:var(--fg-strong)] text-sm font-bold hover:border-[color:var(--border-strong)] transition-all inline-flex items-center gap-2 group cursor-pointer"
              >
                <span>Download CV</span>
                <svg
                  className="w-4 h-4 group-hover:translate-y-0.5 transition-transform"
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

              <a
                href="#contact"
                className="px-5 py-2.5 rounded-xl glass border border-[color:var(--badge-indigo-border)] text-[color:var(--accent-on-surface)] text-sm font-bold hover:border-[color:var(--border-strong)] transition-all inline-flex items-center gap-2"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons Bar */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href={BIO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl surface-card flex items-center justify-center hover:border-[color:var(--border-strong)] hover:-translate-y-0.5 transition-all"
                aria-label="GitHub"
                title="GitHub"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                  className="w-4 h-4 invert"
                  alt="Github"
                />
              </a>
              <a
                href={BIO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl surface-card flex items-center justify-center hover:border-[color:var(--border-strong)] hover:-translate-y-0.5 transition-all"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                  className="w-4 h-4"
                  alt="LinkedIn"
                />
              </a>
              <a
                href={BIO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl surface-card flex items-center justify-center hover:border-[color:var(--border-strong)] hover:-translate-y-0.5 transition-all"
                aria-label="Facebook"
                title="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={BIO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl surface-card flex items-center justify-center hover:border-[color:var(--border-strong)] hover:-translate-y-0.5 transition-all"
                aria-label="WhatsApp"
                title={`WhatsApp: ${BIO.whatsapp}`}
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BIO.email}`}
                className="h-10 w-10 rounded-xl surface-card flex items-center justify-center hover:border-[color:var(--border-strong)] hover:-translate-y-0.5 transition-all text-[color:var(--fg-strong)]"
                aria-label="Email"
                title={`Email: ${BIO.email}`}
              >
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
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Stack - Backend */}
          <div className="flex lg:flex-col flex-row flex-wrap items-center justify-center gap-4 order-3 relative z-20">
            <span className="hidden lg:block absolute -top-8 left-1/2 -translate-x-1/2 text-[9px] font-black uppercase tracking-[0.35em] text-[color:var(--accent-on-surface-2)] whitespace-nowrap">
              Backend
            </span>
            {HERO_TECH_RIGHT.map((item, i) => (
              <TechIcon key={item.name} item={item} i={i} side="right" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
