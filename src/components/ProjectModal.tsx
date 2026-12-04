import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Check, ChevronLeft, ChevronRight, CircleDot, Circle, Maximize2, X } from "lucide-react";
import type { Project } from "../content/types";
import { useLockBody } from "../hooks";
import { SmartImage, StatusPill, cx } from "./ui";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectLink } from "../sections/Projects";

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [shot, setShot] = useState(0);
  const [zoom, setZoom] = useState(false);
  const zoomRef = useRef(false);
  zoomRef.current = zoom;
  useLockBody(!!project);

  useEffect(() => {
    if (!project) return;
    setShot(0);
    setZoom(false);
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (zoomRef.current) setZoom(false);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;
  const p = project;
  const shots = p.screenshots;
  const current = shots[shot];
  const go = (d: number) => setShot((s) => (s + d + shots.length) % shots.length);

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-md" onClick={onClose} />
      <div className="absolute inset-0 overflow-y-auto overscroll-contain p-3 sm:p-6 lg:p-10" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <article className="relative mx-auto max-w-5xl overflow-hidden rounded-[28px] bg-white shadow-2xl">
          {/* Header */}
          <header className="relative overflow-hidden bg-gradient-to-br from-violet-900 to-navy-900 px-6 pb-8 pt-6 text-white sm:px-10 sm:pt-8">
            <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
            <div className="relative flex items-start justify-between gap-4">
              <StatusPill tone={p.status.tone} label={p.status.label} />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition hover:bg-white/20"
                aria-label="Close case study"
              >
                <X className="size-5" />
              </button>
            </div>
            <h2 id="modal-title" className="relative mt-5 text-4xl font-medium sm:text-5xl">{p.title}</h2>
            <p className="relative mt-2 text-lavender-200">{p.subtitle}</p>
            <p className="relative mt-5 max-w-3xl text-[0.98rem] leading-relaxed text-white/75">{p.summary}</p>
            {p.links.length > 0 && (
              <div className="relative mt-6 flex flex-wrap gap-3">
                {p.links.map((l) => <ProjectLink key={l.href} link={l} />)}
              </div>
            )}
          </header>

          {/* Gallery */}
          <div className="bg-navy-900 px-4 pb-6 sm:px-10">
            {shots.length > 0 ? (
              <figure>
                <div className="relative overflow-hidden rounded-xl bg-paper ring-1 ring-white/10">
                  <button type="button" onClick={() => setZoom(true)} className="group block w-full" aria-label="View screenshot full size">
                    <SmartImage
                      key={current.src}
                      sources={[current.src]}
                      alt={current.alt}
                      className="mx-auto max-h-[60vh] w-full object-contain"
                      fallback={<ProjectVisual project={p} />}
                    />
                    <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-navy-900/70 text-white opacity-0 transition group-hover:opacity-100">
                      <Maximize2 className="size-4" />
                    </span>
                  </button>
                  {shots.length > 1 && (
                    <>
                      <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-navy-900/75 text-white hover:bg-navy-900">
                        <ChevronLeft className="size-5" />
                      </button>
                      <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-navy-900/75 text-white hover:bg-navy-900">
                        <ChevronRight className="size-5" />
                      </button>
                    </>
                  )}
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-white/60">
                  <span>{current.caption}</span>
                  {shots.length > 1 && <span className="font-mono">{shot + 1} / {shots.length}</span>}
                </figcaption>
              </figure>
            ) : (
              <div className="overflow-hidden rounded-xl ring-1 ring-white/10">
                <ProjectVisual project={p} />
              </div>
            )}
            {p.dataNote && <p className="mt-3 rounded-lg bg-white/5 px-3 py-2 text-xs leading-relaxed text-white/60">{p.dataNote}</p>}
          </div>

          {/* The short version, in plain words */}
          <div className="bg-paper px-6 py-8 sm:px-10">
            <p className="eyebrow text-[0.62rem] text-teal-700">In simple words</p>
            <dl className="mt-5 grid gap-4 md:grid-cols-3">
              {[
                ["The problem", p.simple.problem],
                ["My plan", p.simple.approach],
                ["What I made", p.simple.solution],
              ].map(([k, v], i) => (
                <div key={k} className="rounded-2xl bg-white p-5 ring-1 ring-line">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                    <span className="grid size-6 place-items-center rounded-full bg-teal-500 font-mono text-[0.65rem] text-white">{i + 1}</span>
                    {k}
                  </dt>
                  <dd className="mt-3 text-[0.92rem] leading-relaxed text-charcoal/85">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Body: Problem → Approach → Solution → Evidence (the detailed version) */}
          <div className="divide-y divide-line">
            <Block n="01" title="The problem">
              <p>{p.problem}</p>
              <p className="mt-4 rounded-xl bg-paper p-4 text-[0.92rem]">
                <strong className="font-semibold text-navy-900">Why it matters. </strong>
                {p.whyItMatters}
              </p>
            </Block>

            <Block n="02" title="My approach">
              <List items={p.approach} />
            </Block>

            <Block n="03" title="What I built">
              <List items={p.built} />
              <div className="mt-6 rounded-xl border-l-4 border-violet-800 bg-lavender-100/60 p-4 text-[0.92rem]">
                <strong className="font-semibold text-violet-900">My contribution. </strong>
                {p.contribution}
              </div>
              <div className="mt-6">
                <h4 className="eyebrow text-[0.62rem] text-mist">Technologies</h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md bg-navy-900/[0.05] px-2 py-1 font-mono text-[0.72rem] text-navy-800 ring-1 ring-navy-900/10">{t}</span>
                  ))}
                </div>
              </div>
            </Block>

            <Block n="04" title="Evidence">
              <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {p.evidence.map((m) => (
                  <div key={m.label} className="flex flex-col-reverse rounded-xl border border-line p-4">
                    <dt className="mt-1 text-sm font-medium text-navy-900">
                      {m.label}
                      {m.synthetic && (
                        <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 align-middle font-mono text-[0.58rem] font-semibold tracking-wider text-amber-800">SYNTHETIC</span>
                      )}
                      {m.note && <span className="mt-1 block text-xs font-normal leading-snug text-mist">{m.note}</span>}
                    </dt>
                    <dd className="font-display text-3xl text-violet-800">{m.value}</dd>
                  </div>
                ))}
              </dl>

              {p.findings && (
                <div className="mt-8">
                  <h4 className="font-display text-xl text-navy-900">Key findings</h4>
                  <ul className="mt-4 divide-y divide-line rounded-xl border border-line">
                    {p.findings.map((f) => (
                      <li key={f.label} className="grid gap-1 p-4 sm:grid-cols-[1fr_auto] sm:gap-6">
                        <div>
                          <p className="text-sm font-semibold text-navy-900">{f.label}</p>
                          <p className="mt-1 text-sm text-mist">{f.detail}</p>
                        </div>
                        <p className="font-mono text-sm font-semibold text-teal-700 sm:text-right">{f.value}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {p.progress && (
                <div className="mt-8">
                  <h4 className="font-display text-xl text-navy-900">Development progress</h4>
                  <ol className="mt-4 space-y-2.5">
                    {p.progress.map((s) => (
                      <li key={s.label} className="flex items-center gap-3 text-sm">
                        {s.state === "done" && <span className="grid size-6 place-items-center rounded-full bg-teal-500 text-white"><Check className="size-3.5" /></span>}
                        {s.state === "current" && <span className="grid size-6 place-items-center rounded-full bg-violet-800 text-white"><CircleDot className="size-3.5" /></span>}
                        {s.state === "next" && <span className="grid size-6 place-items-center rounded-full text-mist ring-1 ring-line"><Circle className="size-3" /></span>}
                        <span className={cx(s.state === "next" ? "text-mist" : "text-navy-900", s.state === "current" && "font-semibold")}>{s.label}</span>
                        <span className="ml-auto font-mono text-[0.62rem] uppercase tracking-wider text-mist">
                          {s.state === "done" ? "Done" : s.state === "current" ? "In progress" : "Planned"}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {p.limitations && (
                <div className="mt-8 rounded-xl bg-paper p-5">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                    <AlertTriangle className="size-4 text-amber-600" /> Honest limitations
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-mist">
                    {p.limitations.map((l) => <li key={l}>• {l}</li>)}
                  </ul>
                </div>
              )}
            </Block>
          </div>
        </article>
      </div>

      {/* Lightbox */}
      {zoom && current && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-navy-950/95 p-4" onClick={() => setZoom(false)} role="presentation">
          <img src={current.src} alt={current.alt} className="max-h-full max-w-full rounded-lg object-contain" />
          <button type="button" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white" aria-label="Close full-size view">
            <X className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 px-6 py-9 sm:px-10 lg:grid-cols-[180px_1fr] lg:gap-10">
      <div>
        <span className="font-mono text-xs text-teal-700">{n}</span>
        <h3 className="mt-1 text-2xl font-medium text-navy-900">{title}</h3>
      </div>
      <div className="text-[0.98rem] leading-relaxed text-charcoal/85">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-teal-600" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
