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
    text: "Industrial chemistry, laboratory analysis, materials and environmental chemistry, built on First-Class study and published research.",
    tags: ["AAS", "FTIR", "Corrosion", "Materials"],
  },
  {
    title: "Industrial Awareness",
    text: "I understand measurements, technical records, quality monitoring and why industrial processes depend on reliable data.",
    tags: ["Measurements", "QA/QC", "Records"],
  },
  {
    title: "Data & Digital Capabilities",
    text: "Python, SQL, data organisation, analysis, visualisation and Streamlit application development.",
    tags: ["Python", "Pandas", "SQL", "Streamlit"],
  },
  {
    title: "Research & Problem-Solving",
    text: "Research methods, technical interpretation, documentation and systematic investigation of questions.",
    tags: ["Methods", "Interpretation", "Writing"],
  },
  {
    title: "Communication & Collaboration",
    text: "Teaching, public speaking, presentations and slides, teamwork, and explaining technical information clearly.",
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
    text: "My chemistry background and research experience can support laboratory activities, sample management, technical documentation and the handling of scientific information.",
    evidence: "Published AAS research · FluidIQ sample workflow",
  },
  {
    title: "Data Organisation & Reporting",
    text: "My developing Python, SQL and analytics skills can support data cleaning, record organisation, basic analysis and clear reporting.",
    evidence: "TurbineIQ: 36,726 sensor records, 2 prediction models",
  },
  {
    title: "Operational Documentation",
    text: "My work on digitalisation and document processing can help turn paper technical records into organised, searchable information.",
    evidence: "LogIntel: paper records to searchable digital records",
  },
  {
    title: "Research & Problem-Solving",
    text: "My research background helps me approach problems systematically, interpret information carefully and communicate findings.",
    evidence: "2 journal articles · 3 conference presentations",
  },
  {
    title: "Presentations & Communication",
    text: "I prepare clear slides and presentations, speak confidently to large audiences, and explain technical ideas in simple words. I write clearly too, from reports to everyday emails.",
    evidence: "Best Poster Presenter (LASU 2025) · Institutional Orator · conference talks",
  },
  {
    title: "Teamwork & Collaboration",
    text: "I am a team player. I work well with colleagues, students and committees, share what I know, listen, and stay calm and reliable when deadlines are close.",
    evidence: "Committee on Data Analysis · teaching teams · research collaborations",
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
  "Laboratory and quality assurance",
  "Technical and production support",
  "Data management and reporting",
  "Industrial documentation and digitalisation",
  "Research and technical analysis",
];
