import React from "react";
import { SKILLS } from "../constants";

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-24 bg-[color:var(--surface-1)] relative overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-80 w-80 rounded-full bg-indigo-600/[0.04] blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-cyan-600/[0.03] blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="relative mb-14 text-center">
          <span className="skills-watermark pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 text-5xl md:text-6xl font-bold select-none tracking-tight">
            Expertise
          </span>
          <h2 className="relative text-3xl md:text-4xl font-bold text-[color:var(--fg-strong)] tracking-tight">
            Technical{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Skills
            </span>
          </h2>
          <p className="mt-4 text-sm text-[color:var(--fg-muted)] max-w-xl mx-auto">
            Core technologies I use to build modern, scalable web applications.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5">
          {SKILLS.map((skill) => (
            <article
              key={skill.name}
              className="skill-card group flex flex-col items-center justify-center gap-3 rounded-2xl border border-[color:var(--chip-border)] bg-[color:var(--chip-bg)] px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center">
                {skill.name === "Express.js" ? (
                  <div className="skill-icon-express-wrap flex h-10 w-10 items-center justify-center">
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className="skill-icon-express h-8 w-8 object-contain transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className={`h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110 ${
                      skill.name === "Next.js" ? "skill-icon-invert-light" : ""
                    }`}
                    loading="lazy"
                  />
                )}
              </div>
              <h3 className="text-sm font-bold text-[color:var(--fg-strong)] leading-tight">
                {skill.name}
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--fg-muted)]">
                {skill.tier}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
