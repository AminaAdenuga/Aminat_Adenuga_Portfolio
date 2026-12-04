import { useState } from "react";
import { ArrowUpRight, BookOpen, Check, Copy, Download, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { profile } from "../content/profile";
import { ButtonLink, SectionHeader } from "../components/ui";
import { HexRing } from "../components/Motifs";

const channels = [
  { label: "LinkedIn", value: "aminat-adenuga", href: profile.social.linkedin, Icon: Linkedin },
  { label: "GitHub", value: "AminaAdenuga", href: profile.social.github, Icon: Github },
  { label: "ResearchGate", value: "Aminat-Adenuga-2", href: profile.social.researchgate, Icon: BookOpen },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-violet-950 py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(900px_600px_at_20%_0%,rgb(48_32_79/1),transparent_65%),radial-gradient(700px_500px_at_100%_100%,rgb(16_23_42/1),transparent_60%)]" />
        <div className="grid-lines absolute inset-0 opacity-70" />
        <HexRing className="absolute -right-24 top-10 size-96 text-lavender-300/10" />
      </div>

      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <SectionHeader
            id="contact-title"
            index="11"
            eyebrow="Let's connect"
            title={
              <>
                Let’s turn technical information into <em className="text-teal-300">better decisions</em>
              </>
            }
            intro="I’m open to opportunities where my background in chemistry, data and communication can make a difference, in energy, industry, laboratories, research or data. If you think I could add value to your team, I would be glad to talk."
            dark
          />

          <div className="reveal mt-10 space-y-3">
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <span className="grid size-11 place-items-center rounded-xl bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/30">
                <Mail className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-white/50">Email</p>
                <a href={`mailto:${profile.email}`} className="block truncate font-medium text-white hover:text-teal-300">
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white/80 ring-1 ring-white/20 hover:text-white"
                aria-live="polite"
              >
                {copied ? <Check className="size-3.5 text-teal-300" /> : <Copy className="size-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <span className="grid size-11 place-items-center rounded-xl bg-lavender-300/10 text-lavender-200 ring-1 ring-lavender-300/25">
                <MapPin className="size-5" />
              </span>
              <div>
                <p className="text-xs text-white/50">Location</p>
                <p className="font-medium text-white">{profile.location}</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {channels.map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-teal-400/40 hover:bg-white/[0.07]"
                >
                  <Icon className="size-5 text-white/70 group-hover:text-teal-300" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-white">{label}</span>
                    <span className="block truncate font-mono text-[0.62rem] text-white/45">{value}</span>
                  </span>
                  <ArrowUpRight className="ml-auto size-4 text-white/40 group-hover:text-white" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>

          <div className="reveal mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`mailto:${profile.email}`} icon={<Mail className="size-4" />}>
              Email me
            </ButtonLink>
            <ButtonLink href={profile.cv.href} download={profile.cv.downloadName} variant="outline-dark" icon={<Download className="size-4" />}>
              Download my CV
            </ButtonLink>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

/* A contact form that needs no server or external API: it prepares an email in the visitor's mail app. */
function ContactForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const org = String(f.get("organisation") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    const subject = `Portfolio enquiry from ${name}${org ? ` (${org})` : ""}`;
    const body = `${message}\n\n— ${name}${org ? `, ${org}` : ""}\n${email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    "mt-2 w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-[0.95rem] text-white placeholder:text-white/35 transition focus:border-teal-400 focus:bg-white/[0.08] focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="reveal card-dark self-start p-7 sm:p-9" aria-labelledby="form-title" style={{ ["--d" as string]: "120ms" }}>
      <h3 id="form-title" className="text-2xl font-medium text-white">Send a message</h3>
      <p className="mt-2 text-sm text-white/55">This opens your email app with the message ready to send. Nothing is stored on this website.</p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-white/80">
          Your name
          <input name="name" required autoComplete="name" className={field} placeholder="Full name" />
        </label>
        <label className="block text-sm font-medium text-white/80">
          Organisation <span className="font-normal text-white/40">(optional)</span>
          <input name="organisation" autoComplete="organization" className={field} placeholder="Company" />
        </label>
        <label className="block text-sm font-medium text-white/80 sm:col-span-2">
          Your email
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="name@company.com" />
        </label>
        <label className="block text-sm font-medium text-white/80 sm:col-span-2">
          Message
          <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="Tell me about the opportunity or question…" />
        </label>
      </div>
      <button
        type="submit"
        className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-500 px-6 py-3.5 text-sm font-semibold text-navy-950 transition hover:bg-teal-400"
      >
        Prepare email <Send className="size-4 transition group-hover:translate-x-0.5" />
      </button>
      <p className="mt-3 min-h-5 text-center text-xs text-teal-200" role="status">
        {sent ? "Your email app should now be open. If not, email me directly at the address shown." : ""}
      </p>
    </form>
  );
}
