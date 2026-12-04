import type { Metric, Project } from "./types";

/* ============================================================================
   FEATURED PROJECTS
   Every number below was taken from the project's own README, notebook or
   test-suite records (checked 4 Dec 2026). If something changes, update it
   here. Never add a metric you cannot show evidence for.

   `simple` is the plain-English version shown on the cards and at the top of
   each case study. Keep it short enough for anyone to understand.
   Screenshots: /public/media/projects/<slug>/...
   ========================================================================== */

export const projects: Project[] = [
  {
    slug: "solariq",
    title: "SolarIQ",
    subtitle: "Solar resource & rooftop PV output assessment for Nigeria",
    status: { label: "Live · renewable energy", tone: "live" },
    featured: true,
    simple: {
      problem:
        "When the power goes off, many Nigerian homes and businesses switch on noisy, costly diesel generators. Rooftop solar could help, but people first need to know: how much electricity would the panels really make here, even in the rainy season?",
      approach:
        "I took 20 years of free NASA satellite data on sunshine for five Nigerian cities and used simple formulas that anyone can check on a calculator.",
      solution:
        "An app that shows how much electricity a solar system would make each month in each city, and how much diesel and pollution it could replace.",
    },
    summary:
      "A live app that estimates month-by-month rooftop solar output for five Nigerian cities from 20 years of NASA satellite data, and converts it into the diesel and CO₂e it could replace.",
    problem:
      "Many Nigerian homes and businesses rely on diesel or petrol generators when grid power fails, which is expensive, noisy and polluting. Rooftop solar is an obvious alternative, but planners first need a credible answer to a simple question: how much electricity would it actually produce here, in each month, including the rainy season?",
    whyItMatters:
      "Honest, month-by-month numbers, including the weakest rainy-season months, are the starting point for deciding where solar makes sense and what it would displace. It is a resource assessment, not a financial model: costs and payback are deliberately out of scope.",
    approach: [
      "Pulled 20 complete years (2005–2024) of NASA POWER monthly data for Kano, Abuja, Ibadan, Lagos and Port Harcourt.",
      "Read the units from every response, treated NASA's −999 fill value as missing (none were found) and cross-checked the monthly table against NASA's own annual value.",
      "Kept the method simple enough to check on a calculator: daily output = solar energy × system size × performance ratio.",
      "Recorded every assumption with its source (IEA PVPS, UK government emission factors, a generator datasheet) and always showed the 20-year low–high range, never the average alone.",
    ],
    built: [
      "A tested data pipeline from the NASA POWER API to a clean monthly dataset",
      "Monthly and annual PV output and specific yield for any system size and performance ratio",
      "A cloud-loss analysis comparing actual sunlight with clear-sky sunlight",
      "Diesel and CO₂e avoided, with low, central and high generator-load cases",
      "An optional panel-heat correction",
      "A Streamlit app with no calculations inside it: all logic lives in small, typed, tested functions",
    ],
    contribution: "I did the whole project myself: the question, data pipeline, analysis notebook, calculations, app and tests.",
    tech: ["Python", "Pandas", "NASA POWER API", "Plotly", "Streamlit", "pytest"],
    evidence: [
      { value: "20 yrs", label: "NASA satellite data", note: "2005–2024, for five Nigerian cities" },
      { value: "73", label: "Automated tests", note: "None call the real API; they use a saved sample response" },
      { value: "7,204", label: "kWh a year from 5 kWp in Abuja", note: "Range 7,014–7,375 kWh over 20 years; Port Harcourt: 5,651 kWh" },
      { value: "49%", label: "Sunlight lost to cloud", note: "Port Harcourt in July, the rainy-season peak" },
      { value: "3,364", label: "Litres of diesel avoided a year", note: "5 kWp in Abuja, if the solar output replaced generator power; range 2,579–5,281 L" },
    ],
    findings: [
      { label: "Sunniest vs least sunny city", value: "Kano +44%", detail: "Kano receives 44% more solar energy than Port Harcourt." },
      { label: "Weakest months", value: "July–August", detail: "Cloud explains the whole seasonal dip. Under clear skies, the rainy months would actually be brighter." },
      { label: "Year-to-year stability", value: "4.7–6.4%", detail: "The best and worst of 20 years differ only slightly, but single months vary much more." },
      { label: "CO₂e avoided, 5 kWp in Abuja", value: "≈ 8,954 kg a year", detail: "If replacing a generator at half load; range 6,864–14,054 kg." },
    ],
    progress: [
      { label: "NASA data pipeline and cleaning checks", state: "done" },
      { label: "Solar resource, cloud and PV output analysis", state: "done" },
      { label: "Diesel and CO₂e scenarios, app and tests", state: "done" },
      { label: "Public deployment", state: "done" },
      { label: "Tilt and orientation model; daily forecasting", state: "next" },
    ],
    limitations: [
      "Satellite data covering cells of roughly 55 km, not a site measurement. Local shading and microclimate are not captured.",
      "Flat-surface estimates with one performance ratio for all losses; no tilt or orientation model yet.",
      "Diesel and CO₂e are “if replaced” scenarios based on one generator datasheet.",
      "No prices, tariffs or payback, by design.",
    ],
    dataNote: "Data: NASA POWER (Langley Research Center), Monthly and Annual v2.10.1. Real satellite-derived data, not site measurements.",
    screenshots: [
      { src: "/media/projects/solariq/01_output.webp", alt: "SolarIQ app showing yearly and monthly solar output for a 5 kWp system in Abuja", caption: "Monthly output for 5 kWp in Abuja, with the 20-year range" },
      { src: "/media/projects/solariq/02_cities.webp", alt: "Bar chart comparing solar yield in five Nigerian cities", caption: "Kano yields 44% more per kWp than Port Harcourt" },
      { src: "/media/projects/solariq/03_cloud.webp", alt: "Chart comparing clear-sky and actual sunlight through the year in Abuja", caption: "Why the dip: cloud, not a weaker sun" },
    ],
    links: [
      { label: "Open live app", href: "https://solar--iq.streamlit.app/", kind: "live" },
      { label: "Source code", href: "https://github.com/AminaAdenuga/SolarIQ", kind: "source" },
    ],
  },

  {
    slug: "fluidiq",
    title: "FluidIQ",
    subtitle: "Industrial Fluid Properties & Quality Monitoring System",
    status: { label: "Live demo · working prototype", tone: "live" },
    simple: {
      problem:
        "Labs test liquids like drilling mud, cooling water and wastewater. The results are often written on paper or copied between spreadsheets, so numbers get typed wrong and nobody can tell who changed what.",
      approach:
        "I followed one test result on its whole journey, from the moment a sample arrives to the final report, and wrote down every place a mistake could sneak in.",
      solution:
        "An app that keeps every result safe, spots numbers that look wrong and explains why, and remembers every change. Then it makes a tidy report with one click.",
    },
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
      "A public demo on Streamlit Community Cloud, seeded with synthetic data",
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
      { label: "Public demonstration deployment", state: "done" },
      { label: "User roles, sign-off and QC sample tracking", state: "next" },
    ],
    limitations: [
      "A portfolio prototype. It is not a certified LIMS and is not deployed in any industrial facility.",
      "Demonstration data is synthetic. Comparing a value with a configured range does not show regulatory compliance.",
      "Single-user and local (SQLite). The online demo resets when it restarts, and there is no authentication or electronic signature yet.",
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
    links: [
      { label: "Open live app", href: "https://fluid-iq.streamlit.app/", kind: "live" },
      { label: "Source code", href: "https://github.com/AminaAdenuga/FluidIQ", kind: "source" },
    ],
  },

  {
    slug: "turbineiq",
    title: "TurbineIQ",
    subtitle: "Gas turbine emissions analysis and prediction",
    status: { label: "Live", tone: "live" },
    simple: {
      problem:
        "Power plants burn gas in big machines called turbines to make electricity. Burning also makes harmful gases (NOx and CO). A special meter measures them, but meters can drift or break.",
      approach:
        "I studied five years of real turbine readings to learn what makes those gases go up and down. Then I trained computer models on the past and tested them on a year they had never seen, just like real life.",
      solution:
        "A web app where you type in how the turbine is running and it estimates the NOx and CO. It also marks unusual hours and tells you honestly how accurate its guesses are.",
    },
    summary:
      "A live Streamlit app built on five years of real gas turbine sensor data. It estimates NOx and CO emissions from operating conditions, flags unusual hours and reports honestly how accurate its estimates are.",
    problem:
      "Gas turbine operators measure NOx and CO with exhaust gas analysers. Analysers need calibration and maintenance, and their readings can drift or be lost during faults. Temperatures, pressures and energy yield are recorded anyway. Can they give a sensible cross-check on the emissions?",
    whyItMatters:
      "Gas turbines must deliver reliable energy while their combustion emissions are monitored and managed. A model that estimates emissions from routine operating data (in industry, a predictive emissions monitoring system) can support that, but only if its accuracy is measured honestly.",
    approach: [
      "Studied the physical system first (compressor, combustor, turbine), then explored 36,726 hourly records to answer five research questions about CO, NOx and energy yield.",
      "Kept the other emission and the year out of the model inputs, so the model never “cheats” with information it would not have in real use.",
      "Split the data by time: trained on the past and tested once on 2015, a year the models never saw. A random split would have looked far better (R² 0.86) than the honest result (0.27).",
      "Found that NOx dropped by about 8–9 mg/m³ at the start of 2014 for the same operating conditions, so the NOx model is trained on 2014 only.",
      "Compared a baseline with linear regression, random forest and gradient boosting using time-ordered cross-validation, and chose each model by a rule fixed in advance.",
    ],
    built: [
      "An exploratory notebook with 14 figures and a written interpretation of five research questions",
      "Separate NOx and CO prediction models, saved with their training ranges and test results",
      "A SQLite database with parameterised queries, filtering and yearly summaries checked against pandas",
      "Unusual-reading flags using a rolling robust z-score against the previous 720 hours",
      "A Streamlit app: predict emissions, explore emissions history, and see how accurate the predictions are",
      "Plain-language warnings when an input is outside the range the model was trained on",
    ],
    contribution:
      "I did the whole project myself: the research questions, data preparation, analysis, modelling, database, application, tests and written report.",
    tech: ["Python", "Pandas", "scikit-learn", "SQLite", "Streamlit", "Altair", "Matplotlib", "Seaborn", "pytest"],
    evidence: [
      { value: "36,726", label: "Hourly sensor records", note: "Five years (2011–2015), after removing 7 exact duplicates" },
      { value: "66", label: "Automated tests", note: "Database, models, monitoring and app; all passed on 4 Dec 2026" },
      { value: "±6.8", label: "Typical NOx error (mg/m³)", note: "On 2015 data the model never saw; 82% of predictions within ±10 mg/m³; R² = 0.32" },
      { value: "±1.0", label: "Typical CO error (mg/m³)", note: "On 2015 data; 91% of predictions within ±2 mg/m³; R² = 0.49" },
      { value: "4", label: "Models compared", note: "Baseline, linear regression, random forest and gradient boosting" },
    ],
    findings: [
      { label: "CO vs turbine inlet temperature", value: "r = −0.71", detail: "Strongest relationship with CO. Higher inlet temperatures tended to coincide with lower CO." },
      { label: "NOx vs ambient temperature", value: "r = −0.56", detail: "Strongest relationship with NOx, and the input the NOx model relies on most." },
      { label: "NOx step change in 2014", value: "≈ 8–9 mg/m³ lower", detail: "For the same operating conditions, NOx was lower in every quarter of 2014. The cause is not recorded in the data." },
      { label: "Honest test vs random split", value: "R² 0.27 vs 0.86", detail: "A random forest looked excellent on a random split, but explained far less when tested on the following year." },
      { label: "Unusual hours flagged", value: "1,040 NOx hours (2.8%)", detail: "Unusual compared with the previous month and worth reviewing. These are not confirmed faults." },
    ],
    progress: [
      { label: "Exploratory analysis and five research questions", state: "done" },
      { label: "NOx and CO prediction models with time-based testing", state: "done" },
      { label: "SQLite storage, Streamlit app and automated tests", state: "done" },
      { label: "Public deployment", state: "done" },
      { label: "Drift-aware retraining and prediction ranges", state: "next" },
    ],
    limitations: [
      "Built on public data from one turbine. It is not a certified emissions monitoring system and is not deployed at any plant.",
      "Predictions are rough estimates, not measurements. The NOx model over-predicts 2015 by about 3.7 mg/m³ on average.",
      "Fuel flow, fuel composition and combustion settings are not in the dataset, which limits how much of the NOx variation can be explained.",
      "Flags are statistical. They are not confirmed equipment faults or regulatory exceedances.",
    ],
    dataNote:
      "Public dataset: Gas Turbine CO and NOx Emission Data Set, UCI Machine Learning Repository (doi.org/10.24432/C5WC95). These are real sensor data from a turbine in north-western Turkey. I did not collect them.",
    screenshots: [
      { src: "/media/projects/turbineiq/00_app_predict.webp", alt: "TurbineIQ app predicting NOx and CO from turbine operating conditions", caption: "Live app: predicted NOx and CO compared with the real measured value" },
      { src: "/media/projects/turbineiq/00_app_history.webp", alt: "TurbineIQ emissions history chart with unusual readings marked", caption: "Emissions history, 2011–2015, with unusual hours marked" },
      { src: "/media/projects/turbineiq/00_app_accuracy.webp", alt: "TurbineIQ chart of predicted versus measured NOx in 2015", caption: "Predicted vs measured NOx on 2015, a year the model never saw" },
      { src: "/media/projects/turbineiq/turbine_inlet_temp_vs_co_regplot.webp", alt: "Scatter plot with regression line of turbine inlet temperature versus carbon monoxide", caption: "Analysis: turbine inlet temperature vs CO (r = −0.71)" },
      { src: "/media/projects/turbineiq/correlation_matrix_heatmap.webp", alt: "Correlation matrix heatmap of gas turbine variables", caption: "Analysis: correlation matrix across all sensor variables" },
      { src: "/media/projects/turbineiq/ambient_temperature_vs_NOx_regplot.webp", alt: "Scatter plot of ambient temperature versus nitrogen oxides", caption: "Analysis: ambient temperature vs NOx (r = −0.56)" },
      { src: "/media/projects/turbineiq/boxplots_of_CO_NOx_TEY_TIT_AT_CDP.webp", alt: "Boxplots of CO, NOx, TEY, TIT, AT and CDP", caption: "Analysis: boxplots used to investigate potential outliers" },
    ],
    links: [
      { label: "Open live app", href: "https://turbine-iq.streamlit.app/", kind: "live" },
      { label: "Source code", href: "https://github.com/AminaAdenuga/TurbineIQ", kind: "source" },
    ],
  },

  {
    slug: "logintel",
    title: "LogIntel",
    subtitle: "Industrial records digitisation and search",
    status: { label: "Live demo · working prototype", tone: "live" },
    simple: {
      problem:
        "Factories and plants keep important records on paper: logbooks, maintenance notes, inspection sheets. Finding one old record can mean digging through piles of files.",
      approach:
        "Take a photo, let the computer read it, and always let a person check before anything is saved. Never guess a missing value, and always keep the original.",
      solution:
        "An app that reads photos, scans, PDFs and Word files, sorts what it finds into neat fields and tables, and lets you find any saved record by date, name, equipment or any word.",
    },
    summary:
      "An app that turns paper industrial records (logbooks, maintenance records, inspection checklists, lab sheets) into checked, searchable digital records, keeping the original file every time.",
    problem:
      "Plants record a great deal on paper: shift logbooks, maintenance records, inspection checklists, laboratory sheets and incident reports. Paper is hard to search. Finding one maintenance record can mean opening hundreds of files, and the contents cannot easily be compared or exported.",
    whyItMatters:
      "Records are an operational history. If they can be digitised reliably, they become usable for trend review, maintenance planning and audits, while people keep the paper workflow they already trust.",
    approach: [
      "Preserve the original: every file is stored unchanged and fingerprinted (SHA-256), so duplicates are caught.",
      "Read, then check: text is taken directly from digital files and read with OCR from photos, and every value keeps a confidence score.",
      "Suggest, don't force: each of 12 document types suggests its own fields, and anything else labelled on the page is kept as an extra field.",
      "Never guess: missing values are marked “Not found”, uncertain values are highlighted, and nothing is marked Verified without a named reviewer.",
    ],
    built: [
      "Capture or upload of photos, scans, PDFs, Word and TIFF files, several at once",
      "OCR with EasyOCR and Tesseract, with table grid-line removal for handwritten sheets",
      "Automatic document-type suggestion, field extraction, date standardisation and table rebuilding",
      "A side-by-side review screen: the original on one side, the extracted values on the other",
      "Search by keyword, date, person, equipment, filename, department and status, with CSV and JSON export",
      "A full history of changes, with originals kept in PostgreSQL so they survive server restarts",
    ],
    contribution:
      "I designed the workflow and data model, and built the reading, structuring, review, search and storage stages, the interface and the test suite.",
    tech: ["Python", "Streamlit", "EasyOCR", "Tesseract OCR", "OpenCV", "PyMuPDF", "SQLAlchemy", "PostgreSQL", "pytest"],
    evidence: [
      { value: "59/59", label: "Automated tests passed", note: "53 fast tests and 6 OCR tests, 4 Dec 2026" },
      { value: "23/23", label: "Browser checks passed", note: "End-to-end run in Microsoft Edge" },
      { value: "12", label: "Document types supported", note: "8 identified correctly in testing" },
      { value: "30/30", label: "Hand-verified values read", note: "On one real handwritten compressor sheet. Other rows had misreadings, which were highlighted for checking." },
      { value: "8", label: "File formats accepted", note: "JPG, JPEG, PNG, PDF, DOCX, TIFF, WebP and BMP" },
    ],
    progress: [
      { label: "Data model, ingestion and original-file preservation", state: "done" },
      { label: "Reading, structuring and the review screen", state: "done" },
      { label: "Search, export and change history", state: "done" },
      { label: "Public demonstration deployment", state: "done" },
      { label: "Automatic page straightening and user accounts", state: "next" },
    ],
    limitations: [
      "A working prototype, tested on synthetic documents and one real handwritten sheet. It is not deployed in any industrial facility.",
      "The free online demo reads typed and printed documents. Handwriting reading needs more memory and runs locally.",
      "Handwriting accuracy varies, so every record needs a person's check. The app is designed around that.",
      "No user accounts yet. Use the public demo only with synthetic or non-confidential documents.",
    ],
    dataNote:
      "Screenshots use synthetic test documents, except the review example, which shows a real handwritten compressor sheet.",
    screenshots: [
      { src: "/media/projects/logintel/04_review_handwritten.webp", alt: "LogIntel review screen showing a handwritten sheet beside the extracted details", caption: "Checking a real handwritten sheet: uncertain values are highlighted" },
      { src: "/media/projects/logintel/03_view_record.webp", alt: "LogIntel saved record view", caption: "A saved record with its original document and history" },
      { src: "/media/projects/logintel/02_find_record.webp", alt: "LogIntel search screen with filters", caption: "Find any record by keyword, date, person or equipment" },
      { src: "/media/projects/logintel/01_add_record.webp", alt: "LogIntel add record screen", caption: "Add a record: photograph a page or upload files" },
    ],
    links: [
      { label: "Open live app", href: "https://log-intel.streamlit.app/", kind: "live" },
      { label: "Source code", href: "https://github.com/AminaAdenuga/Log_Intel", kind: "source" },
    ],
  },

  {
    slug: "chemwise",
    title: "ChemWise Calculator",
    subtitle: "Chemistry calculation web application",
    status: { label: "Live", tone: "live" },
    simple: {
      problem:
        "Chemistry students often get stuck on long calculations, and one small maths slip can hide whether they really understand the idea.",
      approach:
        "I started from the questions my own students find hardest and turned each one into a simple, step-by-step tool.",
      solution:
        "A free web app that works out molar mass, percentage composition and mole conversions, and shows the working so students learn while they check their answers.",
    },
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
      "Molar mass calculation from chemical formulae, with the working formula shown",
      "Percentage composition by mass of each element",
      "Mass-to-moles and moles-to-mass conversions",
      "Moles-to-particles and particles-to-moles conversions",
      "Element information lookup from the periodic table",
      "A light and dark mode for comfortable studying",
    ],
    contribution: "I designed, built, tested and deployed the application.",
    tech: ["Python", "Streamlit", "pytest", "Git & GitHub"],
    evidence: [
      { value: "Live", label: "Deployed on Streamlit Community Cloud" },
      { value: "22", label: "Automated tests", note: "Covering the calculation functions" },
      { value: "7", label: "Calculation tools", note: "As listed in the live app (v2.0)" },
    ],
    screenshots: [
      { src: "/media/projects/chemwise/01_molar_mass.webp", alt: "ChemWise molar mass calculator showing the molar mass of H2SO4", caption: "Molar mass of H₂SO₄, with the working formula shown" },
      { src: "/media/projects/chemwise/02_dashboard.webp", alt: "ChemWise dashboard listing the chemistry tools", caption: "The ChemWise workspace: seven chemistry tools in one place" },
    ],
    links: [
      { label: "Open live app", href: "https://chemwisecalculator.streamlit.app/", kind: "live" },
      { label: "Source code", href: "https://github.com/AminaAdenuga/chemwise_calculator_app", kind: "source" },
    ],
  },
];

