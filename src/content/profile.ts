/* ============================================================================
   PROFILE, BIOGRAPHY, MEDIA AND CONTACT DETAILS
   Edit the text below to update the website. Media files live in /public.
   ========================================================================== */

export const profile = {
  fullName: "Adenuga Aminat Aderonke",
  surname: "Adenuga",
  givenNames: "Aminat Aderonke",
  firstName: "Aminat",

  headline: ["Industrial Chemist", "Energy: Oil, Gas & Renewables", "Digitalisation & Data Analytics"],

  intro:
    "Bridging science, data and digital tools to solve practical problems across the energy sector: oil and gas, power and renewables.",

  availability: "Open to opportunities where I can contribute and grow",
  location: "Lagos, Nigeria",
  email: "aminaadenuga@gmail.com",

  social: {
    linkedin: "https://www.linkedin.com/in/aminat-adenuga-52ba73191",
    github: "https://github.com/AminaAdenuga",
    researchgate: "https://www.researchgate.net/profile/Aminat-Adenuga-2",
  },

  /* ---------------------------------------------------------------------------
     PROFESSIONAL PHOTOGRAPH
     Put your photo in /public/media/profile/ named "aminat" with any of these
     extensions: .webp .jpg .jpeg .png. The first file found is used.
     Until a file exists, an elegant placeholder is shown.
     photoFocus moves the crop point: "50% 20%" keeps the face near the top.
     ------------------------------------------------------------------------- */
  photo: {
    sources: [
      "/media/profile/aminat.webp",
      "/media/profile/aminat.jpg",
      "/media/profile/aminat.jpeg",
      "/media/profile/aminat.png",
    ],
    alt: "Portrait of Adenuga Aminat Aderonke",
    focus: "50% 22%",
  },

  /* ---------------------------------------------------------------------------
     CV DOWNLOAD — replace the PDF in /public/cv/ and keep the same file name,
     or change the path below.
     ------------------------------------------------------------------------- */
  cv: {
    href: "/cv/Adenuga-Aminat-Aderonke-CV.pdf",
    downloadName: "Adenuga-Aminat-Aderonke-CV.pdf",
  },
};

/* ============================================================================
   ABOUT — the story: who I am and why this direction
   ========================================================================== */

export const about = {
  who: [
    "A First-Class graduate and the Overall Best Graduating Student of Crawford University. I teach chemistry, publish research and build practical digital tools. My research spans environmental analysis, green nanomaterials and, for my MSc, green corrosion inhibitors for mild steel.",
  ],
  why: [
    "Every industrial process leaves a trail of measurements. I became curious about what happens to them next: how they are checked, organised and used to make decisions. So I am adding Python, SQL and app development to my chemistry, and using them on problems I understand as a chemist. I am interested in the whole energy sector: oil and gas, power and renewables.",
  ],
  facts: [
    { label: "Currently", value: "MSc Industrial Chemistry, Bells University of Technology" },
    { label: "Role", value: "Assistant Lecturer, OGITECH (since Nov 2023)" },
    { label: "Based in", value: "Lagos, Nigeria" },
    { label: "Memberships", value: "Society of Petroleum Engineers (SPE), Lagos Section (since Dec 2026)\nChemical Society of Nigeria (since Apr 2026)" },
  ],
};

/* The one-minute story strip shown in the About section. */
export const storyRail = [
  { step: "01", title: "Who I am", text: "A First-Class Industrial Chemist, researcher and educator.", href: "#about" },
  { step: "02", title: "Why this direction", text: "Industrial data deserves the same rigour as the lab.", href: "#about-why" },
  { step: "03", title: "What I have done", text: "Research, publications, teaching and five live digital projects.", href: "#experience" },
  { step: "04", title: "How I solve problems", text: "Understand, organise, investigate, build, evaluate.", href: "#projects" },
  { step: "05", title: "What I can contribute", text: "Science, data, presentations and teamwork.", href: "#contribute" },
  { step: "06", title: "Let's connect", text: "Open to opportunities where I can add value.", href: "#contact" },
];
