export const Home = () => {
  return (
    <section
      id="home"
      className="pt-24 pb-16 md:pt-28 md:pb-24"
    >
      <div className="site-container">
        {/* Top architectural metadata strip */}
        <div
          className="hero-animate hero-delay-1 flex flex-wrap items-center justify-between gap-2 pb-4 mb-9 md:mb-11"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <span className="eyebrow">Full-Stack &amp; Systems Engineer</span>
          <span className="eyebrow">Morocco · 1337 UM6P</span>
        </div>

        {/* Main Editorial Hero */}
        <div className="max-w-4xl">
          <h1
            className="hero-animate hero-delay-2 font-serif-display text-5xl sm:text-6xl md:text-7xl lg:text-[4.75rem] leading-[1.03] tracking-[-0.025em] mb-6"
            style={{ color: "var(--ink)" }}
          >
            Ismail Elhassouni —{" "}
            <span className="italic" style={{ color: "var(--accent)" }}>
              crafting
            </span>{" "}
            web platforms, mobile apps, and low-level systems.
          </h1>

          <p
            className="hero-animate hero-delay-3 text-base sm:text-lg leading-relaxed max-w-2xl mb-8"
            style={{ color: "var(--ink-secondary)" }}
          >
            Software engineering student at 1337 UM6P with hands-on experience
            shipping full-stack TypeScript products, React Native mobile apps,
            C++ network servers, and computer vision pipelines.
          </p>

          <div className="hero-animate hero-delay-4 flex flex-wrap items-center gap-4">
            <a id="hero-view-projects" href="#Projects" className="btn-primary">
              <span>Selected Work</span>
              <svg
                className="arrow-right-shift"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            <a id="hero-contact" href="#Contact" className="btn-secondary">
              Get in Touch
            </a>

            <div className="flex items-center gap-5 sm:ml-4 pt-1 sm:pt-0">
              <a
                id="hero-github-link"
                href="https://github.com/IsmailElhassouni"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                GitHub
                <span className="arrow-shift" aria-hidden="true">↗</span>
              </a>
              <a
                id="hero-linkedin-link"
                href="https://www.linkedin.com/in/ismail-elhassouni-07312a352/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                LinkedIn
                <span className="arrow-shift" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Architectural Quick-Facts Strip */}
        <div
          className="hero-animate hero-delay-4 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-12 md:mt-16 pt-7"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <div>
            <p className="eyebrow mb-2">Education</p>
            <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>
              Software Engineering · 1337 UM6P
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--ink-muted)" }}>
              2023 — Present
            </p>
          </div>

          <div>
            <p className="eyebrow mb-2">Recent Experience</p>
            <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>
              Full-Stack Intern · UM6P The Forge
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--ink-muted)" }}>
              Web &amp; Mobile Startup Engineering
            </p>
          </div>

          <div>
            <p className="eyebrow mb-2">Core Stack</p>
            <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>
              TypeScript, React, NestJS, C++
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--ink-muted)" }}>
              Full-Stack · Mobile · Systems
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};