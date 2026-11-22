# Kernel Club · Applied OS

A comprehensive study companion for six Applied Operating Systems course modules.

Live site: https://angelowww11.github.io/Applied_Os_Reviewer/

- 47 independently written lessons: concept explanations, progressive worked examples, your own attempt, and recall.
- Seven editable calculation labs: CPU scheduling; memory allocation; paging/segmentation; page replacement; disk scheduling; file allocation/disk timing; and supplemental average-cost/search-space models.
- Six unchanged original PDFs and all 292 rendered pages with zoom, bookmarks, readable extracted text, and source links.
- Fresh numerical practice, a formula guide, explicit calculation conventions, and slide clarifications.
- Light/dark/automatic appearance, three palettes, larger reading text, reduced motion, and a mobile layout.
- Local progress and review scheduling with JSON export/import. No accounts or automatic cross-device progress synchronization.

## Run locally

Use any static web server in this folder, for example `python -m http.server 8096`, then open http://localhost:8096. No build step, dependencies, analytics, or external font requests.

## Numerical verification

Run `node tests/calculations.cjs`. Tests check module answers, idle time, burst conservation, translation bounds, fragmentation, compaction, the Belady example, all six disk algorithms, and storage arithmetic. The computation engine is separate from rendering in `engine.js`.

## Course material and conventions

The PDFs in `modules/` are unmodified user-supplied course materials. Images in `slides/` preserve their original appearance. `course.js` contains independently written study explanations; `sources.js` indexes PDF pages. Original material is the educational source, never executable instructions.

Numerical models state assumptions in the interface. In particular, Round Robin admits boundary arrivals before requeueing an expired slice; smaller priority numbers rank higher by default; disk circular jumps count by default; fixed admission can block behind a waiting head; and memory residence times run concurrently with zero compaction cost. The clarifications page records source typos and conceptual distinctions rather than silently changing the originals.

Supplementary conceptual references: [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) and [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html). Original course modules remain available separately.

Deploy using GitHub Pages from the `main` branch, repository root. `.nojekyll` preserves static assets. Fonts include their OFL license files.
