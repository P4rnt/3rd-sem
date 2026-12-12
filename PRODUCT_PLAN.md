# 3rd-sem — Product Plan and Human-Content Rules

**Status:** Mobile-first prototype implemented; complete lesson content is intentionally blocked pending human-authored material and expert review.
**Product name:** `3rd-sem` (matches the repository name; keep this name).
**Initial pilot source:** SBTE Bihar Diploma in Mechanical Engineering, Semester III, 2024–25 syllabus uploaded by the user (75-page PDF).
**Product ambition:** a syllabus-first, multilingual learning and exam-preparation platform that can later serve SBTE semesters, JEE, NEET, and other boards/exams without hard-coding the product to Mechanical Engineering.

## 1. Product in one sentence

Turn a student's own syllabus into a verified, non-repetitive learning path with two difficulty layers, short lessons, recall practice, voice/video-friendly explanations, and exam-aligned revision—while keeping every official syllabus outcome traceable to its source.

## 2. Product principles

1. **Syllabus first, not a generative AI course.** The uploaded syllabus is the coverage contract. Every published lesson maps to a source page, unit, topic, and outcome; the app does not generate subject explanations or answers.
2. **Two layers, same syllabus coverage.**
   - **Layer 1 — Core / Medium:** plain-language concept, prerequisites, essential definitions, one worked example, visual/analogy, and a short check. It is not a reduced syllabus.
   - **Layer 2 — Deep / Hard:** derivations, multi-step numericals, edge cases, comparisons, practical/design decisions, and exam-style application. It expands the same topic; it does not silently add unrelated syllabus.
   - A learner can switch layer topic-by-topic. Diagnostic results can recommend a layer but never lock a learner into one.
3. **Teach, retrieve, apply, revisit.** A Duolingo-inspired loop: learn a small concept → answer from memory → get corrective feedback → earn progress → revisit at spaced intervals. Avoid streak pressure that punishes students.
4. **One concept, one canonical record.** Repeated ideas are linked to the same concept and re-taught only when a new prerequisite, application, or syllabus outcome requires it. No duplicate flashcards/questions with merely changed wording.
5. **Evidence and transparency.** Separate official syllabus text from teacher-authored explanations. Keep citations/links and content versioning; flag uncertain OCR for human correction.
6. **Accessible, mobile-first, low-bandwidth.** English plus Hindi/Hinglish-ready text/audio, downloadable lightweight notes where allowed, captions/transcripts, adjustable audio speed, and usable touch targets.
7. **No AI-written learning content.** Lessons, translations, figures, flashcards, questions, answer keys, and audio scripts must come from human-authored or explicitly approved source material and be checked by a subject expert. If no approved source exists, show “not available yet” rather than fill the gap.

## 3. Initial uploaded syllabus: what the pilot must cover

The uploaded PDF is 75 pages. Semester III shows **nine courses, 30 credits, and a 1,000-mark assessment scheme** (including theory, term-work, and lab assessment where applicable). The learner-facing course catalogue should preserve course code, official title, course outcomes, assessment mode, practicals, term work, and source page references.

