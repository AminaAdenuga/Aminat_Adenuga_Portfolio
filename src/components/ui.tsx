import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

/* ---------------------------------------------------------------- Section header */
export function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  dark = false,
  align = "left",
  id,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <header className={cx("reveal max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p className={cx("eyebrow flex items-center gap-3", align === "center" && "justify-center", dark ? "text-teal-300" : "text-teal-700")}>
        {index && <span className={dark ? "text-lavender-300" : "text-violet-700"}>{index}</span>}
        <span aria-hidden className={cx("h-px w-8", dark ? "bg-teal-400/50" : "bg-teal-600/40")} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cx(
          "mt-4 text-[2.1rem] leading-[1.08] font-medium sm:text-5xl",
          dark ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cx("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-white/70" : "text-mist")}>{intro}</p>
      )}
    </header>
  );
}

/* ---------------------------------------------------------------- Buttons */
type Variant = "primary" | "light" | "outline-dark" | "outline-light" | "ghost-dark" | "violet";

const variants: Record<Variant, string> = {
  primary: "bg-teal-500 text-navy-950 hover:bg-teal-400 shadow-[0_8px_24px_-10px_rgb(78_170_165/0.7)]",
  light: "bg-white text-navy-900 hover:bg-lavender-100",
  violet: "bg-violet-800 text-white hover:bg-violet-700 shadow-[0_10px_24px_-12px_rgb(48_32_79/0.8)]",
  "outline-dark": "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
  "outline-light": "border border-navy-900/15 text-navy-900 hover:border-navy-900/40 hover:bg-navy-900/[0.03]",
  "ghost-dark": "text-white/80 hover:text-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  external,
  download,
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
  download?: string | boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: download === true ? "" : download } : {})}
      className={cx(
        "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5",
        variants[variant],
        className,
      )}
    >
      {children}
      {icon ?? (external ? <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /> : null)}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}

/* ---------------------------------------------------------------- Tags & pills */
export function Tag({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-md px-2 py-1 font-mono text-[0.7rem] font-medium tracking-wide",
        dark ? "bg-white/[0.06] text-white/75 ring-1 ring-white/10" : "bg-navy-900/[0.04] text-navy-800 ring-1 ring-navy-900/10",
      )}
    >
      {children}
    </span>
  );
}

export function StatusPill({ tone, label }: { tone: "live" | "dev" | "done"; label: string }) {
  const styles = {
    live: "bg-teal-500/15 text-teal-300 ring-teal-400/30",
    dev: "bg-lavender-300/15 text-lavender-200 ring-lavender-300/30",
    done: "bg-white/10 text-white/85 ring-white/20",
  }[tone];
  const dot = { live: "bg-teal-400", dev: "bg-lavender-300", done: "bg-white/80" }[tone];
  return (
    <span className={cx("inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1", styles)}>
      <span className="relative flex size-2">
        {tone === "live" && <span className={cx("absolute inline-flex size-full rounded-full animate-pulse-ring", dot)} />}
        <span className={cx("relative inline-flex size-2 rounded-full", dot)} />
      </span>
      {label}
    </span>
  );
}

export function SyntheticBadge() {
  return (
    <span className="inline-flex items-center rounded bg-amber-300/15 px-1.5 py-0.5 font-mono text-[0.6rem] font-semibold tracking-wider text-amber-200 ring-1 ring-amber-300/30">
      SYNTHETIC DEMO DATA
    </span>
  );
}

/* ---------------------------------------------------------------- Smart image
   Tries each source in order; if none load, renders the fallback. Never distorts:
   uses object-fit (cover for portraits, contain for screenshots). */
export function SmartImage({
  sources,
  alt,
  className,
  style,
  fallback,
  loading = "lazy",
  onResolved,
}: {
  sources: string[];
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallback: ReactNode;
  loading?: "lazy" | "eager";
  onResolved?: (src: string | null) => void;
}) {
  const [i, setI] = useState(0);
  const key = sources.join("|");
  useEffect(() => setI(0), [key]);
  const failed = i >= sources.length;
  useEffect(() => {
    if (failed) onResolved?.(null);
  }, [failed, onResolved]);
  if (failed) return <>{fallback}</>;
  return (
    <img
      key={sources[i]}
      src={sources[i]}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      style={style}
      onLoad={() => onResolved?.(sources[i])}
      onError={() => setI((n) => n + 1)}
    />
  );
}

export const isDev = import.meta.env.DEV;
