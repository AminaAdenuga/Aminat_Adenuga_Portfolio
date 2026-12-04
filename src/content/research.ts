/* ============================================================================
   RESEARCH & PUBLICATIONS
   type: "Journal article" | "Conference paper" | "Conference poster" | "Ongoing research"
   Add a link (DOI, journal page or ResearchGate) in `link` when available.
   ========================================================================== */

export interface ResearchItem {
  title: string;
  type: "Journal article" | "Conference paper" | "Conference poster" | "Ongoing research";
  year: string;
  authors?: string;
  venue: string;
  detail?: string;
  award?: string;
  theme: string;
  link?: string;
}

export const research: ResearchItem[] = [
  {
    title:
      "Assessment of Mineral and Heavy Metal Content in Waterleaf (Talinum triangulare) Using Atomic Absorption Spectroscopy: A Case Study of Lusada Market, Igbesa",
    type: "Journal article",
    year: "2025",
    authors: "Aminu, S. O., Adenuga, A. A., Oladipo, F. M., & Gbadamosi, S. O.",
    venue: "OGITECH Journal of Pure and Applied Science, 1, 15–24",
    theme: "Food & environmental analysis · AAS",
  },
  {
    title:
      "Analysis of Organochlorine Pesticide Residues in the Igere River, Agbara, Ado-Odo/Ota Local Government Area, Ogun State, Nigeria",
    type: "Journal article",
    year: "2024",
    authors: "Aminu, S. O., & Adenuga, A. A.",
    venue: "Ilaro Journal of Science and Technology (IJST), 3",
    detail: "Published online October 2024.",
    theme: "Water quality · Environmental chemistry",
  },
  {
    title:
      "Green Synthesis and Evaluation of Ag-ZnO/Protonated Carbon Nitride Nanocomposite Using Clove Extract for Antibacterial and Photocatalytic Applications",
    type: "Conference poster",
    year: "2025",
    venue: "7th Research and Innovation Fair, Lagos State University",
    award: "Best Poster Presenter: Physical Sciences & Engineering",
    theme: "Nanomaterials · Green chemistry",
  },
  {
    title:
      "Assessment of Heavy Metal Concentrations in Soil and Vegetables from Mechanic Workshops in Igbesa and Agbara, Ogun State, Nigeria",
    type: "Conference paper",
    year: "2026",
    venue: "ASUP Zone C 9th National Academic Conference, Yaba College of Technology, Lagos",
    detail: "Paper presentation, 16–18 September 2026.",
    theme: "Soil & food safety · Heavy metals",
  },
  {
    title:
      "Comparative Synthesis and FTIR Characterization of Activated Carbon from Coconut Shell and Coconut Fibre for Biomass Waste Valorization",
    type: "Conference paper",
    year: "2026",
    authors: "Adenuga, A. A., & Aminu, S. O.",
    venue: "3rd International Biennial Conference, College of Physical Sciences, Federal University of Agriculture, Abeokuta",
    detail: "Paper ID: COLPHYS/2026/B87.",
    theme: "Materials · Biomass valorisation · FTIR",
  },
  {
    title:
      "Corrosion Inhibition and Adsorption Studies of Mild Steel in Acidic and Aqueous Media Using Hibiscus surattensis Extract",
    type: "Ongoing research",
    year: "In progress",
    venue: "MSc research project, Bells University of Technology",
    theme: "Corrosion · Green inhibitors",
  },
];
