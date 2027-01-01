// ===================== TYPES =====================
export interface Profile {
  fullName: string;
  dob: string;
  collegeName: string;
  department: string;
  course: string;
  semester: string;
  session: string;
  admissionYear: string;
  rollNumber: string;
  intro: string;
  interests: string;
  skills: string;
  hobbies: string;
  favSubjects: string;
  careerAmbitions: string;
  engInterests: string;
  achievements: string;
  strengths: string;
  improvements: string;
  photoUrl: string;
  address: string;
  email: string;
  phone: string;
}

export interface Teacher {
  name: string;
  designation: string;
  qualification: string;
  type: string; // Regular / Contract
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  attendance: { present: number; total: number };
  marks: { internal: number; external: number; max: number };
  notes: string;
}

export interface JeeChecklist {
  id: string;
  subject: string;
  topic: string;
  done: boolean;
}

export interface Goal {
  id: string;
  title: string;
  icon: string;
  description: string;
  targetYear: string;
  progress: number; // 0-100
}

export interface ChapterMeta {
  id: string;
  title: string;
  emoji: string;
  visible: boolean;
}

export interface InternshipData {
  company: string;
  role: string;
  duration: string;
  startDate: string;
  status: string;
  notes: string;
}

export interface LanguageData {
  name: string;
  level: string;
  progress: number;
  goals: string;
}

export interface AppData {
  profile: Profile;
  teachers: Teacher[];
  subjects: Subject[];
  jeeChecklist: JeeChecklist[];
  goals: Goal[];
  internship: InternshipData;
  chinese: LanguageData;
  chapters: ChapterMeta[];
  extraNotes: string;
}

// ===================== DEFAULTS =====================
export const defaultProfile: Profile = {
  fullName: "Prashant Kumar",
  dob: "2005-01-01",
  collegeName: "Government Polytechnic Muzaffarpur",
  department: "Mechanical Engineering",
  course: "Diploma in Engineering",
  semester: "4th Semester",
  session: "2025-2028",
  admissionYear: "2025",
  rollNumber: "",
  intro: "Mechanical Engineering Diploma student at Government Polytechnic Muzaffarpur, Bihar. Passionate about engineering, innovation, and building a strong foundation for competitive exams like JEE.",
  interests: "Thermodynamics, Machine Design, Coding, Chinese Language, AI & Robotics",
  skills: "Mechanical Drawing, CAD Basics, Python, Problem Solving, Team Leadership",
  hobbies: "Reading engineering journals, Learning Chinese, Playing chess, Fitness & Sports",
  favSubjects: "Thermal Engineering, Theory of Machines, Manufacturing Technology",
  careerAmbitions: "Clear JEE 2028, Get into IIT Bombay or NIT Trichy, Become a Mechanical Engineer in R&D, Work on cutting-edge technology and sustainable energy solutions",
  engInterests: "Thermodynamics, Fluid Mechanics, Robotics, Renewable Energy, Automobile Engineering, AI in Manufacturing",
  achievements: "Joined Diploma in Mechanical Engineering, Started JEE preparation from Class 11 equivalent, Learning Chinese language, Goal setting for IIT/NIT",
  strengths: "Dedicated and disciplined, Quick learner, Strong analytical thinking, Good time management",
  improvements: "Need to improve speed in problem solving, Focus on advanced mathematics, Build more hands-on project experience",
  photoUrl: "",
  address: "Muzaffarpur, Bihar",
  email: "",
  phone: ""
};

export const defaultTeachers: Teacher[] = [
  { name: "Prof. Vinay Ranjan Kumar", designation: "HOD / Lecturer", qualification: "B.Tech", type: "Regular" },
  { name: "Prof. Manish Kumar", designation: "Lecturer", qualification: "M.Tech", type: "Regular" },
  { name: "Prof. Madhuri Kumari", designation: "Lecturer", qualification: "Pursuing Ph.D", type: "Contract" },
  { name: "Prof. Aniket Kumar", designation: "Lecturer", qualification: "M.Tech", type: "Regular" },
  { name: "Prof. Ranjeet Kumar", designation: "Lecturer", qualification: "M.Tech", type: "Regular" },
  { name: "Prof. Chandrika Rawat", designation: "Lecturer (Sr Grade)", qualification: "Diploma", type: "Regular" },
  { name: "Prof. Birendra Jha", designation: "Lecturer (Sr Grade)", qualification: "Diploma", type: "Regular" },
  { name: "Prof. Kamal Kishore Pathak", designation: "Lecturer (Sr Grade)", qualification: "Diploma", type: "Regular" },
  { name: "Prof. Ramchandra Bhageria", designation: "Lecturer (Sr Grade)", qualification: "Diploma", type: "Regular" },
  { name: "Prof. Kumar Rajan Parmar", designation: "Lecturer", qualification: "Diploma", type: "Contract" },
];