| Code    | Official course (short title)                                  | Official unit map captured from the PDF                                                                                                                                                                                                                                                               |
| ------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2425301 | Manufacturing Engineering                                      | 1. Introduction to Manufacturing Processes; 2. Casting Processes; 3. Metal Forming Processes; 4. Joining Processes; 5. Machining and Machine Tools                                                                                                                                                    |
| 2425302 | Material Science & Engineering                                 | 1. Introduction to Engineering Material; 2. Ferrous Metal & Phase Diagram; 3. Non-Ferrous Metal & Anti-Friction Alloy; 4. Destructive and Non-Destructive Testing; 5. Advanced Material                                                                                                               |
| 2425303 | Strength of Materials for Mechanical Engineering               | 1. Direct Stresses and Strains in Components; 2. Shear Force, Bending Moment, Slope and Deflection; 3. Bending and Shear Stresses in Beam-type Members; 4. Torsion of Shaft; 5. Stresses and Deflection in Helical Springs; 6. Thin Cylindrical and Spherical Pressure Vessels; 7. Principal Stresses |
| 2425304 | Basic Thermodynamics (PDF wording varies slightly in headings) | 1. Fundamental Concepts of Thermodynamics; 2. Laws of Thermodynamics; 3. Thermodynamic Cycles; 4. Properties of Steam and Steam Power; 5. Pure Substances, Ideal and Real Gases                                                                                                                       |
| 2425305 | Computer Aided Drafting and Modeling                           | 1. Basic Computer Aided Drafting; 2. Advanced Computer Aided Drafting; 3. Applications of Computer Aided Drafting; 4. CAD Software—Working; 5. CAD Software—Solid Modeling; 6. Drafting and Plotting using Computer                                                                                   |
| 2425306 | Summer Internship I (after Semester II)                        | Internship outcomes, activity/report evidence and assessment—not a conventional theory-unit path                                                                                                                                                                                                      |
| 2400207 | Indian Constitution                                            | 1. Constitution and Preamble; 2. Fundamental Rights and Directive Principles; 3. Governance and Amendments                                                                                                                                                                                            |
| 2400108 | Essence of Indian Knowledge System and Tradition               | 1. Introduction to Indian Knowledge Systems; 2. IKS Domains and Relevance in Current Technical Education                                                                                                                                                                                              |
| 2400110 | Community/Society Development (non-exam course)                | 1. Community and Society Development Framework; 2. Community Development Initiatives; 3. Community Development Schemes                                                                                                                                                                                |

**Pilot boundary:** This is one uploaded syllabus, not the entire product curriculum. The platform should be multi-board and multi-exam from its data model onward. Do not assume every course is a theory exam: practicals, lab outcomes, term work, internship, and non-exam courses need their own activity types. Before publishing content, extract and validate all topic/subtopic detail and assessment constraints against the original PDF. The table above is a navigation-level map, not a substitute for that audit.

## 4. Learning-content model

### Syllabus hierarchy

`Exam/Board → Programme → Term → Course → Official unit → Syllabus topic → Learning objective/outcome → Lesson → Activity/assessment`

Each imported item stores: source file and page, original text, normalized text, OCR confidence, official/source-derived/human-authored status, reviewer status, content version, language, prerequisites, and tags. Preserve the student's original PDF privately; never replace its text with an AI rewrite.

### Lesson template

- What you will be able to do (mapped to an official outcome)
- 2–5 minute explanation in selected language and layer
- Diagram/figure or worked example where it materially helps
- Key terms/formulas, with units and assumptions
- “Explain it back” retrieval prompt
- 3–7 short practice items with answer reasoning, not just a score
- One application or exam-style problem
- Confidence rating and “review later” action
- References: syllabus page plus vetted supplementary source(s)

### Activity formats

Flashcards (concept, formula, diagram-label, misconception), multiple choice, numeric response with units/tolerance, step-ordering, matching, diagram labelling, worked-solution steps, oral explain-back, and timed mini-tests. Every item links to an objective and has a unique canonical identity to prevent duplicates. Voice and podcast are optional formats recorded or read from approved human-authored scripts; always provide transcript and controls.

### Two-layer example

**Example lesson structure only:** Core and Deep cover the same official outcome at different depth. The actual explanation, example, figure and questions must come from teacher-authored material and be reviewed before publication; no sample subject lesson is approved in this plan.

## 5. Proposed app pages and visual direction

Visual style: warm off-white canvas, deep ink/navy text, one confident cobalt/teal accent, a restrained amber achievement color, rounded but not childish cards, clear diagrams, and a small “3rd-sem” wordmark. Keep Duolingo-like encouragement and progression, but use original artwork, naming, iconography, and interaction design—do not copy its characters, screens, or proprietary assets. Mobile is the primary layout; desktop uses a focused sidebar and wider lesson canvas.

