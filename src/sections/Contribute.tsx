import { ArrowRight, CheckCircle2 } from "lucide-react";
import { contributionRoles, contributions } from "../content/skills";
import { SectionHeader } from "../components/ui";

const summary = [
  "A strong scientific foundation",
  "Understands technical information",
  "Developing relevant digital capabilities",
  "Shows initiative through practical projects",
];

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
          intro="Realistic contributions for internships, graduate trainee programmes and assistant roles. I will learn from experienced colleagues while adding value from day one."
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
            <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-800 to-navy-900 p-7 text-white">
              <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
              <div className="relative">
                <p className="eyebrow text-[0.62rem] text-teal-300">In short</p>
                <p className="mt-4 font-display text-2xl leading-snug">
                  An early-career professional with a clear direction and the potential to grow inside an industrial organisation.
                </p>
                <ul className="mt-6 space-y-2.5">
                  {summary.map((s) => (
                    <li key={s} className="flex items-center gap-3 text-sm text-white/80">
                      <span className="size-1.5 rounded-full bg-teal-400" /> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
