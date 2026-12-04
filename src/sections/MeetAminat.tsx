import { useEffect, useRef, useState } from "react";
import { ChevronDown, Film, Pause, Play } from "lucide-react";
import { profile } from "../content/profile";
import { SectionHeader, SmartImage, cx, isDev } from "../components/ui";

const points = ["Who I am", "What makes my background different", "The value I hope to bring"];

export default function MeetAminat() {
  return (
    <section id="meet" aria-labelledby="meet-title" className="relative overflow-hidden bg-paper py-24 sm:py-28">
      <div aria-hidden className="grid-lines-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeader
            id="meet-title"
            eyebrow="30-second introduction"
            title={
              <>
                Meet <em className="text-violet-800">Aminat</em>
              </>
            }
            intro="Beyond my qualifications and projects, here’s a little about who I am, what makes my background different and the value I hope to bring to an organisation."
          />
          <ul className="reveal mt-8 space-y-3">
            {points.map((p, i) => (
              <li key={p} className="flex items-center gap-4 text-[0.95rem] text-navy-900">
                <span className="grid size-8 place-items-center rounded-full bg-white font-mono text-xs text-teal-700 ring-1 ring-line">
                  0{i + 1}
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <VideoPlayer />
      </div>
    </section>
  );
}

function VideoPlayer() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const v = profile.video;

  // A <video> with no playable source reports NETWORK_NO_SOURCE; check after metadata attempts.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (el.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setMissing(true);
    };
    const t = window.setTimeout(check, 2500);
    return () => window.clearTimeout(t);
  }, [preview]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => setMissing(true));
    } else el.pause();
  };

  const showPlaceholder = missing && !preview;

  return (
    <div className="reveal relative" style={{ ["--d" as string]: "120ms" }}>
      <div aria-hidden className="absolute -inset-4 -z-0 rounded-[34px] bg-gradient-to-br from-violet-800/25 via-lavender-300/20 to-teal-500/20 blur-xl" />
      <div className="relative overflow-hidden rounded-[26px] bg-navy-900 p-2 shadow-[0_30px_60px_-30px_rgb(16_23_42/0.6)] ring-1 ring-navy-900/10">
        <div className="flex items-center justify-between px-3 pb-2 pt-1">
          <span className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white/50">
            <span className={cx("size-1.5 rounded-full", playing ? "bg-teal-400" : "bg-white/40")} />
            Video pitch
          </span>
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white/40">≈ 0:30</span>
        </div>

        <div className="relative aspect-video overflow-hidden rounded-[20px] bg-gradient-to-br from-violet-900 to-navy-950">
          {showPlaceholder ? (
            <VideoPlaceholder onPick={(url) => { setPreview(url); setMissing(false); }} />
          ) : (
            <>
              <video
                ref={ref}
                key={preview ?? "default"}
                className="absolute inset-0 size-full object-contain"
                poster={preview ? undefined : v.poster}
                preload="metadata"
                playsInline
                controls={started}
                onPlay={() => { setStarted(true); setPlaying(true); }}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                aria-label="Thirty-second video introduction from Aminat Adenuga"
              >
                {preview ? (
                  <source src={preview} />
                ) : (
                  <>
                    <source src={v.webm} type="video/webm" />
                    <source src={v.mp4} type="video/mp4" onError={() => setMissing(true)} />
                    <track kind="captions" src={v.captions} srcLang="en" label="English" />
                  </>
                )}
              </video>
              {!started && (
                <button
                  type="button"
                  onClick={toggle}
                  className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent"
                  aria-label="Play video introduction"
                >
                  <span className="relative grid size-20 place-items-center">
                    <span className="absolute inset-0 animate-pulse-ring rounded-full bg-teal-400/60" />
                    <span className="relative grid size-20 place-items-center rounded-full bg-teal-500 text-navy-950 shadow-2xl transition group-hover:scale-105">
                      <Play className="ml-1 size-8 fill-current" />
                    </span>
                  </span>
                  <span className="absolute bottom-5 left-6 text-left">
                    <span className="block font-display text-xl text-white">Hello, I’m Aminat.</span>
                    <span className="text-sm text-white/70">Press play. Sound starts only when you choose.</span>
                  </span>
                </button>
              )}
            </>
          )}
        </div>

        {!showPlaceholder && started && (
          <div className="flex items-center gap-3 px-3 pb-1 pt-3">
            <button
              type="button"
              onClick={toggle}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
            >
              {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
              {playing ? "Pause" : "Play"}
            </button>
          </div>
        )}
      </div>

      {v.transcript.length > 0 && (
        <details className="group mt-5 rounded-2xl border border-line bg-white px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-navy-900">
            Read the transcript
            <ChevronDown className="size-4 transition group-open:rotate-180" />
          </summary>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-mist">
            {v.transcript.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </details>
      )}
    </div>
  );
}

function VideoPlaceholder({ onPick }: { onPick: (url: string) => void }) {
  return (
    <div className="absolute inset-0 grid place-items-center text-center">
      <SmartImage
        sources={[profile.video.poster]}
        alt=""
        className="absolute inset-0 size-full object-cover opacity-40"
        fallback={<div className="grid-lines absolute inset-0 opacity-70" />}
      />
      <div className="relative px-6">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-white/10 text-lavender-200 ring-1 ring-white/20">
          <Film className="size-7" />
        </span>
        <p className="mt-4 font-display text-xl text-white">Video introduction coming soon</p>
        <p className="mt-1 text-sm text-white/60">In the meantime, my story is just below.</p>
        {isDev && (
          <div className="mt-5 space-y-2 text-xs text-white/55">
            <p>
              Add <code className="text-teal-300">public/media/video/meet-aminat.mp4</code> to publish it.
            </p>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-teal-400/60 px-4 py-2 text-teal-200 hover:bg-white/5">
              Dev preview: try a video file
              <input
                type="file"
                accept="video/mp4,video/webm"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) onPick(URL.createObjectURL(f));
                }}
              />
            </label>
          </div>
        )}
      </div>
    </div>
  );
}
