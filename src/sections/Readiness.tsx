import { Cpu, Flame, Gauge, ShieldCheck } from "lucide-react";
import { readiness } from "../content/credentials";
import { SectionHeader } from "../components/ui";
import { CredentialLinks, StatusBadge } from "../components/CredentialRow";

const icons = { flame: Flame, shield: ShieldCheck, gauge: Gauge, cpu: Cpu };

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
            intro="Complementing my scientific foundation with industry-specific knowledge and technical development relevant to energy and industrial operations."
            dark
          />
          <div className="reveal rounded-2xl border border-white/10 bg-white/[0.04] p-5 lg:max-w-xs">
            <p className="text-sm leading-relaxed text-white/70">
              These are <strong className="text-white">training areas I am pursuing</strong>, not certificates already earned. Each label is updated only when it changes.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <StatusBadge status="Completed" dark />
              <StatusBadge status="In Progress" dark />
              <StatusBadge status="Planned" dark />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {readiness.map((g, gi) => {
            const Icon = icons[g.icon];
            return (
              <article key={g.title} className="reveal card-dark flex flex-col p-7" style={{ ["--d" as string]: `${gi * 70}ms` }}>
                <div className="flex items-center gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-teal-500/25 to-violet-700/30 text-teal-300 ring-1 ring-white/10">
                    <Icon className="size-5" strokeWidth={1.7} />
                  </span>
                  <h3 className="text-xl font-medium text-white">{g.title}</h3>
                </div>
                <ul className="mt-6 divide-y divide-white/[0.07]">
                  {g.items.map((c) => (
                    <li key={c.title} className="py-3">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[0.92rem] text-white/85">{c.title}</span>
                        <StatusBadge status={c.status} dark />
                      </div>
                      {(c.issuer || c.date || c.credentialId) && (
                        <p className="mt-1 font-mono text-[0.68rem] text-white/45">
                          {[c.issuer, c.date, c.credentialId && `ID ${c.credentialId}`].filter(Boolean).join(" · ")}
                        </p>
                      )}
                      <CredentialLinks c={c} dark />
                    </li>
                  ))}
                </ul>
                {g.related && <p className="mt-auto pt-5 text-[0.78rem] italic leading-relaxed text-lavender-200/80">{g.related}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
