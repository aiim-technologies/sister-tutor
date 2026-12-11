# Stage28 release notes — consolidated full-curriculum audit

## Scope
Stage28 takes the Stage27 project as its baseline and performs a consolidated inventory of every Block I topic and Block II learning section. It adds audit/report tooling only; it does not create or alter question content.

## Verified inventory
- Block I: 733 MCQs across 59 topics in 7 courses.
- Block II: 514 MCQs across 191 sections in 19 courses.
- Combined: 1,247 MCQs across 250 mapped topics/sections.
- Block I topics below 15: 45; mechanical minimum deficit 197.
- Block II sections below 15: 160; mechanical minimum deficit 2,355.
- Combined topics/sections below 15: 205; mechanical minimum deficit 2,552.
- Three normalised duplicate-stem groups remain flagged for human inspection.

## Changes
- Added `authoring/build_stage28_full_curriculum_audit.mjs`.
- Added `STAGE28_FULL_CURRICULUM_AUDIT.json` with section-by-section counts, source metadata, gap register and duplicate-stem groups.
- Added `STAGE28_FULL_CURRICULUM_AUDIT.md` with a readable coverage report.

## Validation
- Baseline tests: 85 passed, 0 failed.
- Baseline syntax check: passed.
- Audit generated from the actual bundled Block I and Block II question records.
- No question records or reviewer flags changed.

## Release status
This is not a content-complete release. 2,552 is a mechanical minimum count deficit to 15 items per mapped topic/section, not a quality-approved target. Source-grounded item writing, concept-level duplicate checks, qualified academic/clinical review and commercial rights clearance remain outstanding. No production deployment was performed.
