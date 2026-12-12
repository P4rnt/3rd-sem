export type ReferenceStatus = "link-only" | "rights-review-required";

export type LearningReference = {
  title: string;
  organization: string;
  url: string;
  kind: string;
  status: ReferenceStatus;
  note: string;
  courseCodes?: string[];
};

const allCourses = [
  "2425301",
  "2425302",
  "2425303",
  "2425304",
  "2425305",
  "2425306",
  "2400207",
  "2400108",
  "2400110",
];

/**
 * Public discovery/reference links only. This list does not grant permission
 * to copy, adapt, translate, download, or redistribute linked materials.
 * Record item-level rights before adding any source material to lessons.
 */
export const learningReferences: LearningReference[] = [
  {
    title: "SBTE Bihar syllabus portal",
    organization: "State Board of Technical Education, Bihar",
    url: "https://sbte.bihar.gov.in/syllabus.htm",
    kind: "Official syllabus reference",
    status: "link-only",
    note: "Use to verify official course and unit coverage. It is the syllabus reference, not permission to republish other linked material.",
    courseCodes: allCourses,
  },
  {
    title: "SBTE Bihar official portal and LMS entry point",
    organization: "State Board of Technical Education, Bihar",
    url: "https://sbte.bihar.gov.in/",
    kind: "Official portal / LMS directory",
    status: "link-only",
    note: "Only publicly accessible pages are listed. Do not access or reuse login-protected LMS files without authorization and item-level rights review.",
    courseCodes: allCourses,
  },
  {
    title: "NPTEL course catalogue",
    organization: "National Programme on Technology Enhanced Learning",
    url: "https://nptel.ac.in/courses?all=1",
    kind: "Course and lecture discovery",
    status: "rights-review-required",
    note: "Use to discover relevant courses and link to original items. Viewing or free enrolment does not establish permission to republish or adapt.",
    courseCodes: ["2425301", "2425302", "2425303", "2425304"],
  },
  {
    title: "Fundamentals Of Manufacturing Processes",
    organization: "Prof. D. K. Dwivedi · IIT Roorkee · NPTEL",
    url: "https://nptel.ac.in/courses/112107219",
    kind: "Candidate supplementary course · Manufacturing Engineering",
    status: "rights-review-required",
    note: "Course page covers manufacturing, casting, forming, joining, machining and heat treatment. Link to NPTEL; no copying or adaptation permission has been recorded for individual items.",
    courseCodes: ["2425301"],
  },
  {
    title: "Materials Science",
    organization: "Prof. S. K. Gupta · IIT Delhi · NPTEL",
    url: "https://nptel.ac.in/courses/122102008",
    kind: "Candidate supplementary course · Material Science",
    status: "rights-review-required",
    note: "Course page includes materials science and phase-diagram lessons. Check unit-by-unit fit against the SBTE diploma outline; use the original link only unless item-level reuse rights are confirmed.",
    courseCodes: ["2425302"],
  },
  {
    title: "Theory and Practice of Non Destructive Testing",
    organization: "Prof. Ranjit Bauri · IIT Madras · NPTEL",
    url: "https://nptel.ac.in/courses/113106070",
    kind: "Candidate supplementary course · NDT",
    status: "rights-review-required",
    note: "Potential support for the non-destructive testing unit. Link to the source; do not copy course videos, transcripts, slides or assignments without item-level permission.",
    courseCodes: ["2425302"],
  },
  {
    title: "Strength of Materials",
    organization: "Prof. M. S. Sivakumar · IIT Madras · NPTEL",
    url: "https://nptel.ac.in/courses/112106141",
    kind: "Candidate supplementary course · Strength of Materials",
    status: "rights-review-required",
    note: "Topics include axial deformation, stress, torsion, bending, beam deflection and shear. Compare against the SBTE unit map; link to original material unless reuse rights are confirmed.",
    courseCodes: ["2425303"],
  },
  {
    title: "Basic Thermodynamics",
    organization: "Prof. Suman Chakraborty · IIT Kharagpur · NPTEL",
    url: "https://nptel.ac.in/courses/112105123",
    kind: "Candidate supplementary course · Thermodynamics",
    status: "rights-review-required",
    note: "Course page covers thermodynamic laws, pure substances, ideal gases and power cycles. Link to original material; no item-level reuse permission is recorded.",
    courseCodes: ["2425304"],
  },
  {
    title: "FreeCAD tutorials",
    organization: "Spoken Tutorial Project · IIT Bombay",
    url: "https://spoken-tutorial.org/tutorial-search/?search_foss=FreeCAD&search_language=English",
    kind: "Candidate software/practice resource · CAD",
    status: "rights-review-required",
    note: "Public tutorials cover FreeCAD drafting and modelling workflows. The site displays a CC BY-SA notice for qualifying material, with exceptions; verify the exact asset, creation date and license notice before adapting. Linking to the original is the current use.",
    courseCodes: ["2425305"],
  },
  {
    title: "The Constitution of India (2022 edition)",
    organization: "Legislative Department · Government of India · India Code",
    url: "https://www.indiacode.nic.in/bitstream/123456789/19632/1/the_constitution_of_india.pdf",
    kind: "Primary legal text · Indian Constitution",
    status: "link-only",
    note: "This linked PDF identifies itself as the May 2022 edition. Check for later amendments and current official text before using it for date-sensitive teaching; no republication rights are recorded here.",
    courseCodes: ["2400207"],
  },
  {
    title: "Indian Knowledge Systems Division resources",
    organization: "IKS Division · Ministry of Education, Government of India",
    url: "https://iksindia.org/resources/",
    kind: "Official reference directory · Indian Knowledge Systems",
    status: "rights-review-required",
    note: "Use to discover official IKS publications and resources. Check the license on the exact publication before quoting, translating or adapting it.",
    courseCodes: ["2400108"],
  },
  {
    title: "IKS Division standard licensing notice",
    organization: "IKS Division · Ministry of Education, Government of India",
    url: "https://iksindia.org/assets/img/Guidelines/NOtice-Standard-License-for-IKS-Publications.pdf",
    kind: "License-policy reference · not lesson content",
    status: "rights-review-required",
    note: "The notice describes CC BY-SA for IKS publications. Verify that a specific publication is covered, retain attribution, disclose changes, and apply ShareAlike to adaptations as required.",
    courseCodes: ["2400108"],
  },
  {
    title: "Department-wise schemes of Ministry of Rural Development",
    organization: "National Portal of India · Government of India",
    url: "https://www.india.gov.in/category/housing-local-services/subcategory/ews-rural-housing/details/department-wise-schemes-of-ministry-of-rural-development",
    kind: "Candidate official reference · Community Development",
    status: "link-only",
    note: "Potential reference for schemes and rural-development context. Verify current scheme details and link to the original; this directory does not grant republication rights.",
    courseCodes: ["2400110"],
  },
  {
    title: "NPTEL learner FAQ",
    organization: "National Programme on Technology Enhanced Learning",
    url: "https://nptel.ac.in/faq",
    kind: "Access and download information",
    status: "link-only",
    note: "Free viewing or download is not treated as permission to republish or adapt material.",
    courseCodes: ["2425301", "2425302", "2425303", "2425304"],
  },
  {
    title: "NPTEL Terms of Use",
    organization: "National Programme on Technology Enhanced Learning",
    url: "https://onlinecourses-archive.nptel.ac.in/modules/nptel/assets/html/terms.html",
    kind: "Rights and use terms",
    status: "rights-review-required",
    note: "Review the terms and the individual item's license before copying, adapting, translating or redistributing course content.",
    courseCodes: ["2425301", "2425302", "2425303", "2425304"],
  },
];
