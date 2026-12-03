import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { WhatsAppIcon, FacebookIcon } from "./components/SocialIcons";
import { BIO } from "./constants";

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 750);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 80,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <div className="min-h-screen relative">
      {/* Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-[color:var(--bg)]">
          <div className="relative flex flex-col items-center justify-center gap-7">
            <div className="relative h-24 w-24">
              <span className="absolute inset-0 rounded-full border-2 border-indigo-400/30 animate-ping" />
              <span className="absolute inset-2 rounded-full border-2 border-indigo-500/40 animate-spin" />
              <span className="absolute inset-4 rounded-full border-2 border-violet-400/30 animate-spin [animation-duration:3s]" />

              <div className="keep-on-gradient absolute inset-5 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 text-white text-2xl font-black shadow-lg shadow-indigo-500/30">
                S
              </div>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <h2 className="text-[color:var(--fg-strong)] text-xl font-black tracking-wide">
                {BIO.name}
              </h2>
              <p className="text-[color:var(--fg-muted)] text-xs font-semibold uppercase tracking-[0.25em]">
                {BIO.role}
              </p>
            </div>

            <div className="w-56 h-1.5 rounded-full bg-[color:var(--progress-track)] overflow-hidden">
              <div className="h-full w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 animate-[loading_1.2s_linear_infinite]" />
            </div>
          </div>

          <style>
            {`
              @keyframes loading {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(100%); }
              }
            `}
          </style>
        </div>
      )}

      {/* Main Navigation */}
      <Navbar />

      <main className={isLoading ? "pointer-events-none opacity-70" : ""}>
        {/* Hero Section */}
        <Hero />

        {/* Customized & Updated About Me Section */}
        <About />

        {/* Projects Section */}
        <div data-aos="fade-up" data-aos-delay="100">
          <Projects />
        </div>

        {/* Skills Section */}
        <div data-aos="fade-up" data-aos-delay="100">
          <Skills />
        </div>

        {/* Contact Section */}
        <div data-aos="fade-up" data-aos-delay="100">
          <Contact />
        </div>
      </main>

      {/* Enhanced Footer */}
      <footer className="pt-14 pb-8 bg-[color:var(--surface-1)] border-t border-[color:var(--border-subtle)] relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-8 lg:gap-10 mb-10">
            <div className="lg:col-span-2 space-y-5">
              <a href="#home" className="inline-flex items-center gap-2.5 group">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center font-black text-white keep-on-gradient text-sm shadow-md shadow-indigo-600/25">
                  S
                </div>
                <span className="text-2xl font-black text-[color:var(--fg-strong)]">
                  Saimon<span className="text-indigo-500">.dev</span>
                </span>
              </a>
              <p className="text-[color:var(--fg-muted)] text-sm max-w-sm leading-relaxed font-medium">
                Full Stack Developer crafting secure, scalable web applications
                from frontend to backend. Focused on clean architecture,
                performance, and user-centered solutions.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={BIO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl surface-card flex items-center justify-center hover:border-[color:var(--border-strong)] transition-all"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                    className="w-4 h-4 invert"
                    alt="GitHub"
                  />
                </a>
                <a
                  href={BIO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl surface-card flex items-center justify-center hover:border-[color:var(--border-strong)] transition-all"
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
                  className="w-9 h-9 rounded-xl surface-card flex items-center justify-center hover:border-[color:var(--border-strong)] transition-all"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={BIO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl surface-card flex items-center justify-center hover:border-[color:var(--border-strong)] transition-all"
                  aria-label="WhatsApp"
                  title={`WhatsApp: ${BIO.whatsapp}`}
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${BIO.email}`}
                  className="w-9 h-9 rounded-xl surface-card flex items-center justify-center hover:border-[color:var(--border-strong)] transition-all text-[color:var(--fg-strong)]"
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

            <div>
              <h4 className="text-[11px] font-black text-[color:var(--fg-strong)] uppercase tracking-[0.3em] mb-5">
                Quick Navigation
              </h4>
              <ul className="space-y-3 text-sm font-semibold">
                <li>
                  <a
                    href="#home"
                    className="text-[color:var(--fg-muted)] hover:text-[color:var(--accent-on-surface)] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-[color:var(--fg-muted)] hover:text-[color:var(--accent-on-surface)] transition-colors"
                  >
                    About Me
                  </a>
                </li>
                <li>
                  <a
                    href="#work"
                    className="text-[color:var(--fg-muted)] hover:text-[color:var(--accent-on-surface)] transition-colors"
                  >
                    Featured Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#skills"
                    className="text-[color:var(--fg-muted)] hover:text-[color:var(--accent-on-surface)] transition-colors"
                  >
                    Skills &amp; Tech
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-[color:var(--fg-muted)] hover:text-[color:var(--accent-on-surface)] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-black text-[color:var(--fg-strong)] uppercase tracking-[0.3em] mb-5">
                Direct Contact
              </h4>
              <p className="text-sm text-[color:var(--fg-muted)] mb-1.5 font-medium">
                {BIO.email}
              </p>
              <p className="text-sm text-[color:var(--fg-muted)] mb-1.5 font-medium">
                <a
                  href={BIO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-500 transition-colors"
                >
                  WhatsApp: {BIO.whatsapp}
                </a>
              </p>
              <p className="text-xs text-[color:var(--fg-muted)] mb-5 font-medium opacity-80">
                {BIO.location}
              </p>
              <a
                href={`mailto:${BIO.email}`}
                className="inline-flex items-center gap-2 text-[color:var(--accent-on-surface)] font-bold text-xs uppercase tracking-wider hover:opacity-80 transition-opacity group"
              >
                <span>Start a conversation</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-[color:var(--border-subtle)] flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-[11px] font-bold text-[color:var(--fg-muted)] tracking-wide">
              &copy; {new Date().getFullYear()} {BIO.name}. All rights reserved.
            </span>
            <div className="flex gap-6 text-[11px] font-bold text-[color:var(--fg-muted)]">
              <a
                href="#home"
                className="hover:text-[color:var(--accent-on-surface)] transition-colors"
              >
                Back to Top &uarr;
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
