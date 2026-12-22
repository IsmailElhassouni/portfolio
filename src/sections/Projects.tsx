import { useState } from "react";
import { ScrollReveal } from "../components/ScrollReveal";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "../data/portfolio";

const ProjectCard = ({
  project,
  prominent = false,
}: {
  project: Project;
  prominent?: boolean;
}) => {
  const isLive = project.typeLabel === "Live Product";

  return (
    <article
      className={`group surface-card surface-card-interactive flex flex-col justify-between h-full ${
        prominent ? "p-7 sm:p-8" : "p-6 sm:p-7"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <span
              className="font-mono-meta text-xs"
              style={{ color: "var(--accent)" }}
            >
              {project.index}
            </span>
            <span className="eyebrow">{project.category}</span>
          </div>

          <span
            className="font-mono-meta text-[0.7rem] px-2.5 py-0.5 rounded-full"
            style={{
              background: isLive ? "var(--accent-soft)" : "var(--bg-subtle)",
              color: isLive ? "var(--accent)" : "var(--ink-muted)",
            }}
          >
            {project.typeLabel}
          </span>
        </div>

        <h3
          className={`font-serif-display tracking-[-0.015em] leading-tight mb-3 ${
            prominent ? "text-3xl sm:text-[2rem]" : "text-2xl sm:text-[1.65rem]"
          }`}
          style={{ color: "var(--ink)" }}
        >
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-2 no-underline transition-colors hover:opacity-80"
              style={{ color: "inherit" }}
            >
              <span>{project.name}</span>
              <span
                className="arrow-shift font-sans text-base"
                style={{ color: "var(--accent)" }}
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          ) : (
            project.name
          )}
        </h3>

        <p
          className="text-sm sm:text-[0.94rem] leading-relaxed mb-6"
          style={{ color: "var(--ink-secondary)" }}
        >
          {project.description}
        </p>
      </div>

      <div
        className="pt-5 flex flex-wrap items-center justify-between gap-3"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div className="flex flex-wrap gap-1.5">
          {project.skills.map((skill) => (
            <span key={skill} className="tech-tag">
              {skill}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-xs font-mono-meta shrink-0"
            aria-label={`Open ${project.name}`}
          >
            {isLive ? "Visit" : "Source"}
            <span className="arrow-shift" aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
};

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const featured =
    activeCategory === "All" ? filtered.filter((p) => p.featured) : [];
  const rest =
    activeCategory === "All" ? filtered.filter((p) => !p.featured) : filtered;

  return (
    <section id="Projects" className="section-rule py-20 md:py-28">
      <div className="site-container">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
            <div>
              <p className="eyebrow mb-3">01 / Selected Work</p>
              <h2
                className="font-serif-display text-4xl sm:text-5xl tracking-[-0.02em] leading-[1.08]"
                style={{ color: "var(--ink)" }}
              >
                Projects built for{" "}
                <span className="italic">production &amp; depth.</span>
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const count =
                  category === "All"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length;
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    id={`filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`filter-tab ${isActive ? "active" : ""}`}
                  >
                    <span>{category}</span>
                    <span className="font-mono-meta text-[0.7rem] opacity-70">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured 2-column showcase when viewing All */}
          {featured.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {featured.map((project) => (
                <ProjectCard key={project.id} project={project} prominent />
              ))}
            </div>
          )}

          {/* Remaining / Filtered Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
