import { about, storyRail } from "../content/profile";
import { SectionHeader } from "../components/ui";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              id="about-title"
              index="01"
              eyebrow="About me"
              title={
                <>
                  From the laboratory bench to <em className="text-violet-800">industrial data</em>
                </>
              }
            />
            <figure className="reveal mt-10 border-l-2 border-teal-500 pl-6">
              <blockquote className="font-display text-xl italic leading-snug text-navy-900 sm:text-2xl">
                “{about.quote}”
              </blockquote>
            </figure>
            <dl className="reveal mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {about.facts.map((f) => (
                <div key={f.label} className="bg-white p-5">
                  <dt className="eyebrow text-[0.62rem] text-teal-700">{f.label}</dt>
                  <dd className="mt-2 text-sm font-medium leading-snug text-navy-900">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-14">
            <article className="reveal">
              <h3 className="flex items-center gap-3 text-2xl font-medium text-navy-900">
                <span className="font-mono text-xs text-violet-700">A.</span> Who I am
              </h3>
              <div className="mt-5 space-y-5 text-[1.05rem] leading-[1.8] text-charcoal/85">
                {about.who.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </article>

            <article id="about-why" className="reveal relative scroll-mt-28 overflow-hidden rounded-3xl bg-gradient-to-br from-violet-900 to-navy-900 p-8 text-white sm:p-10">
              <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
              <div className="relative">
                <h3 className="flex items-center gap-3 text-2xl font-medium">
                  <span className="font-mono text-xs text-teal-300">B.</span> Why this direction
                </h3>
                <div className="mt-5 space-y-5 text-[1.02rem] leading-[1.8] text-white/80">
                  {about.why.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* One-minute story rail */}
        <nav aria-label="My story in one minute" className="reveal mt-24">
          <p className="eyebrow text-center text-mist">My story in one minute</p>
          <ol className="relative mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0">
            <span aria-hidden className="absolute left-[8%] right-[8%] top-5 hidden h-px bg-gradient-to-r from-teal-500/0 via-teal-500/50 to-violet-700/0 lg:block" />
            {storyRail.map((s) => (
              <li key={s.step} className="relative">
                <a href={s.href} className="group flex h-full flex-col items-start rounded-2xl p-4 transition hover:bg-paper lg:items-center lg:text-center">
                  <span className="relative grid size-10 place-items-center rounded-full bg-white font-mono text-xs font-semibold text-violet-800 ring-1 ring-line transition group-hover:bg-violet-800 group-hover:text-white group-hover:ring-violet-800">
                    {s.step}
                  </span>
                  <span className="mt-4 font-display text-[1.05rem] font-medium text-navy-900">{s.title}</span>
                  <span className="mt-1 text-[0.8rem] leading-snug text-mist">{s.text}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
