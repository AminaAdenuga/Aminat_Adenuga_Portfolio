import { Award, ArrowUpRight } from "lucide-react";
import { research, type ResearchItem } from "../content/research";
import { profile } from "../content/profile";
import { ButtonLink, SectionHeader, cx } from "../components/ui";

const typeStyle: Record<ResearchItem["type"], string> = {
  "Journal article": "bg-teal-500/10 text-teal-700 ring-teal-600/25",
  "Conference paper": "bg-violet-800/10 text-violet-800 ring-violet-800/20",
  "Conference poster": "bg-lavender-100 text-violet-700 ring-lavender-300",
  "Ongoing research": "bg-white text-mist ring-mist/30",
};

/** Bold the portfolio owner's name in author lists. */
function Authors({ text }: { text: string }) {
  const parts = text.split(/(Adenuga, A\. A\.)/);
  return (
    <>
      {parts.map((p, i) => (p === "Adenuga, A. A." ? <strong key={i} className="font-semibold text-navy-900">{p}</strong> : p))}
    </>
  );
}

export default function Research() {
  const counts = {
    journal: research.filter((r) => r.type === "Journal article").length,
    conf: research.filter((r) => r.type.startsWith("Conference")).length,
  };
  return (
    <section id="research" aria-labelledby="research-title" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            id="research-title"
            index="07"
            eyebrow="Research & publications"
            title={
              <>
                Evidence-led science, <em className="text-violet-800">openly shared</em>
              </>
            }
            intro="Environmental analysis, materials and green chemistry: research that trained me to measure carefully, interpret honestly and communicate clearly."
          />
          <div className="reveal flex gap-3">
            <div className="rounded-2xl border border-line px-5 py-4 text-center">
              <p className="font-display text-3xl text-violet-800">{counts.journal}</p>
              <p className="text-xs text-mist">Journal articles</p>
            </div>
            <div className="rounded-2xl border border-line px-5 py-4 text-center">
              <p className="font-display text-3xl text-violet-800">{counts.conf}</p>
              <p className="text-xs text-mist">Conference presentations</p>
            </div>
          </div>
        </div>

        <ol className="mt-14 divide-y divide-line border-y border-line">
          {research.map((r, i) => (
            <li key={r.title} className="reveal group grid gap-4 py-8 transition sm:grid-cols-[110px_1fr] sm:gap-8" style={{ ["--d" as string]: `${i * 40}ms` }}>
              <div>
                <p className="font-display text-3xl text-navy-900/80 transition group-hover:text-violet-800">{r.year}</p>
              </div>
              <article>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={cx("rounded-full px-3 py-1 text-[0.7rem] font-semibold ring-1", typeStyle[r.type])}>{r.type}</span>
                  <span className="font-mono text-[0.68rem] tracking-wide text-mist">{r.theme}</span>
                </div>
                <h3 className="mt-3 text-lg font-medium leading-snug text-navy-900 sm:text-xl">
                  {r.link ? (
                    <a href={r.link} target="_blank" rel="noopener noreferrer" className="hover:text-violet-800 hover:underline">
                      {r.title} <ArrowUpRight className="inline size-4" />
                    </a>
                  ) : (
                    r.title
                  )}
                </h3>
                {r.authors && <p className="mt-2 text-sm text-mist"><Authors text={r.authors} /></p>}
                <p className="mt-1 text-sm italic text-charcoal/80">{r.venue}</p>
                {r.detail && <p className="mt-1 text-xs text-mist">{r.detail}</p>}
                {r.award && (
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-800 to-violet-700 px-3.5 py-1.5 text-xs font-semibold text-white">
                    <Award className="size-3.5 text-teal-300" /> {r.award}
                  </p>
                )}
              </article>
            </li>
          ))}
        </ol>

        <div className="reveal mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink href={profile.social.researchgate} external variant="outline-light">
            View my ResearchGate profile
          </ButtonLink>
          <p className="text-sm text-mist">Full texts and citations are listed on ResearchGate.</p>
        </div>
      </div>
    </section>
  );
}
