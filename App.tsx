import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { BIO } from "./constants";

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 900,
      offset: 120,
      once: true,
      easing: "ease-out-cubic",
    });

  }, []);

  return (
    <div className="min-h-screen relative">
      {isLoading && (
  <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-black">
    <div className="relative flex flex-col items-center justify-center gap-8">

      <div className="relative h-28 w-28">
        <span className="absolute inset-0 rounded-full border-2 border-cyan-400/30 animate-ping"></span>
        <span className="absolute inset-2 rounded-full border-2 border-indigo-400/40 animate-spin"></span>
        <span className="absolute inset-4 rounded-full border-2 border-violet-400/30 animate-spin [animation-duration:3s]"></span>

        <div className="keep-on-gradient absolute inset-6 flex items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-500 text-white text-2xl font-bold shadow-lg shadow-cyan-500/30">
          S
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        <h2 className="keep-on-gradient text-white text-xl font-bold tracking-wide animate-pulse">
          Loading Portfolio...
        </h2>
        <p className="text-slate-400 text-sm animate-pulse">
          Preparing modules for execution
        </p>
      </div>

      <div className="flex gap-2">
        <span className="h-3 w-3 rounded-full bg-cyan-400 animate-bounce"></span>
        <span className="h-3 w-3 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]"></span>
        <span className="h-3 w-3 rounded-full bg-violet-400 animate-bounce [animation-delay:0.4s]"></span>
      </div>

      <div className="w-64 h-2 rounded-full bg-slate-800 overflow-hidden">
        <div className="h-full w-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 animate-[loading_2s_linear_infinite]" />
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

      <Navbar />
      <main className={isLoading ? "pointer-events-none opacity-70" : ""}>
        <Hero />
        <section
          id="about"
          className="py-20 md:py-32 max-w-7xl mx-auto px-6"
          data-aos="fade-up"
          data-aos-duration="900"
          data-aos-delay="100"
        >
          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-20 items-start">
            <div
              className="lg:sticky lg:top-32"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <div className="relative group flex justify-center lg:block">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[2.25rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative glass rounded-[2.25rem] overflow-hidden border border-white/10">
                  <img
                    src="https://i.ibb.co.com/Csp3sgWm/profile.png"
                    alt={BIO.name}
                    className="w-[280px] max-w-full aspect-[4/3] mx-auto sm:w-[300px] sm:aspect-auto sm:h-[340px] md:w-[280px] md:h-[320px] lg:w-full lg:h-[480px] object-cover object-top transition-transform duration-700 scale-[1.03] group-hover:scale-100"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020617]/35 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            <div className="space-y-10">
              <div
                className="space-y-5"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <span className="inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.45em] text-[color:var(--accent-on-surface)]">
                  About Me
                  <span className="h-px w-10 bg-gradient-to-r from-indigo-400/70 to-transparent" />
                </span>
                <h2 className="text-4xl md:text-5xl font-black text-[color:var(--fg-strong)] tracking-tight leading-tight">
                  Junior MERN Stack Developer
                </h2>
                <p className="text-slate-400 text-base md:text-lg font-medium leading-relaxed max-w-2xl">
                  I’m a MERN Stack Developer focused on building clean,
                  scalable, and user-centric web applications. I work with
                  React, Next.js, Node.js, Express, and MongoDB to deliver
                  responsive UI, secure authentication, and reliable REST APIs.
                  I care about maintainable code, performance, and shipping
                  production-ready features end-to-end.
                </p>
              </div>

              <div
                className="flex flex-col gap-5"
                data-aos="fade-up"
                data-aos-delay="250"
              >
                <div className="glass p-6 rounded-3xl border border-white/10 bg-white/5 flex flex-col gap-2 transition-all duration-500 hover:-translate-y-1 hover:border-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-600/10">
                  <p className="text-[11px] font-black uppercase tracking-[0.35em] text-slate-400 mb-2">
                    What I do
                  </p>
                  <ul className="space-y-2 text-sm font-semibold">
                    {[
                      "Build full-stack MERN applications from concept to deployment",
                      "Design secure REST APIs with JWT authentication",
                      "Create responsive, accessible UI with strong UX",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-3">
                        <span className="about-bull mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-400/80 shadow-[0_0_0_6px_rgba(99,102,241,0.12)]" />
                        <span className="text-slate-300 leading-relaxed">
                          {t}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="glass p-6 rounded-3xl border border-white/10 bg-white/5 flex flex-col gap-2 transition-all duration-500 hover:-translate-y-1 hover:border-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-600/10">
                  <p className="text-[11px] font-black uppercase tracking-[0.35em] text-slate-400 mb-2">
                    Tools I use
                  </p>
                  <ul className="space-y-2 text-sm font-semibold">
                    {[
                      "React / Next.js / Tailwind CSS",
                      "Node.js / Express / MongoDB",
                      "Git / GitHub / Vercel / Firebase",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-3">
                        <span className="about-bull mt-1.5 h-2 w-2 shrink-0 rounded-full bg-violet-400/80 shadow-[0_0_0_6px_rgba(139,92,246,0.12)]" />
                        <span className="text-slate-300 leading-relaxed">
                          {t}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="glass p-6 rounded-3xl border border-white/10 bg-white/5 flex flex-col gap-2 transition-all duration-500 hover:-translate-y-1 hover:border-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-600/10">
                  <p className="text-[11px] font-black uppercase tracking-[0.35em] text-slate-400 mb-2">
                    My focus
                  </p>
                  <ul className="space-y-2 text-sm font-semibold">
                    {[
                      "Clean, readable, maintainable code",
                      "Performance, security, and scalability",
                      "Continuous learning with real-world projects",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-3">
                        <span className="about-bull mt-1.5 h-2 w-2 shrink-0 rounded-full bg-fuchsia-400/80 shadow-[0_0_0_6px_rgba(217,70,239,0.12)]" />
                        <span className="text-slate-300 leading-relaxed">
                          {t}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="glass p-6 rounded-[2rem] border border-white/10 bg-white/5 transition-all duration-500 hover:-translate-y-1 hover:border-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-600/10">
                  <h3 className="text-lg font-extrabold text-[color:var(--fg-strong)] mb-3 tracking-tight">
                    Recent projects
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Built production-ready applications featuring role-based
                    access, secure user flows, and polished interfaces—optimized
                    for usability and performance.
                  </p>
                </div>

                <div className="glass p-6 rounded-[2rem] border border-white/10 bg-white/5 transition-all duration-500 hover:-translate-y-1 hover:border-violet-500/25 hover:shadow-2xl hover:shadow-violet-600/10">
                  <h3 className="text-lg font-extrabold text-[color:var(--fg-strong)] mb-3 tracking-tight">
                    Career goal
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Growing into a strong full-stack engineer by deepening
                    expertise in scalable backend patterns, system design, and
                    modern deployment workflows.
                  </p>
                </div>
              </div>

              <div
                className="space-y-6"
                data-aos="fade-up"
                data-aos-delay="350"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-[color:var(--fg-strong)]">
                      Education
                    </h3>
                    <p className="text-slate-500 text-sm">
                      Strong academic foundation with practical MERN training.
                    </p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.35em] text-slate-400">
                    2021 — Present
                  </span>
                </div>

                <div className="relative pl-2">
                  <div className="absolute left-5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-violet-500/70 via-fuchsia-500/35 to-transparent" />
                  {[
                    {
                      title: "Full Stack MERN Development",
                      label: "Programming Hero",
                      status: "Certified",
                      meta: "2021 — Present",
                      description:
                        "Completed intensive training in React, Node.js, Express, and MongoDB with real project implementation.",
                      icon: "university",
                    },
                    {
                      title: "Diploma in Computer Science",
                      label: "Chandpur Polytechnic Institute",
                      status: "Ongoing",
                      meta: "Diploma in Engineering (4 Year)",
                      description:
                        "Deepening knowledge in software engineering, data structures, algorithms, and system design.",
                      icon: "graduation",
                    },
                    {
                      title: "Secondary School Certificate",
                      label: "Science Background",
                      status: "Completed",
                      meta: "SSC",
                      description:
                        "Built strong analytical and problem-solving skills to support my journey in web development.",
                      icon: "graduation",
                    },
                  ].map((item) => (
                    <div key={item.title} className="relative flex gap-5 pb-6">
                      <div className="relative z-10 pt-1">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-fuchsia-500/20 ring-4 ring-[color:var(--timeline-ring)]">
                          {item.icon === "university" ? (
                            <svg
                              viewBox="0 0 24 24"
                              className="keep-on-gradient h-5 w-5 text-white"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path d="M12 3 1 9l11 6 11-6-11-6Zm0 8.6L4.6 9 12 5.4 19.4 9 12 11.6Z" />
                              <path d="M4 11.5V18h2v-5.4L4 11.5Zm14 1.1V18h2v-6.5l-2 1.1Z" />
                              <path d="M7 13.5V18h10v-4.5H7Z" />
                            </svg>
                          ) : (
                            <svg
                              viewBox="0 0 24 24"
                              className="keep-on-gradient h-5 w-5 text-white"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3Zm0 9.1L4.6 9 12 5.4 19.4 9 12 12.1Z" />
                              <path d="M6 12.8V16c0 2.2 2.7 4 6 4s6-1.8 6-4v-3.2l-6 3.3-6-3.3Z" />
                            </svg>
                          )}
                        </div>
                      </div>

                      <div className="glass w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-5 hover:border-fuchsia-500/30 transition-all">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="text-base sm:text-lg font-bold text-[color:var(--fg-strong)] leading-snug">
                              {item.title}
                            </h4>
                            <p className="text-slate-300 text-sm mt-1 font-semibold">
                              {item.label}
                            </p>
                          </div>
                          <span className="edu-status-pill">{item.status}</span>
                        </div>

                        <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-400">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4 text-[color:var(--accent-on-surface-2)]"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M7 2v2H5a2 2 0 0 0-2 2v2h18V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm14 8H3v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V10Z" />
                          </svg>
                          <span>{item.meta}</span>
                        </div>

                        <p className="text-slate-500 text-sm mt-4 leading-relaxed">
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

        <div data-aos="fade-up" data-aos-delay="120">
          <Skills />
        </div>
        <div data-aos="fade-up" data-aos-delay="140">
          <Projects />
        </div>
        <div data-aos="fade-up" data-aos-delay="160">
          <Contact />
        </div>
      </main>

      <footer className="pt-24 pb-12 bg-[color:var(--surface-1)] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2 space-y-6">
              <div className="text-2xl font-black text-[color:var(--fg-strong)]">
                Saimon<span className="text-indigo-500">.</span>
              </div>
              <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
                Frontend-Focused MERN Stack Developer crafting beautiful,
                performant web experiences. Let's build the future of the web
                together.
              </p>
              <div className="flex gap-4">
                <a
                  href={BIO.github}
                  target="_blank"
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-indigo-600 transition-all"
                >
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                    className="w-5 h-5 invert"
                    alt="GH"
                  />
                </a>
                <a
                  href={BIO.linkedin}
                  target="_blank"
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-indigo-600 transition-all"
                >
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                    className="w-5 h-5"
                    alt="LI"
                  />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-black text-[color:var(--fg-strong)] uppercase tracking-[0.3em] mb-6">
                Navigation
              </h4>
              <ul className="space-y-3 text-sm font-bold">
                <li>
                  <a
                    href="#about"
                    className="text-slate-500 hover:text-[color:var(--fg-strong)] transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#skills"
                    className="text-slate-500 hover:text-[color:var(--fg-strong)] transition-colors"
                  >
                    Skills
                  </a>
                </li>
                <li>
                  <a
                    href="#work"
                    className="text-slate-500 hover:text-[color:var(--fg-strong)] transition-colors"
                  >
                    Projects
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-black text-[color:var(--fg-strong)] uppercase tracking-[0.3em] mb-6">
                Inquiry
              </h4>
              <p className="text-sm text-slate-500 mb-6 font-medium">
                {BIO.email}
              </p>
              <a
                href={`mailto:${BIO.email}`}
                className="text-indigo-400 font-black text-xs uppercase tracking-widest hover:text-indigo-300 transition-colors"
              >
                Start a conversation
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-[10px] font-black text-slate-700 uppercase tracking-[0.5em]">
              &copy; {new Date().getFullYear()} {BIO.name.toUpperCase()} &mdash;
              ALL RIGHTS RESERVED
            </span>
            <div className="flex gap-8 text-[10px] font-black text-slate-700 uppercase tracking-[0.2em]">
              <span className="cursor-pointer hover:text-indigo-500 transition-colors">
                PRIVACY
              </span>
              <span className="cursor-pointer hover:text-indigo-500 transition-colors">
                TERMS
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
