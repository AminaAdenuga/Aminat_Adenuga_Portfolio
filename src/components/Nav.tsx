import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { profile } from "../content/profile";
import { useActiveSection, useScrolled } from "../hooks";
import { cx } from "./ui";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];
const ids = links.map((l) => l.id);

export default function Nav() {
  const scrolled = useScrolled();
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy-900"
      >
        Skip to content
      </a>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled ? "bg-navy-900/85 py-3 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.5)] backdrop-blur-xl" : "bg-transparent py-5",
        )}
      >
        <nav className="container-x flex items-center justify-between gap-6" aria-label="Main">
          <a href="#home" className="group flex items-center gap-3" aria-label="Adenuga Aminat Aderonke, back to top">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-violet-700 to-violet-900 font-display text-lg font-semibold text-white ring-1 ring-white/15 transition group-hover:ring-teal-400/60">
              A
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-[0.95rem] font-medium text-white">Aminat Adenuga</span>
              <span className="block font-mono text-[0.6rem] uppercase tracking-[0.2em] text-teal-300">Industrial Chemist</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? "true" : undefined}
                  className={cx(
                    "relative rounded-full px-3.5 py-2 text-[0.84rem] font-medium transition-colors",
                    active === l.id ? "text-white" : "text-white/60 hover:text-white",
                  )}
                >
                  {l.label}
                  <span
                    className={cx(
                      "absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-teal-400 transition-all duration-300",
                      active === l.id ? "opacity-100" : "scale-x-0 opacity-0",
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.cv.href}
              download={profile.cv.downloadName}
              className="hidden items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[0.8rem] font-semibold text-white ring-1 ring-white/15 transition hover:bg-teal-500 hover:text-navy-950 hover:ring-teal-500 sm:inline-flex"
            >
              <Download className="size-3.5" /> CV
            </a>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full text-white ring-1 ring-white/15 lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cx(
          "fixed inset-0 z-[60] lg:hidden transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div
          className={cx(
            "absolute right-0 top-0 flex h-full w-[min(86vw,360px)] flex-col bg-gradient-to-b from-violet-900 to-navy-900 p-6 shadow-2xl transition-transform duration-300",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between">
            <span className="eyebrow text-teal-300">Navigate</span>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full text-white ring-1 ring-white/15"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              <X className="size-5" />
            </button>
          </div>
          <ul className="mt-8 space-y-1">
            {links.map((l, i) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className={cx(
                    "flex items-baseline gap-4 rounded-xl px-3 py-3 font-display text-2xl transition",
                    active === l.id ? "bg-white/10 text-white" : "text-white/70 hover:text-white",
                  )}
                >
                  <span className="font-mono text-xs text-teal-300">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.cv.href}
            download={profile.cv.downloadName}
            tabIndex={open ? 0 : -1}
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-teal-500 px-5 py-3 text-sm font-semibold text-navy-950"
          >
            <Download className="size-4" /> Download my CV
          </a>
        </div>
      </div>
    </>
  );
}