/* Old shared links keep working: ?project=gas-turbine opens TurbineIQ. */
export const projectAliases: Record<string, string> = { "gas-turbine": "turbineiq" };

/* Portfolio-wide statistics shown above the project grid. All are sums of the figures above. */
export const projectStats: Metric[] = [
  { value: "5", label: "Live applications", note: "Each with open source code on GitHub" },
  { value: "335", label: "Automated tests", note: "FluidIQ 115 · SolarIQ 73 · TurbineIQ 66 · LogIntel 59 · ChemWise 22" },
  { value: "20 yrs", label: "of NASA solar data analysed", note: "Rooftop solar for five Nigerian cities" },
  { value: "36,726", label: "Turbine sensor records analysed", note: "Public UCI gas turbine dataset" },
];

/* How I solve problems: the method shown above the projects. */
export const method = [
  { title: "Understand", text: "Learn the physical system and the people who use the data before touching code.", example: "Studied turbine stages before analysing sensor columns." },
  { title: "Organise", text: "Structure the information so that nothing is lost or silently changed.", example: "FluidIQ and LogIntel keep every original and record each correction." },
  { title: "Investigate", text: "Compare options and test assumptions against evidence.", example: "Compared four models on a year they had never seen." },
  { title: "Build", text: "Use the simplest appropriate tools to make something people can use.", example: "Four live apps for chemistry, fluids, records and turbines." },
  { title: "Evaluate", text: "Test the work and state its limits honestly.", example: "262 automated tests; limitations documented in every project." },
];
