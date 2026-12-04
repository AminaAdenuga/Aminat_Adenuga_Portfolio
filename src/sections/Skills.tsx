import { AppWindow, BrainCircuit, Database, FlaskConical } from "lucide-react";
import { skillGroups } from "../content/skills";
import type { SkillLevel } from "../content/types";
import { SectionHeader, cx } from "../components/ui";

const icons = { flask: FlaskConical, database: Database, app: AppWindow, brain: BrainCircuit };

const levels: Record<SkillLevel, { label: string; desc: string }> = {
  established: { label: "Established", desc: "Academic and professional depth" },
  applied: { label: "Applied", desc: "Used in completed or working projects" },
  developing: { label: "Developing", desc: "Actively learning, early practical use" },
};

function LevelMark({ level }: { level: SkillLevel }) {
  return (
    <span aria-hidden className="relative inline-flex size-3 shrink-0">
      {level === "established" && <span className="size-3 rounded-full bg-violet-800" />}
      {level === "applied" && <span className="size-3 rounded-full bg-teal-500" />}
      {level === "developing" && <span className="size-3 rounded-full border-2 border-dashed border-teal-600" />}
    </span>
  );
}

export default function Skills() {
  return (
    <section aria-labelledby="skills-title" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            id="skills-title"
            index="03"
            eyebrow="Technical skills"
            title="Grounded in science, growing in data"
            intro="No percentages or invented scores. Each skill is labelled by the evidence behind it."
          />
          <ul className="reveal flex flex-wrap gap-x-6 gap-y-3 rounded-2xl border border-line bg-white px-5 py-4" aria-label="Skill level key">
            {(Object.keys(levels) as SkillLevel[]).map((l) => (
              <li key={l} className="flex items-center gap-2.5">
                <LevelMark level={l} />
                <span className="text-sm">
                  <strong className="font-semibold text-navy-900">{levels[l].label}</strong>
                  <span className="block text-[0.72rem] text-mist">{levels[l].desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {skillGroups.map((g, gi) => {
            const Icon = icons[g.icon];
            return (
              <article
                key={g.title}
                className="reveal card-light p-7"
                style={{ ["--d" as string]: `${gi * 70}ms` }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={cx(
                      "grid size-11 place-items-center rounded-xl ring-1",
                      gi % 2 ? "bg-teal-500/10 text-teal-700 ring-teal-600/20" : "bg-violet-800/10 text-violet-800 ring-violet-800/15",
                    )}
                  >
                    <Icon className="size-5" strokeWidth={1.7} />
                  </span>
                  <h3 className="text-xl font-medium text-navy-900">{g.title}</h3>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li
                      key={s.name}
                      className={cx(
                        "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[0.84rem] font-medium",
                        s.level === "developing"
                          ? "border border-dashed border-teal-600/45 bg-white text-navy-800"
                          : "bg-paper text-navy-900 ring-1 ring-line",
                      )}
                    >
                      <LevelMark level={s.level} />
                      {s.name}
                      <span className="sr-only">({levels[s.level].label})</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
