# 3rd-sem learning-paths dashboard refresh

## Product direction

Make the homepage a neutral starting dashboard for five audiences—not a Diploma-only catalog:

1. **School:** Class 8, 9, 10, 11, 12; CBSE, Bihar Board, ICSE and other State Boards.
2. **JEE:** JEE Main and Advanced; Physics, Chemistry, Mathematics.
3. **NEET:** NEET UG; Biology, Physics, Chemistry.
4. **Diploma / Polytechnic:** preserve the currently published Bihar SBTE Mechanical Semester III pilot and clearly label its nine course maps as live.
5. **Create a lesson from your video:** learners/teachers select a syllabus path, identify the subject/topic, add an original description and preview a recording.

The homepage must distinguish **Live**, **Planned**, and **Local demo** states. Do not imply school or exam content is available before its syllabus mapping and expert review are complete. The actual existing offering is the diploma pilot plus browser-local PDF outline reader.

## Screen composition and ratios

- **Desktop canvas:** content max-width about 1,160 px with consistent 28 px outer gutters. Use a 12-column grid internally; hero copy 7 columns / photo 5 columns (roughly 58:42), vertically centered.
- **Hero photograph:** user-approved real Pexels photo by school projects, showing two children reading in a Gurugram classroom. Load the optimized original from Pexels’ image CDN at **3:2**; credit and link the photo page in the caption and public review page. Do not add synthetic AI/computer imagery.
- **Hero copy:** one promise, one primary “choose your path” action, one secondary “video lesson” action, and one honest availability statement. Avoid competing feature banners.
- **Path chooser:** five equal cards on wide screens, 3 columns at medium width, 2 on tablet, 1 on narrow mobile. All cards show audience, examples/keywords, current status and one clear next action. Search filters the same five paths by class/board/exam/subject words.
- **Further down:** separate the local PDF outline tool from the video lesson route; explain the live diploma pilot in its own compact section; provide an accessible sources/review and feedback route.
- **Mobile:** stack hero copy before photo; full-width actions; large search; cards in one column; no horizontal scroll. Main action remains visible without requiring a tiny card tap target.

## Motion and interaction

Use modest, functional motion only:

- One short 420 ms upward fade on path cards (45 ms stagger) on initial render; it communicates grouping, not urgency.
- Card hover/focus lift capped at 3 px with a soft shadow; keyboard focus gets a visible high-contrast outline.
- Hero photo gets one short 700 ms settle/fade. No autoplay video, parallax, bouncing CTA, carousels or looping decorative motion.
- Path search filters immediately, with status text for zero matches and example query words.
- `prefers-reduced-motion: reduce` disables entrance/settle animation and transitions. Preserve all function without motion.

## Video lesson contribution flow

Current implementation is a **front-end local demo**, not a real cloud upload service. It previews a video in the current browser, collects the study path, subject, lesson title, language and learner-written description, and shows an editable text/video draft state. The file is not sent to a server, transcribed, retained after leaving the page, or made public. The page says this before a user selects a file.

Before a production release, implement: explicit upload consent, age-appropriate privacy/guardian safeguards, content rights and face/voice consent, file-size/type validation on client and server, secure private object storage, malware scanning, retention/deletion controls, captions/transcript workflow, syllabus mapping, report/block route, moderation, human subject review, version history, publication controls and public correction path. Do not promise automatic lesson generation or publication in the meantime.

## Public sources and review page

Include: what is live vs planned, what the PDF reader does, the video prototype's limits, a repeatable content-review checklist, visible meanings for Live map / Draft / Reviewed lesson / Planned, item-level source and media rights expectations, current edition and known coverage limits, a real feedback/correction contact route, and review/version/date metadata when available. Never invent named reviewers, star ratings, learner testimonials, board approval, or review completion.

## Current implementation notes

- `src/app/page.tsx`: homepage audiences, search-by-keyword, local-demo lesson entry and local video preview flow.
- `src/app/public-pages.css`: responsive cards, restrained motion, review guide and video-builder layout.
- `src/app/about/sources-and-review/page.tsx`: public scope and review checklist.
- Current real photo credit remains linked in the homepage caption.
- School/board and exam paths remain visibly planned; the video flow is local-only. Secure persistence and reviewer/moderation backend are not included.
