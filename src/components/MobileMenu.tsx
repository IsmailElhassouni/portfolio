import { FC } from "react";
import { SOCIAL_LINKS } from "../data/portfolio";

interface MobileMenuProps {
  menu: boolean;
  setmenu: (value: boolean) => void;
}

const MOBILE_LINKS = [
  { index: "01", href: "#home", label: "Index" },
  { index: "02", href: "#Projects", label: "Selected Work" },
  { index: "03", href: "#about", label: "About & Experience" },
  { index: "04", href: "#Contact", label: "Contact" },
];

export const MobileMenu: FC<MobileMenuProps> = ({ menu, setmenu }) => {
  return (
    <div
      className={`mobile-drawer ${menu ? "open" : "closed"}`}
      aria-hidden={!menu}
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow">Navigation</span>
        <button
          id="mobile-menu-close"
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setmenu(false)}
          className="icon-btn"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>
      </div>

      <nav aria-label="Mobile navigation" className="flex flex-col gap-5 my-auto">
        {MOBILE_LINKS.map((item, idx) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setmenu(false)}
            style={{
              transitionDelay: menu ? `${idx * 45}ms` : "0ms",
              color: "var(--ink)",
            }}
            className={`group flex items-baseline gap-4 py-1 text-decoration-none transition-all duration-300 ${
              menu ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="eyebrow">{item.index}</span>
            <span className="font-serif-display text-4xl tracking-tight">
              {item.label}
            </span>
          </a>
        ))}
      </nav>

      <div
        className="pt-6 flex items-center justify-between"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <a
          href={SOCIAL_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          GitHub ↗
        </a>
        <a
          href={SOCIAL_LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          LinkedIn ↗
        </a>
      </div>
    </div>
  );
};