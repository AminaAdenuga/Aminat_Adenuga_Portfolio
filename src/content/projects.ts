import type { Metric, Project } from "./types";

/* ============================================================================
   FEATURED PROJECTS
   Every number below was taken from the project's own README, notebook or
   test-suite records. If something changes, update it here. Never add a
   metric you cannot show evidence for.
   Screenshots: /public/media/projects/<slug>/...
   ========================================================================== */

export const projects: Project[] = [
  {
    slug: "fluidiq",
    title: "FluidIQ",
    subtitle: "Industrial Fluid Properties & Quality Monitoring System",
    status: { label: "In development · working prototype", tone: "dev" },
    featured: true,
    summary:
      "A Python prototype that takes fluid-test results from sample registration through validation, analyst review and analysis to a technical report, with a full audit trail.",
    problem:
      "In many testing environments, results travel through paper bench sheets, emailed spreadsheets and manual transcription. Misplaced decimals, mixed units, duplicates and invisible corrections slip through unnoticed.",
    whyItMatters:
      "Measurements of drilling fluid, produced water, cooling water and wastewater inform operational and quality decisions. If the data is wrong, or nobody can trace how it changed, every decision built on it is weaker.",
    approach: [
      "Mapped a realistic laboratory workflow: register sample → record measurements → validate → review → compare with limits → analyse → report.",
      "Kept every original entry exactly as received. Working values change only through an audited correction with a written reason.",
      "Flagged questionable data with an explanation instead of silently “cleaning” it.",
      "Kept domain logic separate from the interface so each part can be tested on its own.",
    ],
    built: [
      "Sample registration with duplicate-ID protection enforced by the database",
      "Measurement entry and CSV import with a preview that sorts rows into ready, warning and rejected",
      "A validation engine covering missing, invalid, duplicate, implausible and out-of-range values, unit problems and statistical outliers",
      "A review workflow: confirm, correct, retain with explanation, exclude or reinstate",
      "Configurable reference limits that record their source and effective date",
      "Analysis views: trends, distributions, comparisons and correlations (shown only when n ≥ 10)",
      "A multi-sample PDF technical report with a limitations section, plus CSV exports",
      "An append-only audit trail enforced by SQLite triggers",
    ],
    contribution:
      "I defined the problem, the workflow and the validation rules from a laboratory perspective, and developed the application, database design, reporting and automated test suite.",
    tech: ["Python", "Streamlit", "Pandas", "NumPy", "SQLite", "Plotly", "ReportLab", "pytest"],
    evidence: [
      { value: "115", label: "Automated tests", note: "Unit, integration and headless UI tests; all passed at the last recorded run" },
      { value: "11", label: "Validation checks", note: "Each flag carries a written reason" },
      { value: "8", label: "Measured parameters", note: "pH, density, viscosity, conductivity, turbidity, chloride, temperature, TDS" },
      { value: "5", label: "Fluid categories", note: "Drilling fluid, produced, process and cooling water, wastewater" },
      { value: "32 / ~190", label: "Demo samples / measurements", note: "Seeded demonstration dataset with 19 limits", synthetic: true },
    ],
    progress: [
      { label: "Core workflow, database and audit trail", state: "done" },
      { label: "Validation engine and review workflow", state: "done" },
      { label: "Analysis views and PDF/CSV reporting", state: "done" },
      { label: "Public demonstration deployment", state: "current" },
      { label: "User roles, sign-off and QC sample tracking", state: "next" },
    ],
    limitations: [
      "A portfolio prototype. It is not a certified LIMS and is not deployed in any industrial facility.",
      "Demonstration data is synthetic. Comparing a value with a configured range does not show regulatory compliance.",
      "Single-user and local (SQLite). No authentication or electronic signatures yet.",
    ],
    dataNote: "All screenshots use the bundled SYNTHETIC DEMONSTRATION DATA, not real industrial or laboratory results.",
    screenshots: [
      { src: "/media/projects/fluidiq/01_overview.webp", alt: "FluidIQ operations overview dashboard", caption: "Operations overview: KPIs and charts computed from the database" },
      { src: "/media/projects/fluidiq/02_validation.webp", alt: "FluidIQ data validation and review screen", caption: "Data validation: every flag has a written reason and a review action" },
      { src: "/media/projects/fluidiq/03_analysis.webp", alt: "FluidIQ fluid analysis charts", caption: "Fluid analysis: trends, distributions and relationships" },
      { src: "/media/projects/fluidiq/04_sample_profile.webp", alt: "FluidIQ sample profile", caption: "Sample profile: original entries shown next to working values" },
      { src: "/media/projects/fluidiq/05_limits.webp", alt: "FluidIQ reference limits", caption: "Reference limits with source, specification and effective date" },
      { src: "/media/projects/fluidiq/06_pdf_report.webp", alt: "FluidIQ generated PDF report", caption: "Generated PDF technical report (page 1)" },
    ],
    links: [{ label: "Source code", href: "https://github.com/AminaAdenuga/FluidIQ", kind: "source" }],
  },

  {
    slug: "logintel",
    title: "LogIntel",
    subtitle: "Industrial Shift Log Digitisation",
    status: { label: "In development · early stage", tone: "dev" },
    summary:
      "An application exploring how handwritten shift and maintenance logbooks can become structured, searchable and validated records without losing the original page.",
    problem:
      "Technicians record equipment readings, observations, maintenance work and faults in paper logbooks. Those records are hard to search, compare over time or analyse.",
    whyItMatters:
      "A logbook is an operational history. If it can be digitised reliably, it becomes usable for trend review and maintenance planning, while technicians keep the paper workflow they already trust.",
    approach: [
      "Preserve the original: every uploaded page is stored unchanged and fingerprinted (SHA-256).",
      "Extract, then verify: OCR output becomes structured data only after human review.",
      "Never guess missing values, and make every extracted value traceable to its source page.",
      "Measure OCR quality against hand-verified reference values before building on it.",
    ],
    built: [
      "Document ingestion for images and PDFs, with fingerprinting and page rendering",
      "A relational data model for equipment, logbooks, documents, pages, entries, measurements, parts replaced, reviews and audit events",
      "OCR experiments comparing Tesseract and EasyOCR on handwritten table cells",
      "Measurement extraction with numeric cleaning, a parameter registry and a human review queue",
      "A Streamlit view for retrieving reviewed equipment readings",
    ],
    contribution:
      "I designed the workflow and data model, set up the ingestion and OCR evaluation experiments, and am developing the extraction and review stages.",
    tech: ["Python", "Tesseract OCR", "EasyOCR", "PyMuPDF", "Pillow", "SQLAlchemy", "PostgreSQL", "Streamlit", "pytest"],
    evidence: [
      { value: "9", label: "Data models", note: "Equipment, logbook, document, page, entry, measurement, part, review, audit" },
      { value: "30", label: "Hand-verified reference values", note: "Used to evaluate OCR output cell by cell" },
      { value: "2", label: "OCR engines compared", note: "Tesseract and EasyOCR" },
      { value: "18", label: "Automated tests written", note: "Database, ingestion, extraction, queries and retrieval" },
    ],
    progress: [
      { label: "Project foundation and data model", state: "done" },
      { label: "Document ingestion and page preservation", state: "done" },
      { label: "OCR evaluation and value extraction", state: "current" },
      { label: "Human review interface and CSV export", state: "next" },
      { label: "Configurable logbook layouts", state: "next" },
    ],
    limitations: [
      "Early-stage work. Handwriting recognition accuracy is still being evaluated, so no accuracy figure is claimed yet.",
      "No confidential company records are published. Shared examples use sample or synthetic documents.",
    ],
    screenshots: [],
    links: [],
    visualHint: "paper log → OCR → review → record",
  },

  {
    slug: "gas-turbine",
    title: "Gas Turbine Emissions Analysis",
    subtitle: "Exploratory analysis of industrial sensor data",
    status: { label: "Completed · exploratory analysis", tone: "done" },
    summary:
      "A Python investigation of five years of gas turbine sensor data, asking how operating conditions relate to energy yield and to CO and NOx emissions.",
    problem:
      "Industrial operations generate large volumes of sensor data. Collecting it is not the hard part. The hard part is understanding what it represents and what it can, and cannot, tell us about the equipment.",
    whyItMatters:
      "Gas turbines must deliver reliable energy while their combustion emissions are monitored and managed. Understanding how CO, NOx and energy yield move with operating conditions supports both goals.",
    approach: [
      "Studied the physical system first (compressor, combustor, turbine) so every column had a meaning.",
      "Framed five research questions before writing analysis code.",
      "Checked data quality: combined five yearly files, confirmed no missing values and removed 7 exact duplicates.",
      "Used descriptive statistics, distributions, boxplots, a correlation matrix and regression plots.",
      "Interpreted results carefully: correlation is not causation, and outliers were investigated rather than deleted.",
    ],
    built: [
      "A reproducible Jupyter notebook covering data loading, cleaning, univariate and bivariate analysis",
      "14 publication-style figures (histograms, boxplots, scatter and regression plots, correlation heatmap)",
      "A written report connecting each statistical finding to combustion chemistry and turbine operation",
    ],
    contribution:
      "I carried out the whole analysis myself: framing the questions, preparing the data, building the visualisations and writing the interpretation.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter", "Git"],
    evidence: [
      { value: "36,726", label: "Observations analysed", note: "From 36,733 original records, after removing 7 exact duplicates" },
      { value: "11", label: "Sensor variables", note: "Ambient, compressor, turbine, exhaust, energy and emissions" },
      { value: "5", label: "Years of data", note: "2011–2015, hourly aggregated" },
      { value: "5", label: "Research questions answered" },
    ],
    findings: [
      { label: "CO vs turbine inlet temperature", value: "r = −0.71", detail: "Strongest relationship with CO. Higher inlet temperatures tended to coincide with lower CO." },
      { label: "NOx vs ambient temperature", value: "r = −0.56", detail: "Strongest relationship with NOx. Cooler conditions tended to coincide with higher NOx." },
      { label: "Energy yield vs ambient temperature", value: "r = −0.09", detail: "Very weak linear association across the full dataset." },
      { label: "Energy yield vs compressor discharge pressure", value: "r = +0.99", detail: "These measurements track closely related operating conditions." },
      { label: "Annual CO comparison", value: "2015 vs 2012", detail: "2015 had the highest mean CO (3.13 mg/m³). 2012 held the single highest reading (44.10 mg/m³)." },
    ],
    progress: [
      { label: "Data preparation and quality checks", state: "done" },
      { label: "Exploratory analysis and five research questions", state: "done" },
      { label: "Written interpretation and figures", state: "done" },
      { label: "Predictive modelling with proper evaluation", state: "next" },
    ],
    limitations: [
      "Exploratory and correlational. The findings show associations, not causes.",
      "The dataset has no timestamps, so unusual observations can be compared by year but not by exact day or hour.",
    ],
    dataNote:
      "Public dataset: Gas Turbine CO and NOx Emission Data Set, UCI Machine Learning Repository (doi.org/10.24432/C5WC95). These are real sensor data from a turbine in north-western Turkey. I did not collect them.",
    screenshots: [
      { src: "/media/projects/gas-turbine/turbine_inlet_temp_vs_co_regplot.webp", alt: "Scatter plot with regression line of turbine inlet temperature versus carbon monoxide", caption: "Turbine inlet temperature vs CO (r = −0.71)" },
      { src: "/media/projects/gas-turbine/correlation_matrix_heatmap.webp", alt: "Correlation matrix heatmap of gas turbine variables", caption: "Correlation matrix across all sensor variables" },
      { src: "/media/projects/gas-turbine/ambient_temperature_vs_NOx_regplot.webp", alt: "Scatter plot of ambient temperature versus nitrogen oxides", caption: "Ambient temperature vs NOx (r = −0.56)" },
      { src: "/media/projects/gas-turbine/boxplots_of_CO_NOx_TEY_TIT_AT_CDP.webp", alt: "Boxplots of CO, NOx, TEY, TIT, AT and CDP", caption: "Boxplots used to investigate potential outliers" },
    ],
    links: [{ label: "Source & notebook", href: "https://github.com/AminaAdenuga/Gas_turbine_emission_analysis", kind: "source" }],
  },

  {
    slug: "chemwise",
    title: "ChemWise Calculator",
    subtitle: "Chemistry calculation web application",
    status: { label: "Live", tone: "live" },
    summary:
      "A chemistry web application that simplifies common calculations and explains the working, built from my experience teaching chemistry students.",
    problem:
      "Students often struggle with repetitive calculations such as molar mass, percentage composition and mole conversions. Arithmetic errors can hide whether they understand the concept.",
    whyItMatters:
      "A reliable, explained calculation lets learners check their working and focus on the chemistry. It was also my first complete, deployed Python application.",
    approach: [
      "Started from the calculations my students find hardest.",
      "Separated the chemistry logic (element data, molar mass, stoichiometry) from the interface.",
      "Wrote automated tests for the calculation functions before redesigning the interface.",
    ],
    built: [
      "Molar mass calculation from chemical formulae",
      "Percentage composition",
      "Mass-to-mole and mole-to-mass conversions",
      "Particle calculations",
      "Element information lookup with guided explanations",
    ],
    contribution: "I designed, built, tested and deployed the application.",
    tech: ["Python", "Streamlit", "pytest", "Git & GitHub"],
    evidence: [
      { value: "Live", label: "Deployed on Streamlit Community Cloud" },
      { value: "22", label: "Automated tests", note: "Covering the calculation functions" },
      { value: "5", label: "Calculation tools" },
    ],
    screenshots: [],
    links: [
      { label: "Open live app", href: "https://chemwisecalculator.streamlit.app/", kind: "live" },
      { label: "Source code", href: "https://github.com/AminaAdenuga/chemwise_calculator_app", kind: "source" },
    ],
    visualHint: "M(H₂SO₄) = 98.08 g/mol",
  },

  {
    slug: "corroscope",
    title: "CorroScope",
    subtitle: "Computational support for corrosion analysis",
    status: { label: "Live · early stage", tone: "live" },
    summary:
      "An early-stage research companion for corrosion studies that standardises key calculations and organises experimental records. It connects directly to my MSc research on corrosion inhibition.",
    problem:
      "Corrosion experiments involve repeated calculations and many experimental records. When these are handled by hand, unit errors and inconsistent results become more likely.",
    whyItMatters:
      "Corrosion affects the integrity of pipelines, vessels and equipment across the energy industry. Consistent calculations and well-kept records are the starting point for sound interpretation.",
    approach: [
      "Implemented the standard equations exactly, with units stated explicitly.",
      "Added experiment records with CSV import and export so results can be kept and shared.",
      "Started a second version with separate, tested calculation modules.",
    ],
    built: [
      "Specimen mass loss and weight-loss corrosion rate (mm/year)",
      "Electrochemical corrosion-rate estimation",
      "Corrosion inhibition efficiency",
      "Experiment records with CSV import/export, and searchable literature notes",
      "In development (v2): adsorption studies, comparative analysis and regression",
    ],
    contribution: "I designed, built and deployed the application, and am developing the second version.",
    tech: ["Python", "Streamlit", "Pandas", "pytest"],
    evidence: [
      { value: "Live", label: "Deployed on Streamlit Community Cloud" },
      { value: "4", label: "Core calculation methods" },
      { value: "27", label: "Automated tests", note: "In the v2 calculation modules (in development)" },
    ],
    limitations: ["Early stage. Verify outputs against laboratory protocols and relevant standards before reporting results."],
    screenshots: [],
    links: [
      { label: "Open live app", href: "https://corroscope-app.streamlit.app/", kind: "live" },
      { label: "Source code", href: "https://github.com/AminaAdenuga/Corroscope-APP", kind: "source" },
    ],
    visualHint: "CR = 87.6 × W / (D × A × T)",
  },
];

/* Portfolio-wide statistics shown above the project grid. All are sums of the figures above. */
export const projectStats: Metric[] = [
  { value: "5", label: "Practical projects", note: "2 live applications" },
  { value: "164", label: "Automated tests", note: "FluidIQ 115 · ChemWise 22 · CorroScope v2 27" },
  { value: "36,726", label: "Sensor records analysed", note: "Public UCI gas turbine dataset" },
  { value: "11", label: "Data-validation checks", note: "Implemented in FluidIQ" },
];

/* How I solve problems: the method shown above the projects. */
export const method = [
  { title: "Understand", text: "Learn the physical system and the people who use the data before touching code.", example: "Studied turbine stages before analysing sensor columns." },
  { title: "Organise", text: "Structure the information so that nothing is lost or silently changed.", example: "FluidIQ keeps every original entry and audits each correction." },
  { title: "Investigate", text: "Compare options and test assumptions against evidence.", example: "Compared two OCR engines against hand-verified values." },
  { title: "Build", text: "Use the simplest appropriate tools to make something people can use.", example: "Streamlit apps for chemistry, corrosion and fluid quality." },
  { title: "Evaluate", text: "Test the work and state its limits honestly.", example: "164 automated tests; limitations documented in every project." },
];
