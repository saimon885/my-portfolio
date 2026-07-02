import React from "react";
import { PROJECTS } from "../constants";

const formatTechTag = (tech: string) =>
  tech
    .replace(/\.(js|css)$/i, "")
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase();

const Projects: React.FC = () => {
  return (
    <section
      id="work"
      className="py-32 bg-[color:var(--surface-2)] relative border-y border-[color:var(--glass-border)]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className=" mb-16 space-y-4 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[color:var(--fg-strong)] tracking-tight leading-tight">
            Projects<span className="text-indigo-500">.</span>
          </h2>
          <p className="text-[color:var(--fg-muted)] md:max-w-3xl mx-auto text-base md:text-lg leading-relaxed font-medium">
            A selection of full-stack applications I&apos;ve built — focused on
            clean interfaces, secure authentication, and reliable REST APIs.
            Each project includes a live demo and source code where available.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => {
            const imageTags = project.tech.slice(0, 2);

            return (
              <article
                key={project.id}
                className="project-card group flex flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                  <div className="absolute top-4 right-4 flex flex-wrap justify-end gap-2">
                    {imageTags.map((t) => (
                      <span key={t} className="project-tech-tag">
                        {formatTechTag(t)}
                      </span>
                    ))}
                  </div>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition hover:scale-105"
                      aria-label={`Open ${project.title} live demo`}
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </a>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="text-xl font-bold text-[color:var(--fg-strong)] tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[color:var(--fg-muted)] line-clamp-4">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-live-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition hover:opacity-90"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                        Live
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-icon-btn inline-flex h-11 w-11 items-center justify-center rounded-xl transition hover:opacity-90"
                        aria-label="View frontend on GitHub"
                        title="Frontend repository"
                      >
                        <svg
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.42-1.305.763-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.468-2.382 1.235-3.222-.123-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23.958-.266 1.984-.399 3.003-.404 1.02.005 2.047.138 3.005.404 2.29-1.552 3.297-1.23 3.297-1.23.654 1.653.242 2.873.12 3.176.77.84 1.233 1.912 1.233 3.222 0 4.61-2.807 5.624-5.48 5.922.43.371.814 1.102.814 2.222 0 1.606-.015 2.902-.015 3.296 0 .32.216.694.825.576C20.565 21.796 24 17.298 24 12c0-6.627-5.373-12-12-12z" />
                        </svg>
                      </a>
                    )}

                    {project.backend && (
                      <a
                        href={project.backend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-icon-btn inline-flex h-11 w-11 items-center justify-center rounded-xl transition hover:opacity-90"
                        aria-label="View backend on GitHub"
                        title="Backend repository"
                      >
                        <svg
                          className="h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 18l-6-6 6-6M15 6l6 6-6 6"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
