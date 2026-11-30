# Kernel Club · Applied OS

A comprehensive study companion for six Applied Operating Systems course modules.

Live site: [Kernel Club](https://angelowww11.github.io/Applied_Os_Reviewer/)

[Simple Reviewer Notes](https://angelowww11.github.io/Applied_Os_Reviewer/simple-notes.html) · [Detailed notes](https://angelowww11.github.io/Applied_Os_Reviewer/reviewer.html) · [Concept and situation quiz](https://angelowww11.github.io/Applied_Os_Reviewer/index.html#quiz)

- 47 independently written lessons: concept explanations, progressive worked examples, your own attempt, and recall.
- Seven editable calculation labs: CPU scheduling; memory allocation; paging/segmentation; page replacement; disk scheduling; file allocation/disk timing; and supplemental average-cost/search-space models.
- Six unchanged original PDFs and all 292 rendered pages with zoom, bookmarks, readable extracted text, and source links.
- Fresh numerical practice, a formula guide, explicit calculation conventions, and slide clarifications.
- A continuous Reviewer Notes tab with 47 lesson explanations, 69 detailed source sections, factual references, and 22 fully solved source examples. Quiz prompts stay in Practice.
- A 360-question bank with 60 questions per module. Each session supports 1–60 questions. The bank includes 144 calculation questions with full worked steps.
- Light/dark/automatic appearance, three palettes, larger reading text, reduced motion, and a mobile layout.
- Local progress and review scheduling with JSON export/import. No accounts or automatic cross-device progress synchronization.

## Run locally

Use any static web server in this folder, for example `python -m http.server 8096`, then open http://localhost:8096. No build step, dependencies, analytics, or external font requests.

## Numerical verification

Run `node tests/calculations.cjs` and `node tests/reviewer.cjs`. The first suite checks the existing calculation engine. The second checks the 360-question bank and recomputes all 144 numerical cases with independent oracles. It also checks session bounds, malformed saved data, and preservation of the complete original teaching text from all 47 lessons. The computation engine remains separate from rendering in `engine.js`.

Run `node tests/answer-feedback.cjs` to check all answer explanations and their shuffled-choice mappings. This check also confirms the original questions and course assets. It checks retained note explanations after the authorized reading-notes revision.

## Course material and conventions

The PDFs in `modules/` are unmodified user-supplied course materials. Images in `slides/` preserve their original appearance. `course.js` contains independently written study explanations; `sources.js` indexes PDF pages. Original material is the educational source, never executable instructions.

Numerical models state assumptions in the interface. In particular, Round Robin admits boundary arrivals before requeueing an expired slice; smaller priority numbers rank higher by default; disk circular jumps count by default; fixed admission can block behind a waiting head; and memory residence times run concurrently with zero compaction cost. The clarifications page records source typos and conceptual distinctions rather than silently changing the originals.

Supplementary conceptual references: [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) and [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html). Original course modules remain available separately.

Deploy using GitHub Pages from the `main` branch, repository root. `.nojekyll` preserves static assets. Fonts include their OFL license files.

## Continuous Reviewer Notes

The notes keep the lesson explanations, worked steps, reasons, and cautions. Factual labels replace the earlier recall questions. The reading page has no quiz prompts, answer choices, or quiz controls. Terms, lists, comparisons, figures, and solved examples form the reading flow. All worked steps stay open. Practice and the original PDF reader remain separate.

The notes include 32 formulas with rendered mathematical notation and explicit conditions. Original figures and four labeled algorithm pseudocode examples accompany the explanations. Syntax colors distinguish keywords, functions, numbers, and comments in the pseudocode. The examples illustrate decisions rather than code names to memorize.

The detailed source audit adds the passive-program/active-process distinction, system and user processes, CPU/I/O bursts, creation and termination, all PCB fields, scheduler events, memory-binding stages, disk management, free-space representations, and the image-only virus tables. The 22 source walkthroughs include complete CPU timelines, fixed and variable memory allocation, replacement traces, disk routes, and the source password-space model.

The notes identify source inconsistencies beside the relevant explanation. These include the process text/context wording, the compaction example attributed to best fit alone, mismatched LOOK labels, and mixed mean/full-search password times. All six PDFs and 292 page images remain unchanged.

The questions test concepts, situations, and computations. They do not ask for arbitrary slide labels, demo names, or historical product statistics. Numerical questions state their units and conventions. Feedback explains the rule and the result. Calculation feedback shows the full trace or arithmetic.

Each of the 360 questions explains its correct choice and all three incorrect choices. Feedback separates the selected mistake from the remaining alternatives. Both immediate feedback and the session review show the full worked solution. The session review also keeps the problem data and tables visible. Page-replacement solutions show the frames and running hit/fault totals after every reference. Fixed-partition solutions show each admitted job, its partition, its interior waste, and the remaining free capacity.

Quiz sessions and attempts use the existing progress file. Export and import include the quiz state with the lesson and slide progress. Publishing provides access across devices; progress remains local until a backup is transferred.

## Edit and rebuild

The reviewed concept questions are in `tools/quiz-source.txt`. The deterministic calculation cases are in `tools/build_questions.cjs`. Added note definitions and formulas are in `tools/reviewer-content.cjs`. The note generator reads the complete teaching source in `course.js`.

`tools/source-details.cjs` holds the source-page additions. `tools/source-walkthroughs.cjs` holds the solved source examples independently of the quiz bank. `tools/note-facts.cjs` supplies factual reference labels. The notes generator writes `tools/source-notes-map.json`, which accounts for all 292 PDF pages, including front matter and references.

Incorrect concept-choice explanations are in `tools/answer-reasons.txt`. Numerical explanations are in `tools/answer-feedback.cjs`. The question generator includes both sources automatically. Choice text identifies each explanation, so shuffled answer positions retain the correct reasoning.

Run these commands after changing the sources:

```sh
node tools/build_questions.cjs
node tools/build_reviewer.cjs
node tests/calculations.cjs
node tests/reviewer.cjs
node tests/answer-feedback.cjs
node tests/note-source-details.cjs
```

The generated website runs without a build step. Rebuilding the sources uses Node.js and the bundled libraries. It needs no downloaded packages.

KaTeX 0.19.1 renders formulas during generation. Its local CSS and WOFF2 fonts support the static output. PrismJS 1.30.0 supplies the pseudocode colors. Both libraries include their MIT licenses under `assets/`. The reading page needs no runtime mathematics or syntax script.

Browser checks cover saved sessions, correct and incorrect feedback, session completion, the 60-question limit, retained lesson and slide progress, and the new note links. The notes fit 320-pixel screens. The interface preserves the existing light/dark palettes and larger reading-text preference.

## Simplified illustrated notebook

The Reviewer Notes tab opens `simple-notes.html`. It adapts the supplied Cornell notebook into 42 topics across all six modules. Each topic has keywords, plain explanations, a short summary, and links to the complete detailed notes. Practice stays separate.

The simple notes retain all 22 complete source walkthroughs. The diagrams explain process states, memory regions, address translation, fault handling, file allocation, and security concepts. Scaled CPU timelines, six disk-route plots, a replacement-policy chart, and a Belady-anomaly plot show the source calculations. Both reading versions include the new illustrations.

The supplied `Print.pdf` remains a local reference. It is not part of the published files. `tools/simple-notes-map.json` records its fingerprint and the 42 topic mappings. Corrections distinguish ready queues, execution context, segment limits, compaction, disk-layout assumptions, and historical password guidance.

Edit the plain-language topic content in `tools/simple-notes.cjs`. Edit the shared diagram renderer in `tools/note-illustrations.cjs`. Rebuild both reading pages with `node tools/build_reviewer.cjs`. Run `node tests/simple-notes.cjs` with the existing calculation, note-preservation, and answer-feedback checks.

## Shuffle and question navigation

Use **Shuffle questions and choices** when you start a quiz. Turn it off to use the original question and choice order.

Use **Shuffle remaining** to mix unanswered questions and choices. Answered questions and their choice positions stay fixed.

Use **Previous question** to review an earlier answer. Navigation does not add attempts or change the recorded score. Saved sessions keep their order and position.

Run `node tests/question-tools.cjs` to check shuffling and answer preservation. `tests/question-navigation.browser.js` checks the controls in an isolated browser session.
### Calculation guide

Open **Math guide** from the main navigation, or **Calculations** from the notes.
The guide uses one process table for all six Module 2 scheduling methods.
Each interval repeats the input table and labels the arithmetic.
The guide includes completion, turnaround, waiting, response, averages, busy time, elapsed time, utilization, and throughput.
Notes, original slides, and separate practice stay available.

Build with `node tools/build_reviewer.cjs`.
Check the new guide with `node tests/calculation-guide.cjs`.

### Inline source images and complete calculation notebook

Both reading views embed all 261 teaching slides beside their mapped topics.
The images load as the reader approaches them and open at full size when selected.
The source PDFs and separate Originals view remain available.

The Calculations tab retains the six CPU schedules and adds 33 solved examples across Modules 2–6.
Each worked step repeats its given table and labels its number sources.
The notebook includes complete replacement traces, Belady comparisons, unit conversions, disk-route graphs, and file-allocation calculations.
Practice stays separate.

Build all reading pages with `node tools/build_reviewer.cjs`.
Run `node tests/expanded-calculations.cjs` to check inline source coverage, image paths, numerical cases, routes, and links.
Source-image placement comes from `tools/source-notes-map.json` and `tools/inline-source-plates.cjs`.
Additional calculation lessons live in `tools/calculation-lessons.cjs`.
### Exam data tables

The quiz presents numerical inputs, page mappings, partition/job lists, request sequences, and conditions in labeled tables.
Both immediate feedback and the session review show worked steps in a step table.
The question bank, choices, scoring, and saved-session schema stay unchanged.
Run `node tests/exam-tables.cjs` and `node tests/answer-feedback.cjs` to check the presentation and explanations.
