# 3rd-sem

A mobile-first, syllabus-first learning PWA. Its first outline is based on the user-provided SBTE Bihar Mechanical Engineering Semester III syllabus. Students can create multiple independent syllabus spaces or combine a syllabus with supporting PDFs.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` creates a production build; `npm run typecheck` checks TypeScript.

## Deploy on GitHub Pages

The GitHub Actions workflow in `.github/workflows/static.yml` builds a static export from `main` and publishes it under the repository path. The PDF outline parser runs locally in the browser so the published site does not depend on a server API. Changes are developed on the active Arena branch and should reach `main` through a pull request before the production deployment runs.

## App foundation (current branch)

The public site now sits on top of a real application skeleton, so every roadmap
phase has somewhere to land.

### Design system

The hand-drawn editorial system replaces the rust/charcoal palette:

| Token | Value | Use |
|---|---|---|
| `--ink` | `#14110F` | Text, 2px borders, offset shadows |
| `--paper` | `#FFFDF7` | Page and card ground |
| `--butter` / `--butter-soft` | `#FFD84D` / `#FFF1B8` | Primary highlight, badges |
| `--lilac` / `--lilac-soft` | `#CFC2F2` / `#ECE6FB` | Brand accent, primary buttons |
| `--sage` / `--sage-soft` | `#C3DCAA` / `#E9F1DD` | Live/success states |
| `--sky` / `--sky-soft` | `#BCD9F2` / `#E5F0FA` | Informational blocks |

Type is Archivo Black (display caps), Archivo Variable (UI), Space Mono
(numbering, labels) and Caveat (handwritten notes). Structure is 2px ink
borders, 3–8px offset shadows, 12–18px radii and speech-bubble cards — no soft
gradients. Tokens live in `src/app/brand-tokens.css`; app components use the
`.sx-` namespace in `src/app/app-system.css` so public marketing pages keep
their own rules.

### Routes

Public: `/`, `/paths/*`, `/courses/[slug]`, `/about`, `/about/sources-and-review`,
`/faq`, `/contact`, `/privacy`, `/terms`, `/whats-new`.

App (signed-in shell): `/dashboard`, `/learn`, `/library`, `/practice`,
`/leaderboard`, `/progress`, `/planner`, `/community`, `/profile`, `/onboarding`,
`/login`, `/admin`.

Learn is one recursive tree: `/learn/[track]/[[...path]]` resolves
state → board/programme → cohort → subject → unit for all four tracks. All
paths are pre-rendered by `generateStaticParams`, so the static export ships 114
pages with no client-side routing gaps.

### Curriculum taxonomy

`src/lib/curriculum.ts` defines a single node shape (`track | state | board |
programme | cohort | subject | chapter`) with a `live | planned` status.
`src/lib/curriculum-data.ts` supplies the trees:

- **Diploma** — Bihar → SBTE → Mechanical → Semester III, live, 9 subjects and
  36 units from `syllabus.ts`.
- **Boards, JEE, NEET** — structure only, every node marked `planned`.

`countChapters()` and `resolvePath()` keep coverage numbers and breadcrumbs
honest; a `planned` node never renders invented chapters.

### Auth and data

- `src/lib/supabase/client.ts` creates a browser client from
  `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` using
  `@supabase/ssr`.
- When those variables are absent, `/login` disables the form and says so — it
  never fabricates a session.
- `/dashboard`, `/progress`, `/planner` and `/leaderboard` read
  `src/lib/demo-data.ts` from `localStorage` and label it as demo data.
- `supabase/migrations/` still holds the schema and RLS policies; it is not
  applied to a live project yet.

### What is still not real

Lessons, notes, flashcards, question banks and assignments are not published.
`/practice`, `/community`, `/admin` and the planned tracks describe their planned
shape with zero fabricated questions or chapters. Vercel is not wired up; the
GitHub Pages workflow remains the deploy path.

## Current prototype

- Public discovery flow: a pilot-first landing page, the Bihar SBTE Mechanical Semester III catalog, static course-map detail pages for all nine courses, a public Sources & Review directory, About, Privacy, Terms, FAQ, Feedback/Contact, What’s New, and a branded 404 page. The catalog supports course-name/code search and filters by the actual course assessment labels. These pages describe course maps only; lessons and saved learner progress are not available.
- Course symbols are consistent hand-authored outline SVGs; no Unicode glyphs are used as course icons. The public page avoids unsupported social-proof numbers and labels other learning paths as coming soon.
- Static SEO metadata includes route-specific titles/descriptions, canonical URLs, Open Graph/Twitter summaries, `sitemap.xml`, and `robots.txt`. No analytics or push-notification service is configured.
- The visual identity follows the supplied 3rd-sem mark: vivid orange `#F85326`, charcoal `#231D1F`, and warm white `#FFFDF9`. The three-circle symbol is used in the wordmark, app icon, and footer; orange is the accent and darker rust `#C83D1C` is reserved for readable interactive text. Assets are in `public/brand-logo.svg` and `public/icon.svg`. Planned paths remain clearly distinct from the single current diploma pilot.
- Responsive dashboard, course/unit map, content-pending lesson shell, review/exam placeholders, progress, profile, and multi-PDF upload/review screens.
- English/Hindi/Hinglish selector; device language is suggested on first visit and can be changed.
- Select multiple PDFs as separate syllabus spaces or combine syllabus, exam pattern and notes in one space.
- Selectable-text PDFs are parsed locally in the browser for student correction; PDF bytes and extracted body text are not uploaded. Only filenames and outline metadata are saved in the browser. Scanned/image-only PDFs require OCR, which is not yet included.
- The PDF.js worker is copied from the installed dependency at build time; its Apache 2.0 license is included in the deployed output as `PDFJS-LICENSE.txt`.
- PWA manifest, icon, offline shell, and browser-local preferences.
- Supabase schema groundwork with row-level access policies is in `supabase/migrations/`; it has not been applied to a live project.

## Human-authored learning-content policy

No AI-generated lesson, explanation, figure, flashcard, question, or answer key is shipped in the app. Course names/unit headings are taken from the provided PDF and remain subject to human source review. Lesson, voice, and exam areas intentionally show “pending” until teacher-authored or approved reference material is supplied and a subject expert verifies it. The prototype therefore does **not** yet contain complete course lessons.

Sources will be researched India-first; suitable international educational sources may also be used only when the exact license or written permission allows the intended adaptation and reuse. “Free to view” or “free to download” is not enough. The Sources & attributions screen now lists public discovery links mapped to relevant courses; these are link-only candidates, not approved lesson material or reuse permissions. Keep source/license evidence in a register and show required credits with the relevant content. Privacy Policy, Terms of Use, and any cookie notice are separate launch requirements; they are not substitutes for per-content attribution.

## Content build plan

`CONTENT_BUILD_PLAN.md` tracks all nine courses and unit-level candidate references, with rights-check and faculty-review gates. The current proposed first full-depth plan is Strength of Materials (`SUBJECT_PLAN_2425303_STRENGTH.md`) and awaits user/faculty approval; it is not lesson content. The listed external materials are links for discovery only; no NPTEL/SBTE/book PDFs have been copied into lesson content.

## Not connected yet

- Supabase sign-in/cloud sync and private cloud file storage.
- OCR for scanned PDFs, AI features, generated video/podcast, or human-recorded audio.
- Complete syllabus subtopics, detailed source citations, reviewed questions, and official exam blueprints.

Local demo metadata is stored in this browser; clearing site data removes it. Never add service-role keys to client code.
