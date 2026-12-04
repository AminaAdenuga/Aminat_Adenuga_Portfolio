import { Briefcase } from "lucide-react";
import { experience, transferable } from "../content/career";
import { SectionHeader } from "../components/ui";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-white py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            id="experience-title"
            index="05"
            eyebrow="Experience & leadership"
            title={
              <>
                Teaching, representing and <em className="text-violet-800">organising</em>
              </>
            }
            intro="My roles at Ogun State Institute of Technology have built the communication, documentation and coordination skills that technical teams depend on."
          />
          <div className="reveal mt-10 rounded-2xl bg-paper p-6">
            <p className="eyebrow text-[0.62rem] text-teal-700">Transferable capabilities</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {transferable.map((t) => (
                <li key={t} className="rounded-full bg-white px-3.5 py-1.5 text-[0.82rem] font-medium text-navy-900 ring-1 ring-line">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ol className="relative space-y-6 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-px before:bg-gradient-to-b before:from-teal-500 before:via-violet-700/40 before:to-transparent">
          {experience.map((r, i) => (
            <li key={r.title} className="reveal relative pl-14" style={{ ["--d" as string]: `${i * 60}ms` }}>
              <span className="absolute left-0 top-6 grid size-10 place-items-center rounded-full bg-white text-violet-800 ring-1 ring-line">
                <Briefcase className="size-4" />
              </span>
              <article className="card-light p-6 transition hover:-translate-y-0.5 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  {r.period && <span className="font-mono text-[0.72rem] font-medium tracking-wide text-teal-700">{r.period}</span>}
                  {r.current && (
                    <span className="rounded-full bg-teal-500/10 px-2.5 py-0.5 text-[0.68rem] font-semibold text-teal-700 ring-1 ring-teal-600/20">Current</span>
                  )}
                </div>
                <h3 className="mt-2 text-xl font-medium text-navy-900 sm:text-[1.35rem]">{r.title}</h3>
                <p className="text-sm text-mist">{r.organisation}</p>
                <ul className="mt-4 space-y-2 text-[0.93rem] leading-relaxed text-charcoal/85">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-violet-700/60" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {r.skills.map((s) => (
                    <span key={s} className="rounded-md bg-lavender-100 px-2 py-1 font-mono text-[0.68rem] text-violet-800">{s}</span>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