| Page                            | What the learner sees / key actions                                                                                                             |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Welcome & account            | “Start with your syllabus”; sign in, language, accessibility, privacy and age-appropriate consent choices.                                      |
| 2. Create learning space        | Choose board/exam/programme/term or upload a PDF; show file limits, privacy, and supported scans clearly.                                       |
| 3. Syllabus review              | Parsed course/unit preview with source-page links and editable OCR corrections; learner confirms before generating a plan.                      |
| 4. Goal & preferences           | Exam date, available minutes, preferred language/voice, Core/Deep preference, confidence and study days.                                        |
| 5. Home / learning dashboard    | “Continue learning” hero, weekly goal, next review, course progress, due cards, and gentle XP/progress feedback. No guilt-based streak screen.  |
| 6. Course library               | Search/filter courses, completion and exam relevance, theory/practical labels, and course source details.                                       |
| 7. Course/unit map              | Official units as a clear path; each unit shows outcomes, readiness, lesson count, reviews, and both-layer availability.                        |
| 8. Topic/lesson                 | Focused explanation, layer switch, figure/video placeholder, audio playback/transcript, key takeaways, citations, save/share-disabled controls. |
| 9. Practice / game              | One task at a time, accessible answer input, immediate explanation, retry hints, and a small progress indicator.                                |
| 10. Flashcards & review         | Spaced review queue, confidence buttons, due dates, filters by course/unit, and edit/report issue.                                              |
| 11. Voice / mini-podcast        | Short approved audio lessons with transcript, speed, pause/resume, download policy, and source/course labels.                                   |
| 12. Exam practice               | Blueprint derived from the uploaded assessment scheme; topic coverage, timed/untimed modes, marks, rationale, and weak-topic review.            |
| 13. Progress & insights         | Mastery by official outcome, recall/accuracy trends, unfinished units, and recommended next action—no misleading “AI certainty” score.          |
| 14. Uploads, settings & support | Manage/delete files and account data, language/audio/accessibility settings, export, feedback, and content/source reporting.                    |

**Visual mock-up scope:** generate page images in batches after the user approves this plan and confirms the preferred language/style; the inventory is intentionally page-by-page so each screen can be produced and reviewed without pretending a single poster is a complete UI. Logo concept should be a distinct, legible “3rd-sem” wordmark with a simple learning-path/page motif; it should be approved before being placed in the product.

## 6. Main user journey

1. Student signs in or tries a clearly limited demo.
2. Selects an exam/course or uploads syllabus PDF.
3. Sees the parsed syllabus and fixes extraction mistakes before confirmation.
4. Chooses language, exam date, study time, accessibility, and preferred starting layer.
5. The app prepares a draft course map from extracted headings; a human checks the map before it becomes the learner's path.
6. A learner opens only lessons that have a named human author, approved source and subject-expert review.
7. Approved human-authored cards and questions can feed spaced review and exam practice; until then, those areas remain empty/pending.
8. Progress reports verified coverage and learner activity only; it does not invent mastery or readiness scores.

## 7. Content production and quality (no AI-generated lessons)

- **Syllabus ingestion:** extract PDF text and headings into a reviewable outline. Keep source file and page references; the learner/teacher confirms and corrects the outline before any learning path is published.
- **Human authoring:** teacher or subject expert writes each Core and Deep lesson, translation, diagram caption, flashcard, question, solution, and voice script from the approved syllabus and licensed references. Store author, reviewer, source pages, version, language, and approval status.
- **Coverage control:** maintain one canonical topic record per official outcome. Link overlapping syllabus entries rather than duplicating identical questions. A checklist shows covered, reviewed, and missing items; missing content remains visibly unavailable.
- **Review gates:** verify formulae, units, numerical solutions, safety instructions, answer keys, exam weighting, and date-sensitive facts with a qualified human. Keep a change log and a learner error-report action.
- **Learning behaviour:** use transparent, deterministic rules for retrieval practice, spaced review, progress, and optional layer recommendations. Voice playback may use browser text-to-speech only on approved human-written scripts; video/podcast content must be teacher-recorded or explicitly licensed.
- **No generative AI:** no LLM lesson writer, chatbot, generated answers, AI-generated flashcards, AI voice cloning, or “AI tutor” branding. The PDF parser is a deterministic document-processing tool, not an author of subject content.

## 8. Recommended implementation architecture

