/* ============================================================================
   EXPERIENCE & LEADERSHIP, and EDUCATION
   ========================================================================== */

export interface Role {
  title: string;
  organisation: string;
  period: string;
  current?: boolean;
  summary?: string;
  points: string[];
  skills: string[];
}

export const experience: Role[] = [
  {
    title: "Assistant Lecturer, Chemistry / Science Laboratory Technology",
    organisation: "Ogun State Institute of Technology (OGITECH), Igbesa",
    period: "November 2023 – Present",
    current: true,
    points: [
      "Teach chemistry at National Diploma and Higher National Diploma levels in the School of Pure and Applied Sciences.",
      "Deliver courses across general, inorganic, physical and analytical chemistry, food chemistry and brewery, and instrumentation and research methods.",
      "Contribute to research, scientific presentations, workshops and institutional innovation activities.",
      "Supervise student projects and explain technical concepts to large and varied audiences.",
    ],
    skills: ["Technical communication", "Research", "Documentation"],
  },
  {
    title: "Institutional Orator",
    organisation: "Ogun State Institute of Technology (OGITECH)",
    period: "March 2025 – Present",
    current: true,
    points: ["Support the institute's formal communication and represent it at official functions."],
    skills: ["Public speaking", "Professional communication"],
  },
  {
    title: "Member, Committee on Data Analysis",
    organisation: "Ogun State Institute of Technology (OGITECH)",
    period: "January 2026 – Present",
    current: true,
    points: ["Serve on the institute's Committee on Data Analysis and contribute to its data-related work."],
    skills: ["Data handling", "Collaboration"],
  },
  {
    title: "Secretary to the Dean of Student Affairs",
    organisation: "Ogun State Institute of Technology (OGITECH)",
    /* Add the dates of this role here, e.g. "2024 – Present". */
    period: "",
    points: [
      "Provide secretarial and administrative support to the Office of the Dean of Student Affairs.",
      "Handle official correspondence, records and the coordination of office activities.",
    ],
    skills: ["Coordination", "Professional correspondence"],
  },
];

export const transferable = [
  "Technical communication",
  "Documentation",
  "Research",
  "Data handling",
  "Coordination",
  "Professional correspondence",
];

export interface Qualification {
  award: string;
  institution: string;
  period: string;
  result?: string;
  honour?: string;
  current?: boolean;
  note?: string;
}

/* Listed newest first. */
export const education: Qualification[] = [
  {
    award: "MSc Industrial Chemistry",
    institution: "Bells University of Technology, Ota",
    period: "2025 – Present",
    current: true,
    note: "Research: corrosion inhibition and adsorption studies of mild steel using Hibiscus surattensis extract (in progress).",
  },
  {
    award: "BSc Industrial Chemistry",
    institution: "Crawford University, Lusada-Igbesa",
    period: "2023 – 2025",
    result: "First Class · CGPA 4.96/5.00",
    honour: "Overall Best Graduating Student",
  },
  {
    award: "HND Chemistry",
    institution: "Ogun State Institute of Technology",
    period: "2019 – 2022",
    result: "Distinction · CGPA 3.92/4.00",
  },
  {
    award: "ND Science Laboratory Technology",
    institution: "Ogun State Institute of Technology",
    period: "2016 – 2018",
    result: "Distinction · CGPA 3.75/4.00",
  },
];
