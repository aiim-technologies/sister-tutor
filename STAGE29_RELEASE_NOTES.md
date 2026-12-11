# Stage29 release notes — consolidated Year I question-bank expansion

## Scope

Stage29 is a single consolidated authoring build based on the uploaded Stage28 project archive. It expands all 205 previously under-covered Block I topics and Block II sections that were below 15 MCQs, using the source-mapped learning points, definitions and notes already bundled in the project.

## Added content

- Block I: 377 new MCQ drafts.
- Block II: 571 new MCQ drafts.
- Total additions: 948.
- Sections receiving new content: 205 of 205 previously under-covered topics/sections.
- Each new item is linked to a specific source section and carries a unique ID, four distinct options, answer index, explanation, provenance and an unverified review state.
- New items were not generated to fill a fixed numerical quota. Items were derived from distinct source-mapped learning points not already represented in the local question text.

## Post-build inventory

- Block I: 1,110 MCQs.
- Block II: 1,085 MCQs.
- Combined: 2,195 MCQs across 250 mapped topics/sections.
- 163 sections remain below 15 questions. This is not a release defect by itself; the product standard is meaningful coverage, not a forced minimum.
- Three pre-existing normalised duplicate-stem groups remain for reviewer inspection. Stage29 did not silently rewrite those existing items.

## Validation

- `npm test`: 88 passed, 0 failed.
- `npm run check`: passed.
- New item validation: 948 items; all have four distinct options, valid answer indices, explanations, source/provenance fields, risk flags and unverified status.
- 823 items are tagged for priority clinical/protocol/safeguarding review; 125 are tagged for academic review.
- A question-level review queue is included as `STAGE29_HUMAN_REVIEW_QUEUE.json`.
- Existing Block II formal assessment and release gates remain closed.
- No reviewer approval flags were changed.

## Review and release limitations

Stage29 is a content-development draft, not final academic or clinical approval. The reviewer must confirm that each stem has one unambiguously best answer and that distractors are fair; the authoring method draws distractors from other mapped points within the same course. A semantic/conceptual duplicate review remains necessary beyond the automated normalised-stem scan.

Clinical protocols, current Zimbabwean schedules, medication regimens, legal duties and emergency algorithms require verification against current authorised sources. The uploaded project contains curriculum-mapped notes, not a substitute for current clinical standards. EDLIZ commercial-use permission remains unresolved. No production deployment occurred.