- **Frontend:** responsive TypeScript web app (Next.js/React), reusable accessible design system, mobile-first layouts, installable PWA.
- **Backend/data:** Supabase Auth + Postgres + private Storage after a project is selected and approved; row-level security and per-user ownership for uploads, learning spaces, review state, and progress. Keep privileged keys server-side.
- **Deployment:** Vercel previews for review; production only after environment/security checks and explicit deployment approval.
- **Content operations:** teacher/editor workspace for source import, human correction, author/reviewer attribution, versioning, coverage checks, translation and publication approval. Do not expose unpublished drafts to learners.
- **Core records:** users/preferences, exams/boards, syllabus files, courses, units, topics/outcomes, human-authored lessons/layers, references, reviewed questions, attempts, review schedule, content feedback, and audit/version history.
- **Initial integrations:** text-based PDF extraction, private file storage after consent, authentication, accessible human-recorded or approved TTS audio, and export/delete workflows. No external scraping or unlicensed media.

## 9. Security, copying, and privacy reality

No web app can make client-delivered HTML, JavaScript, screenshots, or visible lesson text impossible to copy. Obfuscation or disabling right-click is not real protection and harms learners. Better safeguards:

- keep private keys, privileged data operations, and any content-review tools on the server;
- enforce Supabase RLS and private storage with short-lived signed access where appropriate;
- rate-limit upload/parser APIs, validate input, monitor abuse, and use secure headers;
- watermark/export-control premium assets where legally appropriate, use licensing/terms and takedown processes, and avoid exposing raw source collections;
- disclose what is uploaded and stored, allow deletion, minimize retention, and obtain consent for any voice recording; default to no voice recording retention;
- copyright-check every external source and only use licensed/allowed media.

This limits bulk theft and protects infrastructure; it does **not** prevent a person from copying something they can see or hear.

### Source selection, adaptation, and public disclosures

- Search India-first (official SBTE material, NPTEL, and other reputable sources). If a suitable, rights-cleared source is not available in India, international educational sources may be considered.
- A source is usable for adaptation only after the exact item's license or written permission is checked for the intended use, including translation, modification, redistribution, commercial use, and attribution. “Free to view/download” is not by itself permission to republish or adapt. If rights are unclear, link to the original source rather than copying it, or exclude it.
- Keep a source register for every content item: source title, author/institution, canonical URL, relevant page/time range, license/permission evidence, access date, required attribution, allowed changes, and the human author/reviewer who approved its use. Display source credits and license notices with the relevant lesson/media and in a public acknowledgements/source page; do not rely on the privacy policy as a substitute for content attribution.
- Use NPTEL, SBTE LMS, IIT/NIT faculty material and books as references for topic coverage, sequencing, pedagogy and examples to inspire better learner support. Independently authored lessons should be checked against SBTE outcomes and measured for clarity/accessibility; do not claim superiority without evidence. Do not copy or closely paraphrase restricted wording, examples, figures, slides, question banks or transcripts; citations do not replace permission.
- Any adapted lesson or translation must be written by a human and reviewed by a subject expert; identify it as adapted where appropriate, preserve required notices, and follow share-alike or other license conditions. No AI-generated subject content is permitted.
- Before launch, prepare and review separate legal documents: (1) Privacy Policy describing personal data, purposes, retention, sharing, security, user rights, and contact; (2) Terms of Use describing acceptable use, content/source licensing, attribution, limitations, and non-affiliation; and (3) a cookie notice/settings only if cookies or similar technologies are used, with consent controls where legally required. A cookie notice is not a replacement for the Privacy Policy or Terms. Obtain jurisdiction-appropriate legal review; these notes are product requirements, not final legal advice or ready-to-publish legal text.

## 10. Build sequence — approval gates

**Phase 0 — Planning and prototype (in progress):** plan approved; mobile PWA shell and PDF-outline preview implemented. Complete the page-by-page mockups and validate every imported syllabus entry. No production account/content is live.

**Phase 1 — Human content foundation:** select source books/teacher notes and reviewers; build editorial workflows, human author/reviewer attribution, source citations, versioning, and coverage tracking. Do not publish lessons until reviewed.

**Phase 2 — Reviewed learning MVP:** course/unit/topic map; Core/Deep lesson views for human-authored lessons; reviewed flashcards/practice; progress and spaced review; syllabus traceability and error reporting.

**Phase 3 — Exam and human media:** exam mode/blueprints checked against the official assessment scheme, approved voice scripts/recordings and transcripts, teacher-approved figures, exportable revision notes. Short video/podcast requires a vetted production and licensing path.

