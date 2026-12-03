import React, { useState, useEffect } from "react";
import { RESUME_PREVIEW_URL } from "../constants";

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [open, setOpen] = useState(false);

  const getSystemTheme = (): "dark" | "light" => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches
    ) {
      return "light";
    }
    return "dark";
  };

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.dataset.theme === "light"
        ? "light"
        : "dark";
    }
    return "dark";
  });

  const applyTheme = (
    resolvedTheme: "dark" | "light",
    metaContent: "light" | "dark" | "light dark",
  ) => {
    setTheme(resolvedTheme);
    document.documentElement.dataset.theme = resolvedTheme;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", metaContent);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100))
          : 0,
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sectionIds = ["home", "about", "work", "skills", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Sync with OS theme changes (when no override stored) and cross-tab changes
  useEffect(() => {
    const mq =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: light)");

    const handleSystemChange = () => {
      try {
        const stored = localStorage.getItem("color-scheme");
        if (!stored) {
          const sys = getSystemTheme();
          applyTheme(sys, "light dark");
        }
      } catch {
        // Ignore storage restrictions
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme" || e.key === "theme") {
        if (e.newValue === "light" || e.newValue === "dark") {
          applyTheme(e.newValue, e.newValue);
        } else {
          applyTheme(getSystemTheme(), "light dark");
        }
      }
    };

    if (mq && mq.addEventListener) {
      mq.addEventListener("change", handleSystemChange);
    }
    window.addEventListener("storage", handleStorage);

    return () => {
      if (mq && mq.removeEventListener) {
        mq.removeEventListener("change", handleSystemChange);
      }
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggleTheme = () => {
    const target: "dark" | "light" = theme === "dark" ? "light" : "dark";
    const system = getSystemTheme();

    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
        localStorage.removeItem("theme");
        applyTheme(target, "light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        localStorage.setItem("theme", target);
        applyTheme(target, target);
      }
    } catch {
      applyTheme(target, target);
    }
  };

  const menuItems = [
    { id: "about", label: "About", href: "#about" },
    { id: "work", label: "Projects", href: "#work" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "contact", label: "Contact", href: "#contact" },
  ];

  const handleResume = (e?: React.MouseEvent) => {
    e?.preventDefault();
    window.open(RESUME_PREVIEW_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 right-0 z-[120] h-[2.5px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-4 sm:px-6 py-3.5 sm:py-4">
        <div
          className={`max-w-6xl mx-auto flex items-center transition-all duration-500 ${
            scrolled
              ? "surface-card py-2.5 px-5 sm:px-7 rounded-full shadow-xl"
              : "py-2 px-2"
          }`}
        >
          <a href="#home" className="group flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 border  rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center font-black text-white keep-on-gradient group-hover:rotate-[12deg] transition-all duration-300 shadow-lg shadow-indigo-600/25">
              <img
                className="rounded-full"
                src="/assets/profile.png"
                alt="Profile"
              />
            </div>
            <span className="text-xl font-black tracking-tighter text-[color:var(--fg-strong)]">
              Saimon<span className="text-indigo-500">.dev</span>
            </span>
          </a>

          <div className="hidden lg:flex flex-1 justify-center px-6">
            <div className="flex items-center gap-7">
              {menuItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`relative text-[11px] font-bold uppercase tracking-[0.2em] transition-all py-1 ${
                      isActive
                        ? "text-[color:var(--accent-on-surface)]"
                        : "text-[color:var(--fg-muted)] hover:text-[color:var(--fg-strong)]"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-300 ${
                        isActive ? "w-full opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                  </a>
                );
              })}
              <button
                type="button"
                onClick={handleResume}
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--accent-on-surface)] hover:opacity-85 transition-opacity flex items-center gap-2 cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                Resume
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Theme Toggle Pill */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === "dark"}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="inline-flex h-9 px-3 items-center justify-center gap-1.5 rounded-xl glass border border-[color:var(--border-subtle)] hover:border-[color:var(--border-strong)] transition-all cursor-pointer text-[color:var(--fg-strong)]"
            >
              {theme === "dark" ? (
                <>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-amber-300"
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
                  <span className="hidden sm:inline text-[10px] font-black uppercase tracking-widest">
                    Light
                  </span>
                </>
              ) : (
                <>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-indigo-600"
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
                  <span className="hidden sm:inline text-[10px] font-black uppercase tracking-widest">
                    Dark
                  </span>
                </>
              )}
            </button>

            <a
              href="#contact"
              className="hidden lg:inline-flex px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white keep-on-gradient text-[11px] font-bold uppercase tracking-wider hover:from-indigo-500 hover:to-violet-500 transition-all shadow-md shadow-indigo-600/20"
            >
              Hire Me
            </a>

            <button
              type="button"
              className="lg:hidden p-2.5 rounded-xl glass border border-[color:var(--border-subtle)] hover:border-[color:var(--border-strong)] transition-all cursor-pointer"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span
                className={`block h-0.5 w-5 bg-[color:var(--fg-strong)] transition-all ${open ? "rotate-45 translate-y-1.5" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-[color:var(--fg-strong)] my-1 transition-all ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-[color:var(--fg-strong)] transition-all ${open ? "-rotate-45 -translate-y-1.5" : ""}`}
              />
            </button>
          </div>
        </div>

        {open ? (
          <div className="lg:hidden">
            <div className="max-w-6xl mx-auto">
              <div className="mt-3 rounded-3xl modal-surface overflow-hidden">
                <div className="px-6 py-6 flex flex-col gap-4">
                  {menuItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`text-sm font-black uppercase tracking-widest transition-colors ${
                        activeSection === item.id
                          ? "text-[color:var(--accent-on-surface)]"
                          : "text-[color:var(--fg-strong)] hover:text-[color:var(--accent-on-surface)]"
                      }`}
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
                    className="text-left text-sm font-bold uppercase tracking-widest text-[color:var(--accent-on-surface)] hover:opacity-90 transition-colors cursor-pointer"
                  >
                    Resume
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white keep-on-gradient text-xs font-bold uppercase tracking-wider hover:from-indigo-500 hover:to-violet-500 transition-all shadow-md shadow-indigo-600/20"
                  >
                    Hire Me
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </nav>
    </>
  );
};

export default Navbar;
