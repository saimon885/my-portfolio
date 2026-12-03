import React from "react";
import { SKILLS } from "../constants";
import { Skill } from "../types";

const SkillIcon: React.FC<{ skill: Skill }> = ({ skill }) => {
  if (skill.icon === "svg:ai") {
    return (
      <svg
        className="h-7 w-7 text-indigo-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" />
        <path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z" />
        <path d="M5 16l.7 1.5L7.2 18.2l-1.5.7L5 20.4l-.7-1.5-1.5-.7 1.5-.7L5 16z" />
      </svg>
    );
  }

  if (skill.icon === "svg:rag") {
    return (
      <svg
        className="h-7 w-7 text-cyan-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <ellipse cx="12" cy="5" rx="7" ry="3" />
        <path d="M5 5v6c0 1.66 3.13 3 7 3s7-1.34 7-3V5" />
        <path d="M5 11v6c0 1.66 3.13 3 7 3a11.4 11.4 0 0 0 2.5-.27" />
        <circle cx="18.5" cy="18.5" r="2.5" />
        <path d="M20.5 20.5 22 22" />
      </svg>
    );
  }

  if (skill.icon === "svg:langchain") {
    return (
      <svg
        className="h-7 w-7 text-emerald-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    );
  }

  if (skill.name === "Express.js") {
    return (
      <div className="skill-icon-express-wrap flex h-7 w-7 items-center justify-center">
        <img
          src={skill.icon}
          alt=""
          className="skill-icon-express h-6 w-6 object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <img
      src={skill.icon}
      alt=""
      className={`h-7 w-7 object-contain ${
        skill.name === "Next.js"
          ? "skill-icon-invert-light"
          : skill.name === "Vercel & Netlify"
            ? "skill-icon-invert-dark"
            : ""
      }`}
      loading="lazy"
    />
  );
};

const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => (
  <div className="surface-card rounded-2xl px-5 py-3.5 flex items-center gap-3.5 shrink-0 transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--border-strong)]">
    <div className="h-10 w-10 rounded-xl glass border border-[color:var(--border-subtle)] flex items-center justify-center shrink-0">
      <SkillIcon skill={skill} />
    </div>
    <span className="text-sm font-bold text-[color:var(--fg-strong)] whitespace-nowrap tracking-tight">
      {skill.name}
    </span>
  </div>
);

const MarqueeRow: React.FC<{
  items: Skill[];
  direction: "left" | "right";
}> = ({ items, direction }) => (
  <div className="skills-marquee-group skills-marquee-mask overflow-hidden py-1.5">
    <div
      className={`skills-marquee-row ${
        direction === "left" ? "skills-marquee-left" : "skills-marquee-right"
      }`}
    >
      <div className="flex items-center gap-4 pr-4">
        {items.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
      <div
        className="skills-marquee-duplicate flex items-center gap-4 pr-4"
        aria-hidden="true"
      >
        {items.map((skill) => (
          <SkillCard key={`${skill.name}-dup`} skill={skill} />
        ))}
      </div>
    </div>
  </div>
);

const Skills: React.FC = () => {
  const rowOneNames = new Set([
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "HTML5 & CSS3",
    "REST API",
    "Git & GitHub",
    "Postman",
    "Firebase",
    "Vercel & Netlify",
  ]);

  const topRow = SKILLS.filter((s) => rowOneNames.has(s.name));
  const bottomRow = SKILLS.filter((s) => !rowOneNames.has(s.name));

  return (
    <section
      id="skills"
      className="py-16 md:py-20 bg-[color:var(--surface-2)] border-y border-[color:var(--border-subtle)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center space-y-2.5">
        <span className="inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.4em] text-[color:var(--accent-on-surface)]">
          Technical Stack
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-[2.65rem] font-black text-[color:var(--fg-strong)] tracking-tight leading-tight">
          Skills &amp; <span className="hero-name-gradient">Technologies</span>.
        </h2>
        <p className="text-sm md:text-base text-[color:var(--fg-muted)] max-w-xl mx-auto font-medium">
          Technologies I work with across full-stack engineering, DevOps, and AI.
        </p>
      </div>

      {/* Dual-Direction Auto-Sliding Technology Rows */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3">
        <MarqueeRow items={topRow} direction="left" />
        <MarqueeRow items={bottomRow} direction="right" />
      </div>
    </section>
  );
};

export default Skills;