**Phase 4 — Generalization:** reusable import adapters and templates for JEE, NEET, other SBTE semesters and other boards; subject-expert QA and assessment-specific content schemas. Pilot each exam separately rather than assuming one format fits all.

**Phase 5 — Reliability and launch:** accessibility, security/RLS tests, backups, cost limits, observability, mobile/low-bandwidth checks, user testing, privacy policy/terms, and production rollout.

### MVP acceptance checklist

- A learner can upload, preview, correct, and confirm a syllabus without losing the original.
- Every published pilot lesson and question maps to an official course/unit/topic/outcome and source page.
- Core and Deep exist as distinct, appropriately scoped views for each supported topic, with a clear “not yet available” state instead of fabricated material.
- Lessons, practice, and reviews work on mobile, with keyboard/screen-reader support for core tasks.
- PDF uploads are private; users can delete them; no secret/provider key is shipped to the browser.
- Course coverage and assessment weights match the confirmed uploaded PDF; no fabricated exam pattern.
- Student feedback can flag wrong, duplicated, unclear, or missing material.

## 11. Confirmed decisions and remaining approval gates

Confirmed by the user:

- Keep product/repository name **3rd-sem**.
- First content pilot: uploaded SBTE Bihar Mechanical Semester III syllabus; retain multi-exam architecture.
- Start as a **mobile-first PWA**.
- Provide a language recommendation from device preference, with a visible selector and user override.
- Support **both** multiple independent syllabus learning spaces and multiple supporting files within a chosen space; allow overlap checks rather than silently duplicating topics.
- Use a balanced original design: Duolingo-like short practice/progress feedback plus Unacademy-like academic course organization. Do not reproduce either brand's proprietary visuals or screens.
- Keep the new prototype; the repository originally had no app source code beyond its README.
- Cover **all nine courses** in the uploaded Mechanical Semester III syllabus.
- Use **strictly human-authored/approved subject content**; no AI-written lessons, translations, questions, answers, flashcards, voice scripts, or chatbot.
- First content language: **English**; Hindi/Hinglish can be added only through human-reviewed translation.
- A faculty/subject expert will be involved in review; the review workflow must record approval before publication.
- Source research should be India-first, but reputable international educational sources may be used when an appropriate license or written permission allows the exact intended adaptation/use. Record and display attribution/licensing with content; human-authored/approved adaptations only.
- Privacy Policy, Terms of Use, and any cookie notice/settings must be prepared as separate, reviewed documents before launch; source credits belong with the content/source register, not only in the Privacy Policy.

Still to decide before real student launch: who supplies and reviews content for the nine courses, privacy/retention details and legal review, whether approved voice/video will be human-recorded or licensed, and which legally cleared sources best cover each course.

**Supabase status:** The user approved a new `3rd-sem` project in the `MONK` organization, Mumbai, Free plan, with no changes to existing projects. Creation was attempted and blocked by Supabase's active-Free-project limit. No project was created and no existing project was changed; ask before considering a paid plan or any other workaround.

**Repository/branch safety:** No old application code existed to replace. All work remains on the active Arena branch. Do not delete the new prototype or switch/create/rename branches.

## Source note

The pilot syllabus source is the user-uploaded SBTE Bihar Diploma in Mechanical Engineering Semester III curriculum PDF (75 pages, session 2024–25). A public-source discovery register is now in `src/lib/references.ts` and appears in the app's Sources & attributions screen. It includes candidate NPTEL course links for Manufacturing, Materials Science/NDT, Strength of Materials, and Thermodynamics; IIT Bombay Spoken Tutorial FreeCAD links for CAD; India Code's linked Constitution edition; IKS Division resources/licensing notice; and a Government of India rural-development directory for Community Development, alongside SBTE syllabus/LMS entry links. These are **link-only research candidates**, not lesson content or blanket reuse permissions. Individual asset licensing, fit to SBTE outcomes, currentness, and faculty review remain pending. Internship-specific external learning material is not yet identified; use the verified SBTE outline and faculty-provided requirements. This is not an exhaustive source audit. Citations, permissions, date-sensitive accuracy, and independent expert review remain mandatory.
