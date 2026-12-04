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
   NEXT CERTIFICATIONS (shown in "Energy & industry readiness")
   Three free, short certifications chosen to fit energy and industrial roles.
   These are PLANNED, not earned. When you start one, change status to
   "In Progress". When you finish, change it to "Completed" and add `date`,
   `credentialId`, `verifyUrl` (badge or certificate link) and `file`.
   -------------------------------------------------------------------------- */

export interface NextCertification extends Credential {
  area: string;
  icon: "flame" | "shield" | "cpu";
  /** Why this certification matters for the roles I'm aiming at. */
  why: string;
  /** Course page, for your own reference. Not shown on the site. */
  courseUrl: string;
}

export const nextCertifications: NextCertification[] = [
  {
    title: "Oil & Gas Industry Operations and Markets",
    issuer: "Duke University (Coursera)",
    area: "Oil, gas & energy",
    icon: "flame",
    why: "How oil and gas is found, produced, refined and traded. It gives industry context to FluidIQ and TurbineIQ.",
    courseUrl: "https://www.coursera.org/learn/oilandgas",
    status: "Planned",
  },
  {
    title: "Risk Management",
    issuer: "The Open University (OpenLearn), with Rolls-Royce",
    area: "Health, safety & risk",
    icon: "shield",
    why: "How industries identify, assess and control risk, with lessons from major accidents such as Piper Alpha.",
    courseUrl: "https://www.open.edu/openlearn/money-business/risk-management",
    status: "Planned",
  },
  {
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    area: "Data & digital",
    icon: "cpu",
    why: "A recognised badge for the data analysis, SQL and visualisation skills I already use in my projects.",
    courseUrl: "https://www.netacad.com/courses/data-analytics-essentials",
    status: "Planned",
  },
];
