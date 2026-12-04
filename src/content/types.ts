/* Shared types for all editable content. You normally only edit the other files in /src/content. */

export type LinkKind = "live" | "source" | "demo" | "document" | "external";

export interface LinkItem {
  label: string;
  href: string;
  kind?: LinkKind;
}

export interface Metric {
  value: string;
  label: string;
  /** Where the number comes from, shown in small print. Keep every metric traceable. */
  note?: string;
  /** Set true when the number describes synthetic demonstration data. A visible label is added. */
  synthetic?: boolean;
}

export interface Screenshot {
  /** Path inside /public, e.g. "/media/projects/fluidiq/01_overview.png" */
  src: string;
  alt: string;
  caption?: string;
}

export type ProgressState = "done" | "current" | "next";

export interface ProjectFinding {
  label: string;
  value: string;
  detail: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  /** "live" = deployed, "dev" = in development, "done" = completed analysis/work */
  status: { label: string; tone: "live" | "dev" | "done" };
  featured?: boolean;
  /** The short, plain-English version shown on cards and at the top of each case study. */
  simple: { problem: string; approach: string; solution: string };
  summary: string;
  problem: string;
  whyItMatters: string;
  approach: string[];
  built: string[];
  contribution: string;
  tech: string[];
  evidence: Metric[];
  findings?: ProjectFinding[];
  progress?: { label: string; state: ProgressState }[];
  limitations?: string[];
  dataNote?: string;
  screenshots: Screenshot[];
  links: LinkItem[];
  /** Short formula/visual text used on the card when no screenshot exists yet. */
  visualHint?: string;
}

export type SkillLevel = "established" | "applied" | "developing";

export interface SkillGroup {
  title: string;
  icon: "flask" | "database" | "app" | "brain";
  skills: { name: string; level: SkillLevel }[];
}

export type CredentialStatus = "Completed" | "In Progress" | "Planned";

export interface Credential {
  title: string;
  issuer?: string;
  date?: string;
  credentialId?: string;
  verifyUrl?: string;
  /** Image or PDF path inside /public, e.g. "/media/certificates/spss.jpg" */
  file?: string;
  status: CredentialStatus;
}
