import { courses } from "@/lib/syllabus";
import type { Track, TreeNode } from "@/lib/curriculum";

/**
 * Curriculum shells for all four tracks.
 *
 * Only the Bihar SBTE Mechanical Semester III pilot is `live`: its nine course
 * maps are the units that already exist in `syllabus.ts`. The Boards, JEE and
 * NEET trees are structure-only shells marked `planned`, so navigation exists
 * end to end without inventing chapters, videos or question banks.
 */

function plannedNode(
  id: string,
  label: string,
  kind: TreeNode["kind"],
  note?: string,
  children?: TreeNode[],
): TreeNode {
  return { id, label, kind, status: "planned", meta: note ? { note } : undefined, children };
}

const diplomaCourses: TreeNode[] = courses.map((course, index) => ({
  id: `${course.code}-${course.id}`,
  label: course.title,
  kind: "subject" as const,
  status: "live" as const,
  meta: {
    code: course.code,
    assessment: course.assessment,
    order: index + 1,
    note: course.short,
  },
  children: course.units.map((unit, unitIndex) => ({
    id: unit.id,
    label: unit.title,
    kind: "chapter" as const,
    status: "live" as const,
    meta: {
      order: unitIndex + 1,
      note: "Unit heading from the SBTE syllabus source. Lessons are not published yet.",
    },
  })),
}));

const diploma: Track = {
  id: "diploma",
  label: "Diploma",
  tagline: "State board polytechnic branches, one semester at a time.",
  accent: "butter",
  root: {
    id: "diploma",
    label: "Diploma",
    kind: "track",
    status: "live",
    children: [
      {
        id: "bihar",
        label: "Bihar",
        kind: "state",
        status: "live",
        meta: { note: "One board and one branch are mapped so far." },
        children: [
          {
            id: "sbte",
            label: "SBTE Bihar",
            kind: "board",
            status: "live",
            meta: { note: "State Board of Technical Education, Bihar." },
            children: [
              {
                id: "mechanical",
                label: "Mechanical Engineering",
                kind: "programme",
                status: "live",
                meta: { note: "Diploma in Mechanical Engineering." },
                children: [
                  {
                    id: "semester-3",
                    label: "Semester III",
                    kind: "cohort",
                    status: "live",
                    meta: {
                      note: "Nine courses: seven theory/lab papers plus internship and non-exam courses.",
                    },
                    children: diplomaCourses,
                  },
                  plannedNode("semester-4", "Semester IV", "cohort", "Next semester in the pipeline."),
                ],
              },
              plannedNode("civil", "Civil Engineering", "programme", "Branch not mapped yet."),
              plannedNode("cse", "Computer Science & Engineering", "programme", "Branch not mapped yet."),
              plannedNode("electrical", "Electrical Engineering", "programme", "Branch not mapped yet."),
            ],
          },
        ],
      },
      plannedNode("maharashtra", "Maharashtra", "state", "MSBTE mapping is planned."),
      plannedNode("uttar-pradesh", "Uttar Pradesh", "state", "BTEUP mapping is planned."),
    ],
  },
};

const boardSkeleton = (boardId: string, boardLabel: string, note: string): TreeNode =>
  plannedNode(boardId, boardLabel, "board", note, [
    plannedNode("class-9", "Class 9", "cohort", "Science and Mathematics planned first."),
    plannedNode("class-10", "Class 10", "cohort", "Science and Mathematics planned first."),
  ]);

const board: Track = {
  id: "board",
  label: "School / Boards",
  tagline: "CBSE, ICSE and state boards, Class 8 to 12.",
  accent: "sage",
  root: {
    id: "board",
    label: "School / Boards",
    kind: "track",
    status: "planned",
    meta: { note: "Structure only. No board chapter is published yet." },
    children: [
      plannedNode("cbse", "CBSE", "board", "Classes 8–12.", [
        plannedNode("class-9", "Class 9", "cohort"),
        plannedNode("class-10", "Class 10", "cohort"),
        plannedNode("class-11", "Class 11", "cohort"),
        plannedNode("class-12", "Class 12", "cohort"),
      ]),
      boardSkeleton("icse", "ICSE / ISC", "CISCE classes 9–12."),
      plannedNode("state-boards", "State Boards", "board", "Bihar Board first, then demand-led.", [
        plannedNode("bihar-board", "Bihar Board", "board"),
        plannedNode("up-board", "UP Board", "board"),
        plannedNode("maharashtra-board", "Maharashtra Board", "board"),
      ]),
    ],
  },
};

const jee: Track = {
  id: "jee",
  label: "JEE",
  tagline: "JEE Main and Advanced, chapter by chapter.",
  accent: "lilac",
  root: {
    id: "jee",
    label: "JEE",
    kind: "track",
    status: "planned",
    meta: { note: "Structure only. No JEE chapter is published yet." },
    children: [
      plannedNode("physics", "Physics", "subject", "Mechanics first."),
      plannedNode("chemistry", "Chemistry", "subject", "Physical chemistry first."),
      plannedNode("mathematics", "Mathematics", "subject", "Algebra first."),
    ],
  },
};

const neet: Track = {
  id: "neet",
  label: "NEET",
  tagline: "NCERT-first Biology, Physics and Chemistry.",
  accent: "sky",
  root: {
    id: "neet",
    label: "NEET",
    kind: "track",
    status: "planned",
    meta: { note: "Structure only. No NEET chapter is published yet." },
    children: [
      plannedNode("biology", "Biology", "subject", "Class 11 Botany and Zoology."),
      plannedNode("physics", "Physics", "subject"),
      plannedNode("chemistry", "Chemistry", "subject"),
    ],
  },
};

export const tracks: Track[] = [diploma, board, jee, neet];

export const trackById = (id: string): Track | undefined =>
  tracks.find((track) => track.id === id);