export const defaultSubjects: Subject[] = [
  { id: "s1", code: "2015401", name: "Applied Mathematics-IV", attendance: { present: 0, total: 0 }, marks: { internal: 0, external: 0, max: 100 }, notes: "" },
  { id: "s2", code: "2015402", name: "Applied Mechanics", attendance: { present: 0, total: 0 }, marks: { internal: 0, external: 0, max: 100 }, notes: "" },
  { id: "s3", code: "2015403", name: "Thermal Engineering", attendance: { present: 0, total: 0 }, marks: { internal: 0, external: 0, max: 100 }, notes: "" },
  { id: "s4", code: "2015404", name: "Manufacturing Technology", attendance: { present: 0, total: 0 }, marks: { internal: 0, external: 0, max: 100 }, notes: "" },
  { id: "s5", code: "2015405", name: "Elements of Machine Design", attendance: { present: 0, total: 0 }, marks: { internal: 0, external: 0, max: 100 }, notes: "" },
  { id: "s6", code: "2015406", name: "Industrial Management & Entrepreneurship", attendance: { present: 0, total: 0 }, marks: { internal: 0, external: 0, max: 100 }, notes: "" },
];

export const defaultJee: JeeChecklist[] = [
  // Physics
  { id: "j1", subject: "Physics", topic: "Kinematics", done: false },
  { id: "j2", subject: "Physics", topic: "Laws of Motion", done: false },
  { id: "j3", subject: "Physics", topic: "Work, Energy & Power", done: false },
  { id: "j4", subject: "Physics", topic: "Rotational Motion", done: false },
  { id: "j5", subject: "Physics", topic: "Gravitation", done: false },
  { id: "j6", subject: "Physics", topic: "Thermodynamics", done: false },
  { id: "j7", subject: "Physics", topic: "Oscillations & Waves", done: false },
  { id: "j8", subject: "Physics", topic: "Electrostatics", done: false },
  { id: "j9", subject: "Physics", topic: "Current Electricity", done: false },
  { id: "j10", subject: "Physics", topic: "Magnetism & EM Induction", done: false },
  { id: "j11", subject: "Physics", topic: "Optics", done: false },
  { id: "j12", subject: "Physics", topic: "Modern Physics", done: false },
  // Chemistry
  { id: "j13", subject: "Chemistry", topic: "Atomic Structure", done: false },
  { id: "j14", subject: "Chemistry", topic: "Chemical Bonding", done: false },
  { id: "j15", subject: "Chemistry", topic: "Chemical Equilibrium", done: false },
  { id: "j16", subject: "Chemistry", topic: "Ionic Equilibrium", done: false },
  { id: "j17", subject: "Chemistry", topic: "Organic Chemistry Basics", done: false },
  { id: "j18", subject: "Chemistry", topic: "Hydrocarbons", done: false },
  { id: "j19", subject: "Chemistry", topic: "Thermochemistry", done: false },
  { id: "j20", subject: "Chemistry", topic: "Electrochemistry", done: false },
  { id: "j21", subject: "Chemistry", topic: "Coordination Compounds", done: false },
  { id: "j22", subject: "Chemistry", topic: "Chemical Kinetics", done: false },
  // Mathematics
  { id: "j23", subject: "Mathematics", topic: "Sets, Relations & Functions", done: false },
  { id: "j24", subject: "Mathematics", topic: "Trigonometry", done: false },
  { id: "j25", subject: "Mathematics", topic: "Complex Numbers", done: false },
  { id: "j26", subject: "Mathematics", topic: "Sequences & Series", done: false },
  { id: "j27", subject: "Mathematics", topic: "Quadratic Equations", done: false },
  { id: "j28", subject: "Mathematics", topic: "Permutations & Combinations", done: false },
  { id: "j29", subject: "Mathematics", topic: "Binomial Theorem", done: false },
  { id: "j30", subject: "Mathematics", topic: "Coordinate Geometry", done: false },
  { id: "j31", subject: "Mathematics", topic: "Calculus (Limits & Derivatives)", done: false },
  { id: "j32", subject: "Mathematics", topic: "Calculus (Integration)", done: false },
  { id: "j33", subject: "Mathematics", topic: "Vectors & 3D Geometry", done: false },
  { id: "j34", subject: "Mathematics", topic: "Statistics & Probability", done: false },
];

