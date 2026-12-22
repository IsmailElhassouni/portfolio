import { Onscroll } from "../Onscroll";

const SKILL_GROUPS = [
  {
    label: "Frontend & Mobile",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "TypeScript",
      "JavaScript",
      "HTML & CSS",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    label: "Backend & Data",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "Fastify",
      "Laravel",
      "Prisma",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firebase",
    ],
  },
  {
    label: "Systems, AI & DevOps",
    items: ["C", "C++", "Python", "TensorFlow / Keras", "OpenCV", "Docker", "WebSockets"],
  },
];

const EXPERIENCE = [
  {
    period: "2025 — 2026",
    role: "Full-Stack Developer Intern",
    org: "UM6P The Forge",
    summary:
      "Contributed to building production web and mobile applications for a startup inside the UM6P Forge program.",
    stack: ["NestJS", "Next.js", "React", "React Native", "Firebase"],
  },
  {
    period: "2023",
    role: "Full-Stack Developer Intern",
    org: "OCP Group",
    summary:
      "Built an internal web application for managing and streamlining OCP Group internship applications.",
    stack: ["Laravel", "MySQL", "JavaScript", "Bootstrap"],
  },
];

const EDUCATION = [
  {
    period: "2023 — Present",
    degree: "Software Engineering",
    institution: "1337 UM6P (42 Network)",
    detail:
      "Peer-to-peer systems and software engineering curriculum focused on C/C++, networking, web architecture, and applied machine learning.",
  },
  {
    period: "2021 — 2023",
    degree: "Full-Stack Web Development",
    institution: "ISTA OFPPT",
    detail:
      "Specialized technician diploma covering relational databases, backend services, and modern frontend engineering.",
  },
];

export const About = () => {
  return (
    <section id="about" className="section-rule py-20 md:py-28">
      <div className="site-container">
        <Onscroll>
          {/* Editorial Header + Bio / Skills split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 mb-20">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-3">02 / About</p>
              <h2
                className="font-serif-display text-4xl sm:text-5xl tracking-[-0.02em] leading-[1.08] mb-6"
                style={{ color: "var(--ink)" }}
              >
                Curious across the{" "}
                <span className="italic">entire stack.</span>
              </h2>

              <div
                className="space-y-4 text-sm sm:text-[0.97rem] leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                <p>
                  I&apos;m a full-stack developer with a strong foundation in
                  computer science. I enjoy moving comfortably from crafting
                  responsive React and React Native interfaces to architecting
                  Node.js, NestJS, and Laravel APIs—and going all the way down
                  to C and C++ systems programming.
                </p>
                <p>
                  I thrive in collaborative environments, adapt quickly to new
                  tools and domains, and look for challenging engineering
                  problems where clean execution makes a real difference.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="surface-card p-6 sm:p-8">
                <p className="eyebrow mb-6">Technical Stack</p>
                <div className="divide-y" style={{ borderColor: "var(--border)" }}>
                  {SKILL_GROUPS.map((group, idx) => (
                    <div
                      key={group.label}
                      className={`${idx === 0 ? "pb-6" : idx === SKILL_GROUPS.length - 1 ? "pt-6" : "py-6"}`}
                      style={{
                        borderColor: "var(--border)",
                      }}
                    >
                      <h3
                        className="text-sm font-semibold mb-3"
                        style={{ color: "var(--ink)" }}
                      >
                        {group.label}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span key={skill} className="tech-tag">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Experience & Education Ledger */}
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 pt-14"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            {/* Experience */}
            <div>
              <p className="eyebrow mb-7">Experience</p>
              <div className="space-y-8">
                {EXPERIENCE.map((item) => (
                  <div
                    key={`${item.org}-${item.period}`}
                    className="pl-5"
                    style={{ borderLeft: "1.5px solid var(--border-strong)" }}
                  >
                    <p
                      className="font-mono-meta text-xs mb-1.5"
                      style={{ color: "var(--accent)" }}
                    >
                      {item.period}
                    </p>
                    <h3
                      className="text-lg font-semibold leading-snug"
                      style={{ color: "var(--ink)" }}
                    >
                      {item.role}
                    </h3>
                    <p
                      className="text-sm font-medium mb-2.5"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {item.org}
                    </p>
                    <p
                      className="text-sm leading-relaxed mb-3.5"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {item.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <p className="eyebrow mb-7">Education</p>
              <div className="space-y-8">
                {EDUCATION.map((item) => (
                  <div
                    key={`${item.institution}-${item.period}`}
                    className="pl-5"
                    style={{ borderLeft: "1.5px solid var(--border-strong)" }}
                  >
                    <p
                      className="font-mono-meta text-xs mb-1.5"
                      style={{ color: "var(--accent)" }}
                    >
                      {item.period}
                    </p>
                    <h3
                      className="text-lg font-semibold leading-snug"
                      style={{ color: "var(--ink)" }}
                    >
                      {item.degree}
                    </h3>
                    <p
                      className="text-sm font-medium mb-2.5"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {item.institution}
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Onscroll>
      </div>
    </section>
  );
};