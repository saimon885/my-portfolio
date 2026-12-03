import React, { useState, useEffect } from "react";
import { PROJECTS } from "../constants";
import { Project } from "../types";

type ProjectCategory = "all" | "fullstack" | "frontend";

const formatTechTag = (tech: string) =>
  tech
    .replace(/\.(js|css)$/i, "")
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase();

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12 space-y-4 text-center" data-aos="fade-up">
          <span className="inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.45em] text-[color:var(--accent-on-surface)]">
            Portfolio Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[color:var(--fg-strong)] tracking-tight leading-tight">
            Featured Projects<span className="text-indigo-500">.</span>
          </h2>
          <p className="text-[color:var(--fg-muted)] md:max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-medium">
            Explore my recent full-stack and frontend applications — built with
            modern tech stacks, secure authentication, clean architecture, and
            responsive design.
          </p>
        </div>

        {/* Filter Categories */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {[
            { id: "all", label: `All Projects (${PROJECTS.length})` },
            {
              id: "fullstack",
              label: `Full Stack (${PROJECTS.filter((p) => p.category === "fullstack").length})`,
            },
            {
              id: "frontend",
              label: `Frontend & UI (${PROJECTS.filter((p) => p.category === "frontend").length})`,
            },
          ].map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id as ProjectCategory)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white keep-on-gradient shadow-md shadow-indigo-600/20"
                    : "surface-card text-[color:var(--fg-muted)] hover:text-[color:var(--fg-strong)] hover:border-[color:var(--border-strong)]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => {
            const imageTags = project.tech.slice(0, 3);

            return (
              <article
                key={project.id}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="project-card group flex flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image & Quick Action Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                  {/* Badges Overlay */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    {project.featured && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-600 text-white keep-on-gradient shadow-md">
                        Featured
                      </span>
                    )}
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-950/80 backdrop-blur-md text-slate-200 keep-on-gradient border border-white/15">
                      {project.category === "fullstack"
                        ? "Full Stack"
                        : "Frontend"}
                    </span>
                  </div>

                  <div className="absolute top-3.5 right-3.5 flex flex-wrap justify-end gap-1.5">
                    {imageTags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-950/80 backdrop-blur-md text-indigo-200 keep-on-gradient border border-white/15"
                      >
                        {formatTechTag(t)}
                      </span>
                    ))}
                  </div>

                  {/* Hover Inspect Overlay */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-slate-950/60 backdrop-blur-[2px] transition-opacity duration-300 cursor-pointer"
                    aria-label={`View details for ${project.title}`}
                  >
                    <span className="px-4 py-2 rounded-xl bg-white text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl hover:scale-105 transition-transform">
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
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      Quick Details
                    </span>
                  </button>
                </div>

                {/* Content Area */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-[color:var(--fg-strong)] tracking-tight">
                      {project.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 flex-1 text-xs sm:text-sm leading-relaxed text-[color:var(--fg-muted)] line-clamp-3 font-medium">
                    {project.description}
                  </p>

                  {/* Feature Highlights Preview */}
                  {project.features && project.features.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-[color:var(--border-subtle)] space-y-1">
                      {project.features.slice(0, 2).map((feat, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-[11px] text-[color:var(--fg-muted)]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech stack pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-semibold px-2.5 py-0.5 rounded-md badge-indigo"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 pt-4 border-t border-[color:var(--border-subtle)] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white keep-on-gradient text-xs font-bold hover:from-indigo-500 hover:to-violet-500 transition-all shadow-sm shadow-indigo-600/20 inline-flex items-center gap-1.5"
                        >
                          <svg
                            className="h-3.5 w-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                          Live Demo
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl glass border border-[color:var(--border-subtle)] hover:border-[color:var(--border-strong)] transition-all"
                          title="Client Repository"
                          aria-label="Client Repository"
                        >
                          <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                            className="w-4 h-4 invert"
                            alt="GitHub"
                          />
                        </a>
                      )}

                      {project.backend && (
                        <a
                          href={project.backend}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl glass border border-[color:var(--border-subtle)] text-[color:var(--accent-on-surface)] hover:border-[color:var(--border-strong)] transition-all flex items-center gap-1 text-[11px] font-bold"
                          title="Server Repository"
                          aria-label="Server Repository"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                            />
                          </svg>
                          <span className="hidden sm:inline">Server</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-bold text-[color:var(--fg-muted)] hover:text-[color:var(--accent-on-surface)] transition-colors cursor-pointer py-1 px-2"
                    >
                      Details &rarr;
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="modal-surface relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 md:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full glass border border-[color:var(--border-subtle)] text-[color:var(--fg-muted)] hover:text-[color:var(--fg-strong)] hover:border-[color:var(--border-strong)] transition-all cursor-pointer z-10"
              aria-label="Close Modal"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Modal Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-[16/9] border border-[color:var(--border-subtle)] bg-slate-950">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-600 text-white keep-on-gradient shadow-lg">
                  {selectedProject.category === "fullstack"
                    ? "Full Stack Application"
                    : "Frontend Project"}
                </span>
              </div>
            </div>

            {/* Modal Info */}
            <div className="space-y-4">
              <h3
                id="project-modal-title"
                className="text-2xl md:text-3xl font-black text-[color:var(--fg-strong)]"
              >
                {selectedProject.title}
              </h3>
              <p className="text-[color:var(--fg)] text-sm md:text-base leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Key Features */}
              {selectedProject.features &&
                selectedProject.features.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-black uppercase tracking-wider text-[color:var(--accent-on-surface)]">
                      Key Features &amp; Implementation:
                    </h4>
                    <ul className="space-y-1.5">
                      {selectedProject.features.map((feat, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[color:var(--fg)]"
                        >
                          <span className="text-emerald-500 font-bold mt-0.5">
                            ✓
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {/* Complete Tech Stack */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-[color:var(--accent-on-surface)]">
                  Technologies Used:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg badge-indigo text-xs font-bold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Links */}
              <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[color:var(--border-subtle)]">
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white keep-on-gradient text-xs font-bold uppercase tracking-wider hover:from-indigo-500 hover:to-violet-500 transition-all shadow-md shadow-indigo-600/25 flex items-center gap-2"
                  >
                    <span>Visit Live</span>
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
                        d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                )}

                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl glass border border-[color:var(--border-subtle)] text-[color:var(--fg-strong)] text-xs font-bold hover:border-[color:var(--border-strong)] transition-all flex items-center gap-2"
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                      className="w-3.5 h-3.5 invert"
                      alt="GitHub"
                    />
                    <span>Frontend Code</span>
                  </a>
                )}

                {selectedProject.backend && (
                  <a
                    href={selectedProject.backend}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl badge-indigo text-xs font-bold hover:opacity-90 transition-all flex items-center gap-2"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                      />
                    </svg>
                    <span>Backend Code</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