export const defaultGoals: Goal[] = [
  { id: "g1", title: "IIT Bombay", icon: "🎯", description: "Crack JEE Main & Advanced and get into IIT Bombay - Mechanical Engineering", targetYear: "2028", progress: 5 },
  { id: "g2", title: "NIT Trichy", icon: "🏛️", description: "Alternative dream college - NIT Tiruchirappalli through JEE Main", targetYear: "2028", progress: 5 },
  { id: "g3", title: "Clear 4th Semester", icon: "📘", description: "Score above 80% in 4th semester exams with strong understanding", targetYear: "2026", progress: 20 },
  { id: "g4", title: "Chinese Language HSK 2", icon: "🇨🇳", description: "Reach HSK Level 2 in Mandarin Chinese by end of 2026", targetYear: "2026", progress: 10 },
  { id: "g5", title: "Internship Complete", icon: "💼", description: "Successfully complete July internship and gain practical experience", targetYear: "2026", progress: 0 },
  { id: "g6", title: "5th Semester Ready", icon: "🚀", description: "Be fully prepared for 5th semester starting after internship", targetYear: "2027", progress: 0 },
];

export const defaultInternship: InternshipData = {
  company: "",
  role: "Intern - Mechanical Engineering",
  duration: "1 Month (July)",
  startDate: "2026-07-01",
  status: "Upcoming",
  notes: "Industrial training / internship during July break between 4th and 5th semester"
};

export const defaultChinese: LanguageData = {
  name: "Mandarin Chinese",
  level: "Beginner",
  progress: 10,
  goals: "HSK 1 → HSK 2 by end of 2026, basic conversational fluency, read simple texts"
};

export const defaultChapters: ChapterMeta[] = [
  { id: "cover", title: "Cover", emoji: "✨", visible: true },
  { id: "about", title: "About Me", emoji: "👤", visible: true },
  { id: "college", title: "College Info", emoji: "🏛️", visible: true },
  { id: "teachers", title: "Teachers", emoji: "👨‍🏫", visible: true },
  { id: "subjects", title: "Subjects", emoji: "📚", visible: true },
  { id: "attendance", title: "Attendance", emoji: "📊", visible: true },
  { id: "jee", title: "JEE Prep", emoji: "🎯", visible: true },
  { id: "goals", title: "Goals", emoji: "🏆", visible: true },
  { id: "internship", title: "Internship", emoji: "💼", visible: true },
  { id: "chinese", title: "Chinese", emoji: "🇨🇳", visible: true },
  { id: "heatmap", title: "Activity", emoji: "📈", visible: true },
  { id: "passport", title: "Passport", emoji: "🪪", visible: true },
  { id: "extra1", title: "Page 13", emoji: "📝", visible: false },
  { id: "extra2", title: "Page 14", emoji: "📝", visible: false },
  { id: "extra3", title: "Page 15", emoji: "📝", visible: false },
  { id: "extra4", title: "Page 16", emoji: "📝", visible: false },
  { id: "extra5", title: "Page 17", emoji: "📝", visible: false },
  { id: "extra6", title: "Page 18", emoji: "📝", visible: false },
  { id: "extra7", title: "Page 19", emoji: "📝", visible: false },
  { id: "extra8", title: "Page 20", emoji: "📝", visible: false },
  { id: "extra9", title: "Page 21", emoji: "📝", visible: false },
  { id: "extra10", title: "Page 22", emoji: "📝", visible: false },
  { id: "extra11", title: "Page 23", emoji: "📝", visible: false },
  { id: "extra12", title: "Page 24", emoji: "📝", visible: false },
];

export const STORAGE_KEY = "prashant-wrapped-2026";

export function getDefaults(): AppData {
  return {
    profile: { ...defaultProfile },
    teachers: defaultTeachers.map(t => ({ ...t })),
    subjects: defaultSubjects.map(s => ({ ...s, attendance: { ...s.attendance }, marks: { ...s.marks } })),
    jeeChecklist: defaultJee.map(j => ({ ...j })),
    goals: defaultGoals.map(g => ({ ...g })),
    internship: { ...defaultInternship },
    chinese: { ...defaultChinese },
    chapters: defaultChapters.map(c => ({ ...c })),
    extraNotes: "",
  };
}
