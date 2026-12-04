/* ============================================================================
   PROFILE, BIOGRAPHY, MEDIA AND CONTACT DETAILS
   Edit the text below to update the website. Media files live in /public.
   ========================================================================== */

export const profile = {
  fullName: "Adenuga Aminat Aderonke",
  surname: "Adenuga",
  givenNames: "Aminat Aderonke",
  firstName: "Aminat",

  headline: ["Industrial Chemist", "Energy Operations", "Digitalisation & Data Analytics"],

  intro:
    "Bridging scientific understanding with data and digital technologies to explore practical solutions for industrial and energy operations.",
  support:
    "I combine a strong foundation in Industrial Chemistry and scientific research with developing skills in programming, data analytics and digital application development.",

  highlights: [
    { value: "First Class", label: "BSc Industrial Chemistry" },
    { value: "4.96/5.00", label: "Undergraduate CGPA" },
    { value: "Distinction", label: "HND Chemistry" },
  ],

  availability: "Open to internships, graduate trainee programmes and entry-level roles",
  location: "Ogun State, Nigeria",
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
     30-SECOND VIDEO PITCH
     Put your video in /public/media/video/ as meet-aminat.mp4 (and optionally
     meet-aminat.webm). Add a thumbnail as meet-aminat-poster.jpg.
     Optional captions: meet-aminat.vtt (WebVTT).
     ------------------------------------------------------------------------- */
  video: {
    mp4: "/media/video/meet-aminat.mp4",
    webm: "/media/video/meet-aminat.webm",
    poster: "/media/video/meet-aminat-poster.jpg",
    captions: "/media/video/meet-aminat.vtt",
    /* Paste your transcript here, one paragraph per string. Leave empty to hide it. */
    transcript: [] as string[],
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
    "I am an Industrial Chemist and Assistant Lecturer at Ogun State Institute of Technology (OGITECH), where I teach chemistry to National Diploma and Higher National Diploma students. I graduated from Crawford University with First-Class honours as the Overall Best Graduating Student, and I am now studying for an MSc in Industrial Chemistry at Bells University of Technology.",
    "My research has taken me from heavy-metal and pesticide analysis in food, soil and water, to green nanomaterials and biomass-derived activated carbon. My MSc work now focuses on green corrosion inhibitors for mild steel. Through it I have learned to work carefully with samples, interpret instrumental data such as AAS and FTIR, document methods and present findings clearly.",
  ],
  why: [
    "Chemistry taught me that every industrial process leaves a trail of measurements: concentrations, temperatures, pressures and quality parameters. I became increasingly interested in what happens to that information after it is recorded. How is it organised, checked and monitored? How is it used to make better operational decisions?",
    "So I am building on my scientific foundation, not leaving it behind. I am developing practical skills in Python, SQL, data analysis and application development, and I apply them to problems I understand as a chemist: fluid quality records, handwritten shift logs, turbine emissions and corrosion data.",
  ],
  quote:
    "I want to help industrial and energy organisations turn technical measurements into organised, reliable and useful information.",
  facts: [
    { label: "Currently", value: "MSc Industrial Chemistry, Bells University of Technology" },
    { label: "Role", value: "Assistant Lecturer, OGITECH (since Nov 2023)" },
    { label: "Based in", value: "Ogun State, Nigeria" },
    { label: "Membership", value: "Chemical Society of Nigeria (since April 2026)" },
  ],
};

/* The one-minute story strip shown in the About section. */
export const storyRail = [
  { step: "01", title: "Who I am", text: "A First-Class Industrial Chemist, researcher and educator.", href: "#about" },
  { step: "02", title: "Why this direction", text: "Industrial data deserves the same rigour as the lab.", href: "#about-why" },
  { step: "03", title: "What I have done", text: "Research, publications, teaching and five digital projects.", href: "#experience" },
  { step: "04", title: "How I solve problems", text: "Understand, organise, investigate, build, evaluate.", href: "#projects" },
  { step: "05", title: "What I can contribute", text: "Lab, data, documentation and communication support.", href: "#contribute" },
  { step: "06", title: "Let's connect", text: "Open to internships and graduate programmes.", href: "#contact" },
];
