import { Award, GraduationCap } from "lucide-react";
import { education } from "../content/career";
import { SectionHeader, cx } from "../components/ui";

export default function Education() {
  /* Show oldest → newest left-to-right to tell the progression story. */
  const items = [...education].reverse();
  return (
    <section id="education" aria-labelledby="education-title" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div aria-hidden className="grid-lines-light absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,transparent)]" />
      <div className="container-x relative">
        <SectionHeader
          id="education-title"
          index="06"
          eyebrow="Education"
          title={
            <>
              A consistent record of <em className="text-violet-800">distinction</em>
            </>
          }
          intro="From laboratory technology to an MSc in Industrial Chemistry: each stage built on the last, with top-tier results throughout."
        />

        <ol className="relative mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-teal-500/20 via-violet-700/40 to-teal-500 lg:block" />
          {items.map((q, i) => {
            const highlight = !!q.honour;
            return (
              <li key={q.award} className="reveal relative" style={{ ["--d" as string]: `${i * 80}ms` }}>
                <div className="flex items-center gap-3">
                  <span
                    className={cx(
                      "relative z-10 grid size-11 place-items-center rounded-full ring-4 ring-paper",
                      q.current ? "bg-teal-500 text-navy-950" : highlight ? "bg-violet-800 text-white" : "bg-white text-violet-800 ring-1",
                    )}
                  >
                    <GraduationCap className="size-5" />
                  </span>
                  <span className="font-mono text-xs font-medium text-mist">{q.period}</span>
                </div>
                <article
                  className={cx(
                    "mt-5 h-[calc(100%-4rem)] rounded-2xl p-6",
                    highlight
                      ? "bg-gradient-to-br from-violet-800 to-violet-950 text-white shadow-[0_24px_50px_-24px_rgb(48_32_79/0.8)]"
                      : "card-light",
                  )}
                >
                  <h3 className={cx("text-xl font-medium leading-tight", highlight ? "text-white" : "text-navy-900")}>{q.award}</h3>
                  <p className={cx("mt-1.5 text-sm", highlight ? "text-white/70" : "text-mist")}>{q.institution}</p>
                  {q.result && (
                    <p className="mt-5">
                      <span className={cx("block font-display text-2xl", highlight ? "text-teal-300" : "text-violet-800")}>{q.result.split(" · ")[0]}</span>
                      {q.result.split(" · ")[1] && (
                        <span className={cx("mt-1 block font-mono text-xs", highlight ? "text-white/70" : "text-mist")}>{q.result.split(" · ")[1]}</span>
                      )}
                    </p>
                  )}
                  {q.honour && (
                    <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-lavender-100 ring-1 ring-white/20">
                      <Award className="size-3.5 text-teal-300" /> {q.honour}
                    </p>
                  )}
                  {q.current && (
                    <p className="mt-4 inline-flex rounded-full bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-teal-600/20">In progress</p>
                  )}
                  {q.note && <p className="mt-4 text-[0.82rem] leading-relaxed text-mist">{q.note}</p>}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
