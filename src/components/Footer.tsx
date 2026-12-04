import { ArrowUp } from "lucide-react";
import { profile } from "../content/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 py-10 text-white/55">
      <div className="container-x flex flex-col items-center justify-between gap-6 text-sm sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-base text-white">{profile.fullName}</p>
          <p className="mt-1 text-xs">Industrial Chemist · Energy Operations · Digitalisation & Data Analytics</p>
        </div>
        <p className="text-xs">© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
        <a href="#home" className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white/70 ring-1 ring-white/15 transition hover:text-white hover:ring-white/40">
          <ArrowUp className="size-3.5" /> Back to top
        </a>
      </div>
    </footer>
  );
}
