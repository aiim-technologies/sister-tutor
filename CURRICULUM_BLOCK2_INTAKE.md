# Year I Block II — source mapping and release controls

## Source pack received

- **Primary curriculum source:** Ministry of Health and Child Care, Nursing Directorate, *Registered General Nurse Training Teaching Guide*, October 2023, training as from Group A2024. Year I Block II begins on PDF page 110; the summary and examination format are on pages 111–112; individual course sections run from pages 113–191.
- **Clinical reference supplied:** *EDLIZ 2025, 9th Essential Medicines List and Standard Treatment Guidelines for Zimbabwe*. It is a reference for authorised clinical validation only; no substantial EDLIZ text, tables, dosing schedules or charts have been copied into this commercial product.

## What has been imported

`functions/_lib/year1-block2.js` now contains a source-indexed syllabus map:

- 19 course records with the guide's course names, week ranges, source page ranges and high-level topic headings;
- block duration and hour metadata;
- separate administrative items for Study and Examinations;
- the Obstetrics relocation note as printed in the Block II summary;
- the examination blueprint as printed, including question counts, pass mark and duration;
- post-block clinical placement durations;
- explicit source discrepancies requiring tutor clarification.

The syllabus index is accompanied by 19 student-learning draft modules. All modules are available for development testing through the authenticated content delivery path when the local development visibility setting is enabled. They remain unverified and are not approved clinical or public-health guidance. No Block II MCQs, written prompts, answers or marking schemes have been generated.

## Source discrepancies deliberately preserved

The guide's Block II summary (PDF page 111) reports 463 total hours in the header and 461 in the printed total row. It also has differences between summary and individual course pages: STIs 19 vs 14 hours; ASRH 14 vs 12 hours; and a combined GBV/Child Abuse row of 15 hours while the separate course pages state 15 and 3 hours. Trauma & Toxicology has `**` in the summary Total hours column and 20 in HRS added, while its course page states 20 hours. Obstetrics is labelled as moved to Year II Block I but still has 20 hours in its summary row. The paper table's X-counts do not all sum to the stated seven questions per paper. These differences are recorded, not silently reconciled.

## Review and release rules

1. Every future question and written item must be created with `reviewed: false` and a traceable source page/topic.
2. Only the designated human academic/clinical reviewer may approve an item. The engineering process must not change clinical answers or approval flags.
3. Formal papers must contain only explicitly approved items and must satisfy the existing paper-availability gate.
4. Student-learning drafts may be accessed during development, but formal Block II assessment remains locked until the human reviewer completes academic/clinical review, protocol verification, assessment-item review and explicit release approval.
5. Do not infer missing clinical content from general knowledge. Where the guide is ambiguous, retain the ambiguity and request tutor clarification.
6. EDLIZ 2025 page 3 says reproduction requires written permission, with teaching permitted only where it is not for sale or other commercial use. Obtain written permission before reproducing its protected material in Sister Tutor, which is intended for commercial distribution.

## Technical locations

- Curriculum map: `functions/_lib/year1-block2.js`
- Registry and release status: `functions/_lib/curriculum.js`
- Authenticated delivery gate: `functions/api/content.js`
- Tests: `tests/curriculum-block2.test.js`


## Current development status (Stage 16)

All 19 course modules are now represented in the Block II student-draft package. The ten modules added in Stage 16 cover the remaining course sections on Teaching Guide pp.157–192. The app visibility control remains a local development preference, not an approval mechanism. See `ENGINEERING_PROGRESS.md` and `REVIEW.md` for the completed module list and review queue.
