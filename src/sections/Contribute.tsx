import { ArrowRight, CheckCircle2 } from "lucide-react";
import { contributionRoles, contributions, softSkills } from "../content/skills";
import { SectionHeader } from "../components/ui";

export default function Contribute() {
  return (
    <section id="contribute" aria-labelledby="contribute-title" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          id="contribute-title"
          index="10"
          eyebrow="Value to an organisation"
          title={
            <>
              How I can <em className="text-violet-800">contribute</em>
            </>
          }
          intro="How I can add value to a team from day one."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <ol className="space-y-4">
            {contributions.map((c, i) => (
              <li
                key={c.title}
                className="reveal group grid gap-4 rounded-2xl border border-line p-6 transition hover:border-violet-800/30 hover:shadow-[0_18px_40px_-24px_rgb(48_32_79/0.45)] sm:grid-cols-[56px_1fr] sm:p-7"
                style={{ ["--d" as string]: `${i * 60}ms` }}
              >
                <span className="font-display text-4xl leading-none text-lavender-300 transition group-hover:text-violet-800">0{i + 1}</span>
                <div>
                  <h3 className="text-xl font-medium text-navy-900">{c.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-charcoal/85">{c.text}</p>
                  <p className="mt-3 inline-flex items-center gap-2 font-mono text-[0.7rem] text-teal-700">
                    <ArrowRight className="size-3" /> Evidence: {c.evidence}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="reveal rounded-3xl border border-line p-7">
              <p className="eyebrow text-[0.62rem] text-teal-700">How I work with people</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Soft skills">
                {softSkills.map((s) => (
                  <li key={s} className="rounded-full bg-lavender-100/70 px-3 py-1.5 text-[0.8rem] font-medium text-violet-900 ring-1 ring-violet-800/10">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal rounded-3xl bg-paper p-7">
              <p className="eyebrow text-[0.62rem] text-teal-700">Areas where I can support</p>
              <ul className="mt-5 space-y-3">
                {contributionRoles.map((r) => (
                  <li key={r} className="flex items-center gap-3 text-[0.95rem] text-navy-900">
                    <CheckCircle2 className="size-4 shrink-0 text-teal-600" /> {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
