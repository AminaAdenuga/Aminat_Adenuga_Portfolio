import { useCallback, useState } from "react";
import { ArrowDown, ArrowRight, Award, Download, ImagePlus, Mail } from "lucide-react";
import { profile } from "../content/profile";
import { ButtonLink, SmartImage, isDev } from "../components/ui";
import { HexRing, MeasureScale, ProcessFlow, Viewfinder } from "../components/Motifs";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-navy-900 pt-28 pb-20 sm:pt-36 lg:pb-28"
    >
      {/* Background layers */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(1100px_600px_at_85%_10%,rgb(48_32_79/0.95),transparent_60%),radial-gradient(800px_500px_at_0%_100%,rgb(33_23_53/0.9),transparent_60%)]" />
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <ProcessFlow className="absolute inset-0 h-full w-full opacity-70" />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        {/* Text column */}
        <div>
          <p className="reveal inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/75">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-pulse-ring rounded-full bg-teal-400" />
              <span className="relative inline-flex size-2 rounded-full bg-teal-400" />
            </span>
            {profile.availability}
          </p>

          <h1 id="hero-title" className="reveal mt-7 font-display font-medium text-white" style={{ ["--d" as string]: "80ms" }}>
            <span className="block text-[2.6rem] leading-[1] tracking-tight sm:text-6xl lg:text-[4.4rem]">{profile.surname}</span>
            <span className="text-gradient block pb-1 text-[2.6rem] italic leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.4rem]">
              {profile.givenNames}
            </span>
          </h1>

          <p
            className="reveal mt-6 flex flex-col gap-1.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.14em] text-teal-300 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 xl:text-[0.74rem]"
            style={{ ["--d" as string]: "140ms" }}
          >
            {profile.headline.map((h, i) => (
              <span key={h} className={i === 2 ? "flex items-center gap-3 sm:basis-full" : "flex items-center gap-3"}>
                {i === 1 && <span aria-hidden className="hidden h-3 w-px bg-white/30 sm:block" />}
                {h}
              </span>
            ))}
          </p>

          <p className="reveal mt-7 max-w-xl font-display text-xl leading-snug text-white/90 sm:text-[1.6rem]" style={{ ["--d" as string]: "200ms" }}>
            {profile.intro}
          </p>
          <p className="reveal mt-4 max-w-xl text-[0.98rem] leading-relaxed text-white/60" style={{ ["--d" as string]: "240ms" }}>
            {profile.support}
          </p>

          <div className="reveal mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: "300ms" }}>
            <ButtonLink href="#projects" icon={<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}>
              Explore my projects
            </ButtonLink>
            <ButtonLink
              href={profile.cv.href}
              download={profile.cv.downloadName}
              variant="outline-dark"
              icon={<Download className="size-4" />}
            >
              Download my CV
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost-dark" icon={<Mail className="size-4" />}>
              Contact me
            </ButtonLink>
          </div>

          {/* Achievement indicators styled as instrument readouts */}
          <dl
            className="reveal mt-12 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm"
            style={{ ["--d" as string]: "360ms" }}
          >
            {profile.highlights.map((h) => (
              <div key={h.label} className="flex flex-col-reverse justify-end px-3 py-4 sm:px-5">
                <dt className="mt-1 font-mono text-[0.6rem] uppercase leading-tight tracking-[0.14em] text-white/50 sm:text-[0.66rem]">
                  {h.label}
                </dt>
                <dd className="font-display text-lg font-medium text-white sm:text-2xl">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Portrait column */}
        <Portrait />
      </div>

      <a
        href="#meet"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-white/45 transition hover:text-white lg:flex"
      >
        <ArrowDown className="size-3.5 animate-bounce" /> Scroll
      </a>
    </section>
  );
}

function Portrait() {
  const [preview, setPreview] = useState<string | null>(null);
  const [found, setFound] = useState<boolean | null>(null);
  const onResolved = useCallback((src: string | null) => setFound(!!src), []);
  const sources = preview ? [preview] : profile.photo.sources;

  return (
    <div className="reveal relative mx-auto w-full max-w-[440px] lg:ml-auto" style={{ ["--d" as string]: "200ms" }}>
      <HexRing className="absolute -right-16 -top-14 size-56 text-lavender-300/20" />
      <div aria-hidden className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br from-violet-700/50 via-violet-900/20 to-teal-600/25 blur-2xl" />

      <div className="relative">
        <MeasureScale className="absolute -left-9 top-6 hidden h-[calc(100%-3rem)] w-5 text-teal-300 sm:block" />
        <Viewfinder />
        <figure className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-gradient-to-br from-violet-800 via-violet-900 to-navy-800 ring-1 ring-white/15">
          <SmartImage
            sources={sources}
            alt={profile.photo.alt}
            loading="eager"
            onResolved={onResolved}
            className="absolute inset-0 size-full object-cover"
            style={{ objectPosition: profile.photo.focus }}
            fallback={<PortraitPlaceholder />}
          />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950/60 to-transparent" />
        </figure>

        {/* Floating credential cards */}
        <div className="absolute -bottom-7 -left-4 flex max-w-[250px] animate-float items-center gap-3 rounded-2xl border border-white/15 bg-navy-900/85 px-4 py-3 shadow-2xl backdrop-blur-md sm:-left-10">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/30">
            <Award className="size-5" />
          </span>
          <span className="text-xs leading-snug text-white/80">
            <strong className="block text-[0.82rem] font-semibold text-white">Overall Best Graduating Student</strong>
            Crawford University · 2025
          </span>
        </div>
        <div className="absolute -right-3 top-8 rounded-xl border border-white/15 bg-violet-800/85 px-3.5 py-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-lavender-200 shadow-xl backdrop-blur-md sm:-right-8">
          MSc · in progress
        </div>
      </div>

      {isDev && found === false && !preview && (
        <label className="mt-12 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-teal-400/50 px-4 py-3 text-xs text-teal-200 hover:bg-white/5">
          <ImagePlus className="size-4" />
          Dev preview: try a photo (not saved; see README to add it permanently)
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setPreview(URL.createObjectURL(f));
            }}
          />
        </label>
      )}
    </div>
  );
}

function PortraitPlaceholder() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="grid-lines absolute inset-0 opacity-60" />
      <div className="relative text-center">
        <div className="mx-auto grid size-36 place-items-center rounded-full bg-gradient-to-br from-lavender-300/25 to-teal-500/20 ring-1 ring-white/20">
          <span className="font-display text-6xl font-medium italic text-white/90">AA</span>
        </div>
        <p className="mt-6 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-white/50">Adenuga Aminat Aderonke</p>
        {isDev && (
          <p className="mx-auto mt-3 max-w-[220px] text-xs leading-relaxed text-white/45">
            Add your photo as <code className="text-teal-300">public/media/profile/aminat.jpg</code>
          </p>
        )}
      </div>
    </div>
  );
}
