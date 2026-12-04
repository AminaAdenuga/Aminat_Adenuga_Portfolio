import { BadgeCheck, Trophy } from "lucide-react";
import { achievements, certifications } from "../content/credentials";
import { SectionHeader } from "../components/ui";
import { CredentialLinks, StatusBadge } from "../components/CredentialRow";

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="cert-title" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          id="cert-title"
          index="08"
          eyebrow="Certifications & achievements"
          title={
            <>
              Recognised for <em className="text-violet-800">excellence</em> and continuous learning
            </>
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((c, i) => (
              <article key={c.title} className="reveal card-light flex flex-col p-6" style={{ ["--d" as string]: `${i * 60}ms` }}>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-teal-500/10 text-teal-700 ring-1 ring-teal-600/20">
                    <BadgeCheck className="size-5" />
                  </span>
                  <StatusBadge status={c.status} />
                </div>
                <h3 className="mt-5 text-lg font-medium leading-snug text-navy-900">{c.title}</h3>
                <p className="mt-2 text-sm text-mist">{c.issuer}</p>
                <div className="mt-auto pt-4">
                  {c.date && <p className="font-mono text-xs text-teal-700">{c.date}</p>}
                  {c.credentialId && <p className="mt-1 font-mono text-[0.68rem] text-mist">ID: {c.credentialId}</p>}
                  <CredentialLinks c={c} />
                </div>
              </article>
            ))}
          </div>

          <aside className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-800 via-violet-900 to-navy-900 p-8 text-white" style={{ ["--d" as string]: "120ms" }}>
            <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
            <div className="relative">
              <span className="grid size-12 place-items-center rounded-2xl bg-teal-500/20 text-teal-300 ring-1 ring-teal-400/30">
                <Trophy className="size-6" />
              </span>
              <h3 className="mt-6 text-2xl font-medium">Achievements</h3>
              <ul className="mt-6 space-y-5">
                {achievements.map((a) => (
                  <li key={a.title} className="border-l-2 border-teal-400/60 pl-4">
                    <p className="font-display text-lg leading-snug">{a.title}</p>
                    <p className="mt-1 text-sm text-white/60">
                      {a.org} · {a.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
