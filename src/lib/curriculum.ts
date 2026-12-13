/**
 * Curriculum taxonomy: shared types and traversal helpers.
 *
 * Every track (Diploma, Boards, JEE, NEET) is represented as one tree with the
 * same node kinds, so a single renderer can walk state → board → programme →
 * cohort → subject → chapter without special cases.
 *
 * Honesty rule: a node is `live` only when the public site can show verified
 * structure for it. Everything else is `planned` and must say so in the UI.
 * Curriculum data lives in `curriculum-data.ts`; this file holds no content.
 */

export type TrackId = "diploma" | "board" | "jee" | "neet";

export type NodeKind =
  | "track"
  | "state"
  | "board"
  | "programme"
  | "cohort"
  | "subject"
  | "chapter";

/** `live` = verified structure is published. `planned` = announced, not built. */
export type NodeStatus = "live" | "planned";

export type NodeMeta = {
  /** Official course/paper code, when the source provides one. */
  code?: string;
  /** Assessment label, e.g. "Theory + lab". */
  assessment?: string;
  /** Position inside the parent, 1-based. */
  order?: number;
  /** Scheduled teaching hours or indicative study minutes. */
  minutes?: number;
  /** Short factual line shown under the title. */
  note?: string;
};

export type TreeNode = {
  /** URL-safe id, unique among its siblings. */
  id: string;
  label: string;
  kind: NodeKind;
  status: NodeStatus;
  meta?: NodeMeta;
  children?: TreeNode[];
};

export type Track = {
  id: TrackId;
  label: string;
  /** One line that tells a student what this track is for. */
  tagline: string;
  /** Path to the track root node. */
  root: TreeNode;
  /** Accent token used by the UI: `butter | lilac | sage | sky`. */
  accent: "butter" | "lilac" | "sage" | "sky";
};

export type Crumb = { node: TreeNode; path: string[] };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Depth-first self-check used by tests and by the build-time dev banner. */
export function validateTrack(track: Track): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();

  const walk = (node: TreeNode, trail: string[]) => {
    const path = [...trail, node.id];
    if (!SLUG.test(node.id)) {
      problems.push(`Bad slug "${node.id}" at ${path.join("/")}`);
    }
    const key = path.join("/");
    if (seen.has(key)) problems.push(`Duplicate node ${key}`);
    seen.add(key);

    if (node.status === "live" && node.kind !== "chapter" && !node.children?.length) {
      problems.push(`Live node without children: ${key}`);
    }
    if (node.kind === "chapter" && node.children?.length) {
      problems.push(`Chapter nodes must be leaves: ${key}`);
    }
    for (const child of node.children ?? []) walk(child, path);
  };

  walk(track.root, []);
  return problems;
}

/** Resolve a URL segment path to the chain of nodes it names. */
export function resolvePath(
  track: Track,
  segments: string[],
): Crumb[] | null {
  const chain: Crumb[] = [{ node: track.root, path: [] }];
  let cursor = track.root;

  for (const segment of segments) {
    const next = cursor.children?.find((child) => child.id === segment);
    if (!next) return null;
    const path = [...chain[chain.length - 1].path, next.id];
    chain.push({ node: next, path });
    cursor = next;
  }

  return chain;
}

/** Canonical route for a node path inside a track. */
export function learnHref(trackId: TrackId, segments: string[]): string {
  return segments.length
    ? `/learn/${trackId}/${segments.join("/")}`
    : `/learn/${trackId}`;
}

/** Count live chapters below a node, for honest coverage numbers. */
export function countChapters(node: TreeNode): { live: number; total: number } {
  let live = 0;
  let total = 0;
  const walk = (current: TreeNode) => {
    if (current.kind === "chapter") {
      total += 1;
      if (current.status === "live") live += 1;
      return;
    }
    for (const child of current.children ?? []) walk(child);
  };
  walk(node);
  return { live, total };
}

/** Plural-safe label for a node kind. */
export const kindLabel: Record<NodeKind, string> = {
  track: "Track",
  state: "State",
  board: "Board",
  programme: "Programme",
  cohort: "Class / Semester",
  subject: "Subject",
  chapter: "Unit / Chapter",
};
