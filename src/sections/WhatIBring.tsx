import { Atom, Factory, LineChart, MessagesSquare, SearchCheck } from "lucide-react";
import { strengths } from "../content/skills";
import { SectionHeader, Tag, cx } from "../components/ui";

const icons = [Atom, Factory, LineChart, SearchCheck, MessagesSquare];

export default function WhatIBring() {
  return (
    <section aria-labelledby="bring-title" className="relative isolate overflow-hidden bg-violet-900 py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_10%_0%,rgb(70_49_111/0.9),transparent_60%),radial-gradient(700px_400px_at_100%_100%,rgb(16_23_42/0.95),transparent_60%)]" />
        <div className="grid-lines absolute inset-0 opacity-70" />
      </div>
      <div className="container-x">
        <SectionHeader
          id="bring-title"
          index="02"
          eyebrow="Differentiators"
          title={
            <>
              What I bring <em className="text-lavender-300">to the table</em>
            </>
          }
          intro="A scientist’s discipline, combined with growing digital capability and the communication skills of an educator."
          dark
        />

        <div className="mt-14 grid gap-5 md:grid-cols-6">
          {strengths.map((s, i) => {
            const Icon = icons[i];
            return (
              <article
                key={s.title}
                className={cx(
                  "reveal card-dark group relative overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-teal-400/40 hover:bg-white/[0.06]",
                  i < 3 ? "md:col-span-2" : "md:col-span-3",
                )}
                style={{ ["--d" as string]: `${i * 70}ms` }}
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/70 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-teal-500/25 to-lavender-300/10 text-teal-300 ring-1 ring-white/10">
                    <Icon className="size-6" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-xs text-white/30">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-medium text-white">{s.title}</h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-white/65">{s.text}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => <Tag key={t} dark>{t}</Tag>)}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
