import emailjs from "emailjs-com";
import { useRef, useState, FormEvent } from "react";
import { ScrollReveal } from "../components/ScrollReveal";
import { SOCIAL_LINKS } from "../data/portfolio";

type FormStatus =
  | { type: "idle" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export const Contact = () => {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });
  const sendingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [formdata, setFormdata] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sendingRef.current || !formRef.current) return;
    sendingRef.current = true;
    setSending(true);
    setStatus({ type: "idle" });

    emailjs
      .sendForm(
        import.meta.env.VITE_serviceid,
        import.meta.env.VITE_tempid,
        formRef.current,
        import.meta.env.VITE_pubKey
      )
      .then(() => {
        setStatus({
          type: "success",
          message: "Message sent. Thanks for reaching out — I'll reply soon.",
        });
        setFormdata({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        console.error(error);
        setStatus({
          type: "error",
          message:
            "Could not send your message right now. Please try again or connect via LinkedIn.",
        });
      })
      .finally(() => {
        sendingRef.current = false;
        setSending(false);
      });
  };

  return (
    <>
      <section id="Contact" className="section-rule py-20 md:py-28">
        <div className="site-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Editorial Invite & Socials */}
              <div className="lg:col-span-5">
                <p className="eyebrow mb-3">03 / Contact</p>
                <h2
                  className="font-serif-display text-4xl sm:text-5xl tracking-[-0.02em] leading-[1.08] mb-5"
                  style={{ color: "var(--ink)" }}
                >
                  Let&apos;s build something{" "}
                  <span className="italic">together.</span>
                </h2>

                <p
                  className="text-sm sm:text-[0.97rem] leading-relaxed mb-8"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  Open to software engineering internships, full-stack product
                  collaborations, and interesting systems challenges. Send a
                  note directly or reach out on LinkedIn or GitHub.
                </p>

                <div
                  className="space-y-4 pt-6"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="eyebrow">LinkedIn</span>
                    <a
                      id="contact-linkedin-link"
                      href={SOCIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      ismail-elhassouni
                      <span className="arrow-shift" aria-hidden="true">↗</span>
                    </a>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="eyebrow">GitHub</span>
                    <a
                      id="contact-github-link"
                      href={SOCIAL_LINKS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      @IsmailElhassouni
                      <span className="arrow-shift" aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7">
                <div className="surface-card p-6 sm:p-8">
                  <form ref={formRef} className="space-y-5" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="field-label">
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={formdata.name}
                          onChange={(e) =>
                            setFormdata({ ...formdata, name: e.target.value })
                          }
                          placeholder="Your name"
                          className="field-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="field-label">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={formdata.email}
                          onChange={(e) =>
                            setFormdata({ ...formdata, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className="field-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="field-label">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={formdata.message}
                        onChange={(e) =>
                          setFormdata({ ...formdata, message: e.target.value })
                        }
                        placeholder="Tell me about your project, role, or idea..."
                        className="field-input resize-y"
                      />
                    </div>

                    {status.type !== "idle" && (
                      <div
                        role="status"
                        aria-live="polite"
                        className="rounded-lg px-4 py-3 text-sm"
                        style={{
                          background:
                            status.type === "success"
                              ? "var(--success-bg)"
                              : "var(--error-bg)",
                          border: `1px solid ${
                            status.type === "success"
                              ? "var(--success-border)"
                              : "var(--error-border)"
                          }`,
                          color:
                            status.type === "success"
                              ? "var(--success-ink)"
                              : "var(--error-ink)",
                        }}
                      >
                        {status.message}
                      </div>
                    )}

                    <div className="pt-1 flex items-center justify-between gap-4">
                      <button
                        id="contact-submit"
                        disabled={sending}
                        type="submit"
                        className="btn-primary w-full sm:w-auto"
                      >
                        <span>{sending ? "Sending..." : "Send Message"}</span>
                        {!sending && (
                          <svg
                            className="arrow-right-shift"
                            width="15"
                            height="15"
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
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <footer className="section-rule py-8">
        <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono-meta text-xs" style={{ color: "var(--ink-muted)" }}>
            © {new Date().getFullYear()} Ismail Elhassouni
          </p>

          <div className="flex items-center gap-6">
            <a href="#home" className="text-link text-xs font-mono-meta">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
