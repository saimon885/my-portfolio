import React, { useState, useEffect } from "react";
import { RESUME_PREVIEW_URL } from "../constants";

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const existing = document.documentElement.dataset.theme;
    return existing === "light" ? "light" : "dark";
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  const menuItems = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#work" },
    { label: "Contact", href: "#contact" },
  ];

  const handleResume = (e?: React.MouseEvent) => {
    e?.preventDefault();
    // Only open the PDF preview (no Drive "view" page, no download trigger)
    window.open(RESUME_PREVIEW_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 py-6`}
    >
      <div
        className={`max-w-6xl mx-auto flex items-center transition-all duration-700 ${
          scrolled
            ? "glass py-3 px-8 rounded-full shadow-2xl shadow-indigo-500/5"
            : "py-4 px-4"
        }`}
      >
        <a href="#home" className="group flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center font-black text-white group-hover:rotate-[15deg] transition-all duration-500 shadow-lg shadow-indigo-600/20">
            S
          </div>
          <span className="text-xl font-black tracking-tighter text-[color:var(--fg-strong)]">
            Saimon<span className="text-indigo-500">.dev</span>
          </span>
        </a>

        <div className="hidden lg:flex flex-1 justify-center px-6">
          <div className="flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-[color:var(--fg-strong)] transition-all hover:translate-y-[-2px]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleResume}
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--accent-on-surface)] hover:opacity-90 transition-colors flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
              Resume
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 ml-auto">
          <button
            type="button"
            onClick={toggleTheme}
            className="hidden lg:inline-flex h-10 w-10 items-center justify-center rounded-2xl glass border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
            aria-label="Toggle theme"
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-slate-200"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364-1.414 1.414M7.05 16.95l-1.414 1.414m12.728 0-1.414-1.414M7.05 7.05 5.636 5.636"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-slate-800"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8Z"
                />
              </svg>
            )}
          </button>

          <a
            href="#contact"
            className="hidden lg:inline-flex px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-[11px] font-black uppercase tracking-widest hover:from-indigo-500 hover:to-violet-500 transition-all shadow-2xl shadow-indigo-600/25 ring-1 ring-indigo-500/20"
          >
            Hire Me
          </a>

          {/* Mobile theme toggle (before menu button) */}
          <button
            type="button"
            onClick={toggleTheme}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-2xl glass border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
            aria-label="Toggle theme"
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-slate-200"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364-1.414 1.414M7.05 16.95l-1.414 1.414m12.728 0-1.414-1.414M7.05 7.05 5.636 5.636"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-slate-800"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8Z"
                />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="lg:hidden p-2 rounded-xl glass border border-[color:var(--chip-border)] bg-[color:var(--chip-bg)] hover:bg-white/10 transition-all"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-6 bg-[color:var(--fg-strong)] transition-all ${open ? "rotate-45 translate-y-1.5" : ""}`}
            ></span>
            <span
              className={`block h-0.5 w-6 bg-[color:var(--fg-strong)] my-1 transition-all ${open ? "opacity-0" : ""}`}
            ></span>
            <span
              className={`block h-0.5 w-6 bg-[color:var(--fg-strong)] transition-all ${open ? "-rotate-45 -translate-y-1.5" : ""}`}
            ></span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="lg:hidden">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mt-4 rounded-3xl bg-[color:var(--surface-2)] backdrop-blur-xl border border-[color:var(--glass-border)] shadow-2xl shadow-indigo-600/10 overflow-hidden">
              <div className="px-6 py-6 flex flex-col gap-4">
                {menuItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-sm font-black uppercase tracking-widest text-[color:var(--fg-strong)]/90 hover:text-[color:var(--fg-strong)] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    handleResume();
                    setOpen(false);
                  }}
                  className="text-left text-sm font-bold uppercase tracking-widest text-[color:var(--accent-on-surface)] hover:opacity-90 transition-colors"
                >
                  Resume
                </button>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-black uppercase tracking-widest hover:from-indigo-500 hover:to-violet-500 transition-all shadow-2xl shadow-indigo-600/20 ring-1 ring-indigo-500/20"
                >
                  Hire Me
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </nav>
  );
};

export default Navbar;
