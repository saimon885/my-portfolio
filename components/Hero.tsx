import React from "react";
import {
  BIO,
  HERO_TECH_LEFT,
  HERO_TECH_RIGHT,
  CV_DOWNLOAD_URL,
  CV_VIEW_URL,
  type HeroTech,
} from "../constants";

const Hero: React.FC = () => {
  const handleDownloadCv = () => {
    const a = document.createElement("a");
    a.href = CV_DOWNLOAD_URL;
    a.rel = "noopener";
    a.download = "CV.pdf";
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
      className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-white/12 via-white/6 to-transparent hero-float"
      style={{
        animationDelay: `${i * 140}ms`,
        animationDuration: `${4200 + i * 260}ms`,
      }}
      data-side={side}
    >
      <div className="h-16 w-16 rounded-2xl glass border border-white/10 bg-white/5 flex items-center justify-center shadow-2xl shadow-indigo-600/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-indigo-500/30 overflow-hidden">
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-indigo-500/10 via-fuchsia-500/10 to-cyan-500/10" />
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
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 opacity-0 translate-x-0 group-hover:opacity-100 transition-all duration-300 ${
          side === "left"
            ? "left-[calc(100%+12px)] group-hover:translate-x-1"
            : "right-[calc(100%+12px)] group-hover:-translate-x-1"
        }`}
        aria-hidden="true"
      >
        <div className="whitespace-nowrap rounded-xl px-3 py-2 text-[11px] font-black tracking-wide text-white glass border border-white/10 bg-white/5 shadow-2xl shadow-indigo-600/10">
          {item.name}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 overflow-hidden mesh-gradient"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full bg-indigo-500/[0.04] blur-[120px]" />
        <div className="absolute -bottom-32 left-[-120px] h-[520px] w-[520px] rounded-full bg-fuchsia-500/[0.035] blur-[140px]" />
        <div className="absolute -bottom-40 right-[-160px] h-[520px] w-[520px] rounded-full bg-cyan-500/[0.03] blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative">
        <div className="grid lg:grid-cols-[88px_1fr_88px] gap-8 items-center">
          <div className="flex lg:flex-col flex-row items-center justify-center gap-4 order-2 lg:order-1 overflow-visible relative">
            <span className="hidden lg:block absolute -top-8 left-1/2 -translate-x-1/2 text-[9px] font-black uppercase tracking-[0.35em] text-indigo-400/90 whitespace-nowrap">
              Frontend
            </span>
            {HERO_TECH_LEFT.map((item, i) => (
              <TechIcon key={item.name} item={item} i={i} side="left" />
            ))}
          </div>

          <div className="text-center space-y-8 animate-fade-in opacity-100 transition-all duration-1000 order-1 lg:order-2 relative z-30">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass border border-white/10 bg-white/5 text-indigo-400 text-[10px] font-black uppercase tracking-[0.35em] drop-shadow-sm">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              <span className="font-extrabold">{BIO.role}</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
                <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                  {BIO.name}
                </span>
              </h1>
              <p className="text-base md:text-lg font-bold text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Crafting{" "}
                <span className="text-violet-300 font-extrabold">
                  digital experiences
                </span>{" "}
                with modern web technologies
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {[
                {
                  label: "Clean Code",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 9l-3 3 3 3M16 9l3 3-3 3"
                      />
                    </svg>
                  ),
                },
                {
                  label: "Innovative Solutions",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 2a7 7 0 00-4 12.7V17a1 1 0 001 1h6a1 1 0 001-1v-2.3A7 7 0 0012 2z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 21h6"
                      />
                    </svg>
                  ),
                },
                {
                  label: "Production Ready",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M20 6 9 17l-5-5"
                      />
                    </svg>
                  ),
                },
              ].map((c) => (
                <span
                  key={c.label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[color:var(--chip-border)] bg-[color:var(--chip-bg)] text-[11px] font-extrabold text-[color:var(--chip-text)]"
                >
                  <span className="text-indigo-300">{c.icon}</span>
                  {c.label}
                </span>
              ))}
            </div>

            <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
              {BIO.tagline}. {BIO.description}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href={CV_VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDownloadCv}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-black hover:from-indigo-500 hover:to-violet-500 transition-all shadow-2xl shadow-indigo-600/25 inline-flex items-center gap-3 group cursor-pointer"
              >
                Download CV
                <svg
                  className="w-5 h-5 group-hover:translate-y-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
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
                className="px-8 py-4 rounded-2xl glass border border-violet-500/30 bg-white/5 text-white font-black hover:border-violet-400/50 hover:bg-white/10 transition-all shadow-xl shadow-violet-600/10 inline-flex items-center gap-3 group"
              >
                Get In Touch
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 7h8m0 0v8m0-8L10 18l-4-4-6 6"
                  />
                </svg>
              </a>
            </div>

            <div className="flex items-center justify-center gap-4 pt-2">
              <a
                href={BIO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 w-11 rounded-2xl glass border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all"
                aria-label="GitHub"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                  className="w-6 h-6 invert"
                  alt="Github"
                />
              </a>
              <a
                href={BIO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 w-11 rounded-2xl glass border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all"
                aria-label="LinkedIn"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                  className="w-6 h-6"
                  alt="LinkedIn"
                />
              </a>
            </div>
          </div>

          <div className="flex lg:flex-col flex-row items-center justify-center gap-4 order-3 relative z-20">
            <span className="hidden lg:block absolute -top-8 left-1/2 -translate-x-1/2 text-[9px] font-black uppercase tracking-[0.35em] text-fuchsia-400/90 whitespace-nowrap">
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
