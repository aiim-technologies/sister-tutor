# Sister Tutor — Stage 19 Question-Bank Progress Report

## Scope completed in this stage

Stage 19 expands **Year I Block II — Nursing Foundation II** only. The Ministry of Health and Child Care Registered General Nurse Teaching Guide (Revised 2023), pp. 120–121, defines four assessed sections. Stage 19 now contains **15 original MCQ drafts in each section (60 total)**:

1. Key terms in Nursing Foundation — 15
2. The nursing process — 15
3. Nursing care plan — 15
4. Selected nursing theories — 15

The questions use four options, a single keyed response, an explanation of the key, an explanation of why the distractors are not correct, source/page attribution, a cognitive-level tag and provenance metadata. Correct-answer positions are evenly distributed (15 each across A–D / indices 0–3).

## Bank counts

| Scope | Before Stage 19 | After Stage 19 |
|---|---:|---:|
| Year I Block I MCQs | 733 | 733 |
| Year I Block II MCQs | 57 | 114 |
| Total MCQs | 790 | 847 |
| Nursing Foundation II | 3 | 60 |

The three former generic Nursing Foundation II starter questions were replaced by the 60 more specific items. Their IDs are retained in `nf2-stage19-audit.json` as a change record. The other 54 Block II starter items and the complete Block I bank were not edited.

## Integrity controls

- All 60 new items have `reviewed: false`, `draft: true`, and `reviewStatus: unverified; academic and clinical review pending`.
- Academic, clinical, assessment and release approval flags remain false.
- No written examination questions or formal papers were created.
- Existing reviewer flags were not changed.
- Automated structural tests confirm four options per item, valid answer indexes, unique item IDs, complete explanations/source fields and no structural errors in this batch.
- All 76 automated project tests pass; the package's syntax/check command passes.
- The exact-normalised-stem scan found no duplicate stems within the new Nursing Foundation II set. Three duplicate stem pairs remain in the pre-existing bank across other courses; they were not changed in this stage. See `STAGE19_NURSING_FOUNDATION_AUDIT.json` and `nf2-stage19-audit.json`.

## Important limitations

This is an **engineering and authoring draft**, not an academic proofread, clinical validation, psychometric validation or human reviewer approval. Automated tests cannot determine whether every distractor is pedagogically optimal or whether every answer meets the school’s preferred terminology. A qualified nursing educator and clinical reviewer must review all items before formal assessment use.

The batch is based on the curriculum scope and named theorists in the supplied RGN Teaching Guide, pp. 120–121. The guide's brief course outline does not provide full original theory texts; theory associations are introductory study summaries and should be checked against the school's prescribed texts and tutor notes.

## Commercial-rights hold

This batch does not use EDLIZ-derived drug regimens or copy commercial question-bank items. The supplied Teaching Guide is used as the curriculum blueprint. Its copyright/licensing position and any adaptation implications still require legal review before commercial sale. The previously identified EDLIZ 2025 restriction remains a commercial release blocker for material that reproduces or adapts its protected expression without permission. This stage does **not** confer commercial clearance.

## Release status

**Not for production deployment or formal examination use.** Student draft visibility may be used only in the controlled development/review environment already configured. No deployment has been performed. Rollback remains the preserved Stage 17 package; Stage 19 is a separate working release archive.

## Next content work

Continue with the remaining 18 Block II courses and the 59 Block I topics, applying the same minimum 15 distinct items per section/topic rule, with larger counts for broader topics. Maintain source and licence ledgers, de-duplicate across the full bank, and keep every new item unverified until the designated human reviewer records approval.
