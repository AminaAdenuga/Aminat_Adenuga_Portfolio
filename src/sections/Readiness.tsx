import { Cpu, Flame, ShieldCheck } from "lucide-react";
import { nextCertifications } from "../content/credentials";
import { SectionHeader } from "../components/ui";
import { CredentialLinks, StatusBadge } from "../components/CredentialRow";

const icons = { flame: Flame, shield: ShieldCheck, cpu: Cpu };

export default function Readiness() {
  return (
    <section id="readiness" aria-labelledby="readiness-title" className="relative isolate overflow-hidden bg-navy-900 py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(800px_500px_at_0%_0%,rgb(48_32_79/0.8),transparent_60%),radial-gradient(700px_400px_at_100%_100%,rgb(78_170_165/0.12),transparent_60%)]" />
        <div className="grid-lines absolute inset-0 opacity-60" />
      </div>
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            id="readiness-title"
            index="09"
            eyebrow="Professional development"
            title={
              <>
                Energy & industry <em className="text-lavender-300">readiness</em>
              </>
            }
            intro="Three focused certifications I am taking next, chosen to connect my chemistry and data work to energy and industrial operations."
            dark
          />
          <div className="reveal rounded-2xl border border-white/10 bg-white/[0.04] p-5 lg:max-w-xs">
            <p className="text-sm leading-relaxed text-white/70">
              These are <strong className="text-white">planned</strong>, not certificates already earned. Each label changes only when I start or finish the course.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <StatusBadge status="Completed" dark />
              <StatusBadge status="In Progress" dark />
              <StatusBadge status="Planned" dark />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {nextCertifications.map((c, i) => {
            const Icon = icons[c.icon];
            return (
              <article key={c.title} className="reveal card-dark flex flex-col p-7" style={{ ["--d" as string]: `${i * 70}ms` }}>
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-teal-500/25 to-violet-700/30 text-teal-300 ring-1 ring-white/10">
                    <Icon className="size-5" strokeWidth={1.7} />
                  </span>
                  <StatusBadge status={c.status} dark />
                </div>
                <p className="mt-6 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-teal-300">{c.area}</p>
                <h3 className="mt-2 text-xl font-medium text-white">{c.title}</h3>
                <p className="mt-1 text-[0.85rem] text-lavender-200">
                  {[c.issuer, c.date, c.credentialId && `ID ${c.credentialId}`].filter(Boolean).join(" · ")}
                </p>
                <p className="mt-5 text-[0.9rem] leading-relaxed text-white/65">{c.why}</p>
                <div className="mt-auto">
                  <CredentialLinks c={c} dark />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
