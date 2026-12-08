# Class 8 mathematics implementation

The existing chapter routes and Math Buddy notebook remain intact, including the dedicated Pattern Discovery Lab. The notebook now adds 56 bilingual numerical retrieval questions, one per existing lesson block, with private retry feedback, optional hints, worked explanations, local-device progress, and optional model replay. A solution viewed before checking does not mark the lesson as independently solved in that visit. YouTube search links are additional discovery aids; individual videos and captions have not been verified. The existing textbook PDF links remain.

Coverage: 11 chapters; lesson counts 5, 4, 5, 6, 5, 5, 5, 6, 4, 5, 6 (56 total). This is a supplementary lesson and practice layer, not an exercise-by-exercise replacement for the NCTB book. Exact exercise mapping, more concept-specific simulations, classroom testing, review of Bangla printing and source edition, and video playback/captions remain unverified. No learner data is sent to a server by the practice module.

Run `node --test tests/mathBuddyPractice.test.mjs` for data and script checks; run `npm run build` for the full application.

## Printed textbook exercise navigator (2026)

Source: [the exact linked Bangla NCTB book](https://drive.google.com/file/d/1Gd3eWnUsnTey63B4mjTyLfb5iYLD1J-p/view), 190 scanned PDF pages, SHA-256 `8e299d4afe4dd57fa7dca297bac1e36579eb9e28491ed5d02af72e8f5a3b9249`. Printed page 1 corresponds to full PDF page 6. Exercise headings and main-question start ranges were visually inspected. The manifest indexes all twenty numbered exercise sections and 301 main question numbers (subparts share their main question's tracker). Separate sample-question sections are now indexed in all eleven chapters (82 main question numbers, separate progress from exercises). Every index links to the source chapter, identifies the printed page, supports private per-question self-reported progress, related original lesson blocks, and targeted video searches. Source text and diagrams remain in the linked textbook, not copied. Exact original bilingual solutions currently cover exercise 1 (six main questions), 2.1 (twenty main questions, including all subparts), 2.2 (seven main questions), and 3 (twenty-two main questions, including all subparts); other questions are explicitly marked as not yet solved in BUJHI. Video search results are not individually verified. Browser PDF viewers may ignore the page fragment; the printed and PDF page references are always displayed.

| Exercise | Printed pages | Main questions |
|---|---|---:|
| 1 | 9–10 | 6 |
| 2.1 | 18–20 | 20 |
| 2.2 | 26–26 | 7 |
| 3 | 43–45 | 22 |
| 4.1 | 53–55 | 14 |
| 4.2 | 61–62 | 15 |
| 4.3 | 68–68 | 44 |
| 4.4 | 71–73 | 20 |
| 5.1 | 85–86 | 5 |
| 5.2 | 92–95 | 11 |
| 6.1 | 105–105 | 26 |
| 6.2 | 112–113 | 16 |
| 7 | 122–123 | 12 |
| 8.1 | 132–133 | 19 |
| 8.2 | 138–139 | 15 |
| 9 | 145–146 | 16 |
| 10.1 | 151–151 | 6 |
| 10.2 | 153–153 | 6 |
| 10.3 | 157–157 | 9 |
| 11 | 171–173 | 12 |

## Sample question index

The textbook's printed answer key is on pp. 175–184. The navigator links it as a checking resource, not a substitute for an original worked solution. Sample question solutions have not been authored.

| Chapter | Printed pages | Main questions |
|---|---|---:|
| 1 | 10–11 | 8 |
| 2 | 26–27 | 7 |
| 3 | 45–46 | 8 |
| 4 | 73–74 | 8 |
| 5 | 95–96 | 8 |
| 6 | 113–114 | 8 |
| 7 | 123–124 | 8 |
| 8 | 139–140 | 7 |
| 9 | 146–147 | 7 |
| 10 | 157–158 | 6 |
| 11 | 173–174 | 7 |

Exercise 3 solutions were checked against the printed answer key where an answer is supplied (questions 3–21), with separately derived answers for the remaining items.

## Concept discovery labs

The notebook now includes 52 distinct variable-driven visual models mapped to all 56 lesson blocks across 11 chapters. Each opens with a prediction prompt, then reveals a diagram, adjustable input, computed formula, explanation of the underlying reasoning, and common misconception. Playback is opt-in with pause and reduced-motion stepping. Models are supplementary original explanations, not a replacement for all textbook subtopics: for example the Fibonacci model does not teach the separate magic-square task, and the circle perimeter model does not yet provide a sector-rearrangement proof. The existing chapter-level labs, retrieval practice, textbook navigator and stored progress remain intact. A new Node test exercises every model at every integer control value and both views; browser visual testing and teaching validation remain separate.

## Visual chapter art and lesson discovery

Ten original SVG chapter illustrations, using the site's actual red/cream/paper palette and no human faces, replace generic chapter art in chapters 2–11. The Math Buddy notebook also displays a real-life illustrated opener and clickable model thumbnails for each mapped lesson. The thumbnail opens the actual simulation, not a static screenshot. The visual model is immediately visible, without requiring a written prediction. Illustrations are locally hosted and math labels are authored directly (not generated poster text). Chapter 1's custom page is retained. Remaining textbook solution and subtopic gaps are unchanged. Visual and mobile browser QA remain separate from CI tests.

## Discovery-first reading experience

All eleven notebook chapters now begin with a face-free original illustrated mystery and two-choice prediction, with one unfamiliar application and a teach-back prompt. Discover, Practice and Textbook views separate the formerly continuous page. Detailed notes, explanations, mistakes and the secondary lab are expandable, not removed. The existing 52 model types and textbook tracking are preserved. The native Pattern chapter remains unchanged except its embedded notebook. The reflection is optional and not graded. These 11 chapter-level transfer checks do not establish whole-chapter mastery; full textbook solutions and richer concept-specific art remain incomplete.

## Narrative openers

Each of the eleven mathematics chapters has an original short bilingual story, a prediction, a further curiosity question and a bridge to a related existing simulation. Predictions are not blocked or immediately explained; the student can investigate first. The custom Pattern page has a Bangla story before its existing opening puzzles, in addition to its bilingual notebook. The illustrations are the existing locally hosted face-free story artwork. This change covers mathematics, not other subjects.

## Pattern chapter integration

Chapter 1 uses its existing ten native discovery lessons, original opener and Pattern Mission as the single teaching sequence. The embedded notebook runs in review-only mode, showing practice, transfer and textbook tracking but not the duplicate story or simulations. The practice selector remains accessible; textbook lesson links jump to the matching native Pattern sections. An eleven-chapter scrollable numbered navigation rail uses the same source chapter list as the other mathematics routes. Other chapter discovery layouts remain intact.

## Unified mathematics chapter layout

All eleven mathematics chapter routes use the Pattern design family, sharing the same top numbered chapter rail, full-width hero, learning-flow strip and cream/red palette. Chapters 2–11 use a dedicated discovery page instead of StudyBookReader. The chapter notebook displays one illustrated story, a visual lesson gallery, numbered independent concept sections with sliders/playback, reasoning and a mini-challenge for each lesson; transfer and textbook/practice follow the discovery stream. Original practice tracking remains in the review area; inline mini-challenges provide feedback without independently marking textbook mastery. Chapter 1 retains its custom native lessons and mission. Some topics reuse the same model engine; subject-specific depth and browser visual QA remain separate work.

## Chapter 1 shares the same page shell

All eleven routes now render the same MathDiscoveryChapter shell, including the same hero sizing, chapter rail, learning path and footer. Chapter 1 supplies its native ten interactive lessons as the content slot rather than using a second page template. It uses a matching illustrated story, two-column visual discovery gallery, horizontal lesson rail, numbered experiment sections and collapsible reasoning. The original four warm-up puzzles remain in an expandable section, along with Pattern Mission and review-only textbook practice. The native Pattern lesson body remains primarily Bangla; the shared shell and notebook use the language setting. No native lessons were removed.

## Theme synchronization

Math Buddy now reads the parent document's data-theme before paint and observes changes without reloading the iframe or resetting progress. Its styles use the site's actual light and dark surface, ink, border and accent tokens. Form fields, gallery, lesson cards, review panels and inline SVG simulation palettes switch together. Standalone access falls back to the saved theme or system preference. Static chapter illustrations retain their original artwork colors inside the themed cards. Automated tests cover bidirectional theme changes, standalone fallback and fixed light-background regressions; device browser appearance requires separate verification.

## Dark wine visual refinement

Mathematics dark mode uses a softer wine-charcoal palette, layered cards, gold lesson accents and more readable chart colors. Light mode is unchanged. Native Pattern content and embedded mathematics share the same dark surface tokens. Contrast tests check selected text and model-label color pairs against WCAG AA (4.5:1); this is not a complete accessibility or browser audit.
