export type Unit = { id: string; title: string };
export type CourseIconName =
  | "manufacturing"
  | "materials"
  | "strength"
  | "thermodynamics"
  | "cad"
  | "internship"
  | "constitution"
  | "knowledge"
  | "community";
export type Course = {
  id: string;
  code: string;
  title: string;
  short: string;
  tone: string;
  icon: CourseIconName;
  assessment: string;
  units: Unit[];
};

const units = (titles: string[]) =>
  titles.map((title, i) => ({
    id: `u${i + 1}`,
    title,
  }));

export const courses: Course[] = [
  {
    id: "manufacturing",
    code: "2425301",
    title: "Manufacturing Engineering",
    short: "Manufacturing",
    tone: "mint",
    icon: "manufacturing",
    assessment: "Theory + lab",
    units: units([
      "Introduction to Manufacturing Processes",
      "Casting Processes",
      "Metal Forming Processes",
      "Joining Processes",
      "Machining and Machine Tools",
    ]),
  },
  {
    id: "materials",
    code: "2425302",
    title: "Material Science & Engineering",
    short: "Material Science",
    tone: "sand",
    icon: "materials",
    assessment: "Theory",
    units: units([
      "Introduction to Engineering Material",
      "Ferrous Metal & Phase Diagram",
      "Non-Ferrous Metal & Anti-Friction Alloy",
      "Destructive and Non-Destructive Testing",
      "Advanced Material",
    ]),
  },
  {
    id: "strength",
    code: "2425303",
    title: "Strength of Materials for Mechanical Engineering",
    short: "Strength of Materials",
    tone: "lavender",
    icon: "strength",
    assessment: "Theory + lab",
    units: units([
      "Direct Stresses and Strains in Components",
      "Shear Force, Bending Moment, Slope and Deflection",
      "Bending and Shear Stresses in Beam-type Members",
      "Torsion of Shaft",
      "Stresses and Deflection in Helical Springs",
      "Thin Cylindrical and Spherical Pressure Vessels",
      "Principal Stresses",
    ]),
  },
  {
    id: "thermo",
    code: "2425304",
    title: "Basic Thermodynamics",
    short: "Thermodynamics",
    tone: "peach",
    icon: "thermodynamics",
    assessment: "Theory + lab",
    units: units([
      "Fundamental Concepts of Thermodynamics",
      "Laws of Thermodynamics",
      "Thermodynamic Cycles",
      "Properties of Steam and Steam Power",
      "Pure Substances, Ideal and Real Gases",
    ]),
  },
  {
    id: "cad",
    code: "2425305",
    title: "Computer Aided Drafting and Modeling",
    short: "CAD & Modelling",
    tone: "sky",
    icon: "cad",
    assessment: "Practical + term work",
    units: units([
      "Basic Computer Aided Drafting",
      "Advanced Computer Aided Drafting",
      "Applications of Computer Aided Drafting",
      "CAD Software — Working",
      "CAD Software — Solid Modeling",
      "Drafting and Plotting using Computer",
    ]),
  },
  {
    id: "internship",
    code: "2425306",
    title: "Summer Internship I",
    short: "Summer Internship",
    tone: "sand",
    icon: "internship",
    assessment: "Internship + report",
    units: units([]),
  },
  {
    id: "constitution",
    code: "2400207",
    title: "Indian Constitution",
    short: "Indian Constitution",
    tone: "lavender",
    icon: "constitution",
    assessment: "Course activities",
    units: units([
      "Constitution and Preamble",
      "Fundamental Rights and Directive Principles",
      "Governance and Amendments",
    ]),
  },
  {
    id: "iks",
    code: "2400108",
    title: "Essence of Indian Knowledge System and Tradition",
    short: "Indian Knowledge System",
    tone: "peach",
    icon: "knowledge",
    assessment: "Theory + activities",
    units: units([
      "Introduction to Indian Knowledge Systems",
      "IKS Domains and Relevance in Technical Education",
    ]),
  },
  {
    id: "community",
    code: "2400110",
    title: "Community / Society Development",
    short: "Community Development",
    tone: "mint",
    icon: "community",
    assessment: "Non-exam course",
    units: units([
      "Community and Society Development Framework",
      "Community Development Initiatives",
      "Community Development Schemes",
    ]),
  },
];
