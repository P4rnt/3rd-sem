/**
 * Learner demo state.
 *
 * The static prototype has no server, so a small typed store in localStorage
 * stands in for the tables planned in `supabase/migrations/`. Every screen
 * labels these values as demo data. Do not read them as real learner records.
 */

export type DemoActivity = {
  id: string;
  kind: "lesson" | "quiz" | "flashcards" | "focus";
  label: string;
  sub: string;
  minutes: number;
  points: number;
  when: string;
};

export type DemoState = {
  name: string;
  track: "diploma" | "board" | "jee" | "neet";
  streakDays: number;
  weeklyMinutes: number;
  weeklyGoalMinutes: number;
  completedChapters: string[];
  topicProgress: { label: string; sub: string; percent: number; href: string }[];
  activity: DemoActivity[];
};

export const demoState: DemoState = {
  name: "Aarav Kumar",
  track: "diploma",
  streakDays: 6,
  weeklyMinutes: 214,
  weeklyGoalMinutes: 300,
  completedChapters: ["2425301-manufacturing/u1", "2425303-strength/u1"],
  topicProgress: [
    {
      label: "Strength of Materials",
      sub: "Unit 2 · Simple Stress and Strain",
      percent: 62,
      href: "/learn/diploma/bihar/sbte/mechanical/semester-3/2425303-strength",
    },
    {
      label: "Manufacturing Engineering",
      sub: "Unit 3 · Metal Forming Processes",
      percent: 34,
      href: "/learn/diploma/bihar/sbte/mechanical/semester-3/2425301-manufacturing",
    },
    {
      label: "Engineering Drawing / CAD",
      sub: "Unit 1 · CAD fundamentals",
      percent: 12,
      href: "/learn/diploma/bihar/sbte/mechanical/semester-3/2425305-cad",
    },
  ],
  activity: [
    {
      id: "a1",
      kind: "quiz",
      label: "Stress & strain quiz",
      sub: "8/10 correct · Strength of Materials",
      minutes: 12,
      points: 80,
      when: "Today",
    },
    {
      id: "a2",
      kind: "lesson",
      label: "Mohr's circle reading",
      sub: "Lesson opened · Unit 2",
      minutes: 24,
      points: 5,
      when: "Today",
    },
    {
      id: "a3",
      kind: "flashcards",
      label: "20 flashcards revised",
      sub: "Material Science · 15 easy, 5 again",
      minutes: 9,
      points: 45,
      when: "Yesterday",
    },
    {
      id: "a4",
      kind: "focus",
      label: "Focused study block",
      sub: "Timer session · Manufacturing",
      minutes: 45,
      points: 45,
      when: "Yesterday",
    },
  ],
};

export type LeagueRow = {
  rank: number;
  name: string;
  scope: string;
  points: number;
  streak: number;
  you?: boolean;
};

export const leagueRows: LeagueRow[] = [
  { rank: 1, name: "Sneha R.", scope: "SBTE Mechanical · Sem III", points: 1840, streak: 21 },
  { rank: 2, name: "Rahul M.", scope: "SBTE Mechanical · Sem III", points: 1712, streak: 14 },
  { rank: 3, name: "Aarav Kumar", scope: "SBTE Mechanical · Sem III", points: 1465, streak: 6, you: true },
  { rank: 4, name: "Pooja S.", scope: "SBTE Mechanical · Sem III", points: 1390, streak: 9 },
  { rank: 5, name: "Imran A.", scope: "SBTE Mechanical · Sem III", points: 1288, streak: 4 },
  { rank: 6, name: "Kavya N.", scope: "SBTE Mechanical · Sem III", points: 1170, streak: 11 },
  { rank: 7, name: "Deepak T.", scope: "SBTE Mechanical · Sem III", points: 1044, streak: 2 },
];

/** Scoring model from the product roadmap, kept in one place. */
export const pointWeights = [
  { label: "Quiz accuracy", weight: "× 10" },
  { label: "Lessons completed", weight: "× 5" },
  { label: "Flashcard mastery", weight: "× 3" },
  { label: "Assignment submitted", weight: "× 8" },
  { label: "Focused study minutes", weight: "× 1" },
  { label: "Peer-help answers", weight: "× 4" },
];

const KEY = "3sem-demo-v1";

export function loadDemoState(): DemoState {
  if (typeof window === "undefined") return demoState;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...demoState, ...(JSON.parse(raw) as Partial<DemoState>) } : demoState;
  } catch {
    return demoState;
  }
}

export function saveDemoState(next: DemoState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* Storage can be unavailable; demo state is not essential. */
  }
}
