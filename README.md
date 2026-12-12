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

## Current prototype

- The landing page uses an editorial, paper-led visual identity: warm paper `#F6F2E9`, forest `#234538`, sage `#557351`, clay `#C86F4A`, and aged brass `#C9A15A`. The open-book learning-path logo is designed for a broad platform; currently available course maps are clearly distinguished from planned paths. Assets are in `public/brand-logo.svg` and `public/icon.svg`; the approved landing-page visual concept is in `design/landing-page-concept.png`.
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

`CONTENT_BUILD_PLAN.md` tracks all nine courses and unit-level candidate references, with rights-check and faculty-review gates. The listed external materials are links for discovery only; no NPTEL/SBTE/book PDFs have been copied into lesson content.

## Not connected yet

- Supabase sign-in/cloud sync and private cloud file storage.
- OCR for scanned PDFs, AI features, generated video/podcast, or human-recorded audio.
- Complete syllabus subtopics, detailed source citations, reviewed questions, and official exam blueprints.

Local demo metadata is stored in this browser; clearing site data removes it. Never add service-role keys to client code.
