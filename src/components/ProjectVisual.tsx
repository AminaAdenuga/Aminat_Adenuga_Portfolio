import { ImageOff } from "lucide-react";
import type { Project } from "../content/types";
import { SmartImage, cx } from "./ui";
import { HexRing } from "./Motifs";

/** Browser-style frame around a screenshot. */
export function BrowserFrame({ children, label, className }: { children: React.ReactNode; label?: string; className?: string }) {
  return (
    <div className={cx("overflow-hidden rounded-xl bg-navy-950 ring-1 ring-white/10", className)}>
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-3 py-2">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        {label && <span className="ml-2 truncate font-mono text-[0.6rem] tracking-wide text-white/40">{label}</span>}
      </div>
      {children}
    </div>
  );
}

/** Card visual: first screenshot if present, otherwise a designed technical placeholder. */
export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  const shot = project.screenshots[0];
  const generated = <GeneratedVisual project={project} />;
  return (
    <div className={cx("relative aspect-[16/10] overflow-hidden", className)}>
      {shot ? (
        <SmartImage
          sources={[shot.src]}
          alt={shot.alt}
          className="absolute inset-0 size-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
          fallback={generated}
        />
      ) : (
        generated
      )}
    </div>
  );
}

function GeneratedVisual({ project }: { project: Project }) {
  const steps = project.slug === "logintel" ? ["Paper log", "OCR", "Review", "Record"] : null;
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-violet-800 via-violet-900 to-navy-900">
      <div className="grid-lines absolute inset-0" />
      <div className="absolute -right-10 -top-10 size-48 rounded-full bg-teal-500/20 blur-3xl" />
      <HexRing className="absolute -bottom-10 -right-6 size-44 text-lavender-300/15 transition duration-700 group-hover:rotate-12" />
      <div className="relative flex h-full flex-col justify-between p-6">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-lavender-300/80">{project.title}</span>
        {steps ? (
          <div className="flex items-center gap-1.5 sm:gap-2">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-1.5 sm:gap-2">
                <span className={cx("rounded-lg px-2.5 py-1.5 font-mono text-[0.65rem] ring-1", i === steps.length - 1 ? "bg-teal-500/20 text-teal-200 ring-teal-400/40" : "bg-white/5 text-white/75 ring-white/15")}>
                  {s}
                </span>
                {i < steps.length - 1 && <span className="h-px w-3 bg-teal-400/60 sm:w-5" />}
              </div>
            ))}
          </div>
        ) : (
          <div>
            <p className="font-mono text-lg text-white/90 sm:text-xl">{project.visualHint}</p>
            <p className="mt-2 text-xs text-white/50">{project.subtitle}</p>
          </div>
        )}
        <span className="flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-white/35">
          <ImageOff className="size-3" /> Screenshot coming soon
        </span>
      </div>
    </div>
  );
}
