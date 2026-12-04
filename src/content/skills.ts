import type { SkillGroup } from "./types";

/* ============================================================================
   WHAT I BRING, TECHNICAL SKILLS, HOW I CAN CONTRIBUTE
   Skill levels (no percentages, no invented scores):
     established — academic and professional depth
     applied     — used in completed or working projects
     developing  — actively learning; early practical use
   ========================================================================== */

export const strengths = [
  {
    title: "Scientific Foundation",
    text: "First-Class Industrial Chemistry, published research and hands-on laboratory analysis.",
    tags: ["AAS", "FTIR", "Corrosion", "Materials"],
  },
  {
    title: "Industrial Awareness",
    text: "Measurements, quality records and energy systems, from gas turbines to rooftop solar.",
    tags: ["Measurements", "QA/QC", "Records"],
  },
  {
    title: "Data & Digital Capabilities",
    text: "Python, SQL and Streamlit, used to build five live applications.",
    tags: ["Python", "Pandas", "SQL", "Streamlit"],
  },
  {
    title: "Research & Problem-Solving",
    text: "Clear questions, careful methods and honest interpretation.",
    tags: ["Methods", "Interpretation", "Writing"],
  },
  {
    title: "Communication & Collaboration",
    text: "Teaching, public speaking, presentations and teamwork.",
    tags: ["Presentations", "Public speaking", "Teamwork"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Scientific & Industrial",
    icon: "flask",
    skills: [
      { name: "Analytical Chemistry", level: "established" },
      { name: "Environmental Chemistry", level: "established" },
      { name: "Materials Chemistry", level: "established" },
      { name: "Corrosion Studies", level: "established" },
      { name: "Solar Resource & PV Output Assessment", level: "applied" },
      { name: "Laboratory Analysis", level: "established" },
      { name: "Scientific Research", level: "established" },
      { name: "AAS & FTIR Interpretation", level: "established" },
    ],
  },
  {
    title: "Programming & Data",
    icon: "database",
    skills: [
      { name: "Python", level: "applied" },
      { name: "Pandas", level: "applied" },
      { name: "NumPy", level: "applied" },
      { name: "Data Cleaning", level: "applied" },
      { name: "Exploratory Data Analysis", level: "applied" },
      { name: "Data Visualisation", level: "applied" },
      { name: "SPSS", level: "applied" },
      { name: "Excel", level: "applied" },
      { name: "Power BI", level: "applied" },
      { name: "SQL (SQLite)", level: "applied" },
      { name: "PostgreSQL", level: "developing" },
    ],
  },
  {
    title: "Application Development",
    icon: "app",
    skills: [
      { name: "Streamlit", level: "applied" },
      { name: "SQLite", level: "applied" },
      { name: "Git & GitHub", level: "applied" },
      { name: "Data-driven Applications", level: "applied" },
      { name: "Automated Testing (pytest)", level: "applied" },
    ],
  },
  {
    title: "Artificial Intelligence",
    icon: "brain",
    skills: [
      { name: "Regression Models (scikit-learn)", level: "applied" },
      { name: "Honest Model Evaluation", level: "applied" },
      { name: "AI Application Development", level: "developing" },
      { name: "OCR & Document Processing", level: "applied" },
    ],
  },
];

export const contributions = [
  {
    title: "Technical & Scientific Support",
    text: "Laboratory work, sample management and clear technical documentation.",
    evidence: "Published AAS research · FluidIQ",
  },
  {
    title: "Energy & Renewables Analysis",
    text: "Turning energy data into clear answers, from turbine emissions to rooftop solar output.",
    evidence: "SolarIQ · TurbineIQ",
  },
  {
    title: "Records & Digitalisation",
    text: "Turning paper technical records into organised, searchable information.",
    evidence: "LogIntel",
  },
  {
    title: "Presentations & Communication",
    text: "Clear slides, confident talks and technical ideas explained simply.",
    evidence: "Best Poster Presenter (LASU 2025) · Institutional Orator",
  },
  {
    title: "Teamwork & Collaboration",
    text: "A reliable team player who shares knowledge, listens and meets deadlines.",
    evidence: "Committee on Data Analysis · research collaborations",
  },
];

/* People skills, shown as chips in "How I can contribute". */
export const softSkills = [
  "Presentations & slide decks",
  "Public speaking",
  "Team player",
  "Clear written communication",
  "Explaining technical ideas simply",
  "Teaching & mentoring",
  "Organised & reliable",
  "Quick learner",
  "Adaptable",
  "PowerPoint & Google Slides",
  "Microsoft Teams & virtual meetings",
];

export const contributionRoles = [
  "Energy and oil & gas operations",
  "Renewable energy and the energy transition",
  "Laboratory and quality assurance",
  "Technical and production support",
  "Data management and reporting",
  "Industrial documentation and digitalisation",
  "Research and technical analysis",
];
