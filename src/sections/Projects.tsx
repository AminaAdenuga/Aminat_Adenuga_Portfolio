import { useState } from "react";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { method, projectStats, projects } from "../content/projects";
import type { LinkItem, Project } from "../content/types";
import { SectionHeader, SmartImage, StatusPill, SyntheticBadge, Tag, cx } from "../components/ui";
import { BrowserFrame, ProjectVisual } from "../components/ProjectVisual";

export default function Projects({ onOpen }: { onOpen: (slug: string) => void }) {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p !== featured);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative isolate overflow-hidden bg-navy-900 py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_100%_0%,rgb(48_32_79/0.7),transparent_60%)]" />
        <div className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_40%)]" />
      </div>

      <div className="container-x">
        <SectionHeader
          id="projects-title"
          index="04"
          eyebrow="How I solve problems"
          title={
            <>
              Featured projects. <em className="text-lavender-300">The work, not just the tools.</em>
            </>
          }
          intro="Each project follows the same thread: a real problem, a simple plan, a working solution and evidence you can check. Every app is live, so you can try it yourself."
          dark
        />

        {/* Method */}
        <ol className="reveal mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label="My problem-solving approach">
          {method.map((m, i) => (
            <li key={m.title} className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-7 place-items-center rounded-full bg-teal-500 font-mono text-[0.7rem] font-semibold text-navy-950">{i + 1}</span>
                <h3 className="font-display text-lg text-white">{m.title}</h3>
              </div>
              <p className="mt-3 text-[0.83rem] leading-relaxed text-white/65">{m.text}</p>
              <p className="mt-3 border-t border-white/10 pt-3 text-[0.75rem] italic leading-snug text-lavender-200/80">{m.example}</p>
            </li>
          ))}
        </ol>

        {/* Portfolio stats */}
        <dl className="reveal mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {projectStats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-navy-900/95 p-5 sm:p-6">
              <dt className="mt-1 text-sm text-white/70">
                {s.label}
                {s.note && <span className="mt-1 block font-mono text-[0.62rem] tracking-wide text-white/40">{s.note}</span>}
              </dt>
              <dd className="font-display text-3xl font-medium text-white sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>

        {/* Featured */}
        <FeaturedProject project={featured} onOpen={onOpen} />

        {/* Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <ProjectCard key={p.slug} project={p} onOpen={onOpen} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProject({ project: p, onOpen }: { project: Project; onOpen: (s: string) => void }) {
  const [shot, setShot] = useState(0);
  const current = p.screenshots[shot];
  return (
    <article className="reveal mt-16 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-violet-900/80 to-navy-800/60 p-3 sm:p-4">
      <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
        <div className="min-w-0">
          <BrowserFrame label={`${p.title.toLowerCase()} · ${current?.caption ?? ""}`}>
            <div className="relative aspect-[16/10] bg-paper">
              {current && (
                <SmartImage
                  key={current.src}
                  sources={[current.src]}
                  alt={current.alt}
                  className="absolute inset-0 size-full object-cover object-top"
                  fallback={<ProjectVisual project={p} className="absolute inset-0" />}
                />
              )}
            </div>
          </BrowserFrame>
          {p.screenshots.length > 1 && (
            <div className="scroll-thin mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label={`${p.title} screenshots`}>
              {p.screenshots.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  aria-selected={i === shot}
                  aria-label={s.caption ?? s.alt}
                  onClick={() => setShot(i)}
                  className={cx(
                    "relative h-14 w-24 shrink-0 overflow-hidden rounded-lg ring-2 transition",
                    i === shot ? "ring-teal-400" : "opacity-60 ring-transparent hover:opacity-100",
                  )}
                >
                  <img src={s.src} alt="" loading="lazy" className="size-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
          {p.dataNote && (
            <p className="mt-3 flex flex-wrap items-center gap-2 px-1 text-[0.72rem] text-white/50">
              <SyntheticBadge /> Screenshots use synthetic demonstration data.
            </p>
          )}
          <div className="mt-6 px-1">
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-teal-300">Evidence</span>
            <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {p.evidence.map((m) => (
                <div key={m.label} className="flex flex-col-reverse rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/10">
                  <dt className="text-[0.7rem] leading-snug text-white/60">{m.label}{m.synthetic && <span className="mt-1 block"><SyntheticBadge /></span>}</dt>
                  <dd className="font-display text-2xl text-white">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>

        </div>

        <div className="flex min-w-0 flex-col p-3 sm:p-4 lg:py-6 lg:pr-6">
          <div className="flex flex-wrap items-center gap-3">
            <StatusPill tone={p.status.tone} label={p.status.label} />
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-teal-300">Featured project</span>
          </div>
          <h3 className="mt-5 text-4xl font-medium text-white">{p.title}</h3>
          <p className="mt-1 text-[0.95rem] text-lavender-200">{p.subtitle}</p>

          <ol className="mt-6 space-y-4 border-l border-white/10 pl-5">
            {[
              ["Problem", p.simple.problem],
              ["Approach", p.simple.approach],
              ["Solution", p.simple.solution],
            ].map(([k, v]) => (
              <li key={k} className="relative">
                <span aria-hidden className="absolute -left-[25px] top-1.5 size-2 rounded-full bg-teal-400 ring-4 ring-navy-900" />
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-teal-300">{k}</span>
                <p className="mt-1 text-sm leading-relaxed text-white/75">{v}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {p.tech.map((t) => <Tag key={t} dark>{t}</Tag>)}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
            <button
              type="button"
              onClick={() => onOpen(p.slug)}
              className="group inline-flex items-center gap-2 rounded-full bg-teal-500 px-5 py-3 text-sm font-semibold text-navy-950 transition hover:-translate-y-0.5 hover:bg-teal-400"
            >
              Read the case study <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
            </button>
            {p.links.map((l) => <ProjectLink key={l.href} link={l} />)}
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project: p, onOpen, delay }: { project: Project; onOpen: (s: string) => void; delay: number }) {
  return (
    <article
      className="reveal group flex flex-col overflow-hidden rounded-[24px] border md:max-lg:last:odd:col-span-2 border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]"
      style={{ ["--d" as string]: `${delay}ms` }}
    >
      <div className="p-2.5 pb-0">
        <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
          <ProjectVisual project={p} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <StatusPill tone={p.status.tone} label={p.status.label} />
        <h3 className="mt-4 text-2xl font-medium text-white">{p.title}</h3>
        <p className="text-sm text-lavender-200">{p.subtitle}</p>
        <dl className="mt-5 space-y-3">
          {[
            ["Problem", p.simple.problem],
            ["Approach", p.simple.approach],
            ["Solution", p.simple.solution],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-teal-300">{k}</dt>
              <dd className="mt-1 text-[0.88rem] leading-relaxed text-white/70">{v}</dd>
            </div>
          ))}
        </dl>

        <dl className="mt-6 flex flex-wrap gap-2">
          {p.evidence
            .filter((m) => m.value !== "Live")
            .slice(0, 3)
            .map((m) => (
              <div key={m.label} className="flex flex-row-reverse items-baseline justify-end gap-1.5 rounded-lg bg-white/[0.05] px-2.5 py-1.5 ring-1 ring-white/10">
                <dt className="text-[0.7rem] text-white/55">{m.label}</dt>
                <dd className="font-display text-base text-white">{m.value}</dd>
              </div>
            ))}
        </dl>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.tech.slice(0, 5).map((t) => <Tag key={t} dark>{t}</Tag>)}
          {p.tech.length > 5 && <Tag dark>+{p.tech.length - 5}</Tag>}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5 md:mt-auto">
          <button
            type="button"
            onClick={() => onOpen(p.slug)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[0.82rem] font-semibold text-navy-900 transition hover:bg-lavender-100"
            aria-label={`Open case study: ${p.title}`}
          >
            Case study <ArrowRight className="size-3.5" />
          </button>
          {p.links.map((l) => <ProjectLink key={l.href} link={l} compact />)}
        </div>
      </div>
    </article>
  );
}

export function ProjectLink({ link, compact, light }: { link: LinkItem; compact?: boolean; light?: boolean }) {
  const isSource = link.kind === "source";
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cx(
        "inline-flex items-center gap-2 rounded-full font-semibold transition",
        compact ? "px-3 py-2 text-[0.8rem]" : "px-5 py-3 text-sm",
        light
          ? link.kind === "live"
            ? "bg-violet-800 text-white hover:bg-violet-700"
            : "text-navy-900 ring-1 ring-navy-900/15 hover:ring-navy-900/40"
          : link.kind === "live"
            ? "bg-teal-500/15 text-teal-200 ring-1 ring-teal-400/40 hover:bg-teal-500/25"
            : "text-white/80 ring-1 ring-white/20 hover:text-white hover:ring-white/50",
      )}
    >
      {isSource ? <Github className="size-4" /> : null}
      {link.label}
      {!isSource && <ArrowUpRight className="size-3.5" />}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
