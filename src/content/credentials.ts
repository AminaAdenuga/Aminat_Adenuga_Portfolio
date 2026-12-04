import type { Credential } from "./types";

/* ============================================================================
   CERTIFICATIONS, ACHIEVEMENTS AND ENERGY & INDUSTRY READINESS
   Certificate images/PDFs go in /public/media/certificates/ — then set `file`.
   Add `credentialId` and `verifyUrl` whenever the issuer provides them.
   ========================================================================== */

export const certifications: Credential[] = [
  { title: "Professional Certificate in Data Analysis with SPSS", issuer: "Dataville Research LLC", date: "2025", status: "Completed" },
  { title: "Professional Certificate in Grant Writing", issuer: "Dataville Research LLC", date: "2025", status: "Completed" },
  { title: "Understanding Research Methods", issuer: "University of London & SOAS University of London (Coursera)", date: "2023", status: "Completed" },
  { title: "Cisco IT Essentials", issuer: "Cisco Networking Academy / OGITECH", date: "2018", status: "Completed" },
];

export const achievements = [
  { title: "Overall Best Graduating Student", org: "Crawford University", year: "2025" },
  { title: "Best Poster Presenter, Physical Sciences & Engineering", org: "7th LASU Research and Innovation Fair", year: "2025" },
  { title: "Commendation for dedication and contributions", org: "Ogun State Institute of Technology", year: "2025" },
];

/* ----------------------------------------------------------------------------
   ENERGY & INDUSTRY READINESS
   These are TRAINING AREAS, not certificates already earned.
   When you start a course, change status to "In Progress" and add the issuer.
   When you finish, change it to "Completed" and add date, credential ID,
   verification link and certificate file. Nothing is shown that you don't add.
   -------------------------------------------------------------------------- */

export interface ReadinessGroup {
  title: string;
  icon: "flame" | "shield" | "gauge" | "cpu";
  items: Credential[];
  /** Existing work that already relates to this area (honest, not a credential). */
  related?: string;
}

const planned = (title: string): Credential => ({ title, status: "Planned" });

export const readiness: ReadinessGroup[] = [
  {
    title: "Oil, Gas & Energy Operations",
    icon: "flame",
    items: [
      planned("Oil and Gas Industry Fundamentals"),
      planned("Upstream, Midstream and Downstream Operations"),
      planned("Petroleum Production Fundamentals"),
      planned("Drilling and Well Operations Fundamentals"),
    ],
    related: "Related work: FluidIQ models drilling fluid and produced-water testing workflows.",
  },
  {
    title: "Health, Safety & Environment",
    icon: "shield",
    items: [
      planned("HSE Fundamentals"),
      planned("Industrial Safety"),
      planned("Process Safety Management"),
      planned("Environmental Management in Oil and Gas"),
      planned("Risk Assessment"),
    ],
    related: "Related work: published environmental research on heavy metals and pesticide residues.",
  },
  {
    title: "Industrial Technical Skills",
    icon: "gauge",
    items: [
      planned("Process Instrumentation and Control"),
      planned("Equipment and Maintenance Fundamentals"),
      planned("Quality Assurance and Quality Control"),
      planned("Industrial Standards and Technical Documentation"),
    ],
    related: "Related work: teaching instrumentation; LogIntel models equipment maintenance records.",
  },
  {
    title: "Digitalisation & Energy Technology",
    icon: "cpu",
    items: [
      planned("Industrial Data Analytics"),
      planned("Digital Transformation in Energy"),
      planned("Industrial Automation"),
      planned("SCADA Fundamentals"),
      planned("AI and Machine Learning Applications in Energy"),
    ],
    related: "Related work: gas turbine emissions analysis of 36,726 sensor records.",
  },
];
