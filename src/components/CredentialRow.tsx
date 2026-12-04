import { ExternalLink, FileText } from "lucide-react";
import type { Credential } from "../content/types";
import { cx } from "./ui";

export function StatusBadge({ status, dark }: { status: Credential["status"]; dark?: boolean }) {
  const styles = dark
    ? {
        Completed: "bg-teal-500 text-navy-950",
        "In Progress": "bg-lavender-300/20 text-lavender-100 ring-1 ring-lavender-300/50",
        Planned: "text-white/55 border border-dashed border-white/30",
      }
    : {
        Completed: "bg-teal-500/10 text-teal-700 ring-1 ring-teal-600/25",
        "In Progress": "bg-violet-800/10 text-violet-800 ring-1 ring-violet-800/20",
        Planned: "text-mist border border-dashed border-mist/40",
      };
  return (
    <span className={cx("inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[0.66rem] font-semibold", styles[status])}>
      {status}
    </span>
  );
}

/** Verification and certificate links, rendered only when provided. */
export function CredentialLinks({ c, dark }: { c: Credential; dark?: boolean }) {
  if (!c.verifyUrl && !c.file) return null;
  const cls = cx("inline-flex items-center gap-1.5 text-xs font-semibold", dark ? "text-teal-300 hover:text-teal-200" : "text-teal-700 hover:text-violet-800");
  return (
    <div className="mt-3 flex flex-wrap gap-4">
      {c.verifyUrl && (
        <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className={cls}>
          <ExternalLink className="size-3.5" /> Verify credential<span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
      {c.file && (
        <a href={c.file} target="_blank" rel="noopener noreferrer" className={cls}>
          <FileText className="size-3.5" /> View certificate<span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}
