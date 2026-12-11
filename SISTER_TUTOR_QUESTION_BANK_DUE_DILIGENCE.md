# Sister Tutor — Question-bank development and commercial due diligence

**Status: development controls defined; no new questions in this document are clinically or academically approved.**

## 1. Source hierarchy

1. Zimbabwe RGN Teaching Guide (October 2023): defines Year I Block I and Block II curriculum scope, objectives, content and intended level.
2. Zimbabwe EDLIZ 2025: primary Zimbabwe-specific reference for medicines and treatment guidance where applicable. Do not extrapolate a dose, regimen, referral threshold or protocol beyond the relevant text.
3. Current Zimbabwe Ministry of Health / national programme guidance: preferred for topics not fully specified in the teaching guide or EDLIZ.
4. International guidance (e.g. WHO, UNICEF, CDC, professional bodies): supplementary for general science, nursing principles and gaps where no Zimbabwean standard takes precedence. Any conflict must be flagged for reviewer decision, not silently resolved.
5. International exam plans/item-writing guidance: used for assessment design only, not as a source of copied question text or as a replacement for the Zimbabwean curriculum.

## 2. Commercial-rights gate — important

The supplied EDLIZ 2025 PDF states that reproduction requires written permission, with exceptions for private study, research, criticism/review or teaching, but not sale or other commercial use. Therefore, the fact that EDLIZ is supplied by the user or is an official national guideline does not itself establish permission to reproduce or commercially adapt its protected text/tables in a paid question bank.

WHO's 2025 Medical Eligibility Criteria (6th edition) is published under CC BY-NC-SA 3.0 IGO; the non-commercial restriction means it must not be treated as automatically cleared for incorporation into a commercial product.

Controls:
- Write original question stems, scenarios, options and rationales; never copy proprietary question-bank items or reproduce guideline paragraphs/tables.
- Maintain a source ledger for every item, including exact document/version/page or chapter, access date, and whether the source is used for factual verification or text adaptation.
- For any question materially derived from EDLIZ or another restricted source, obtain written permission/licensing advice before commercial sale, or replace it with an independently authored item verified against a source whose terms permit the intended commercial use.
- Do not imply that MoHCC, WHO, NCSBN or any source publisher endorses Sister Tutor.
- Obtain local legal advice on copyright/database rights and product disclaimers before launch. This document is an operational risk flag, not legal advice.

## 3. Item blueprint

Every topic/section receives a blueprint from its actual RGN Teaching Guide objectives and examinable content. The minimum is 15 distinct questions, not a target ceiling. Additional items are justified by distinct objectives, subdomains, skills and decision points. A topic is not inflated by changing wording around the same fact.

Where suitable, item mix includes:
- foundational knowledge and terminology;
- understanding and interpretation;
- application to nursing situations;
- assessment, prioritisation and safe escalation;
- communication, documentation, patient education and prevention;
- evaluation of response and continuity of care.

The balance is topic-dependent. No scenario should test a skill or level of independent practice outside the Year I learner's expected scope.

## 4. Required item fields

Each item must have:
- stable globally unique ID;
- block, course, topic/section and objective mapping;
- original single-best-answer stem and four defensible options (unless a separately approved format is used);
- one unambiguous keyed answer;
- rationale explaining why the key is correct and why each distractor is less appropriate;
- cognitive level / item type;
- source citation at page/chapter/section level and source jurisdiction;
- clinical-risk tag where relevant;
- authoring provenance and revision history;
- `reviewed: false` until the authorised human reviewer records approval.

## 5. Proofing and validation gates

**Gate A — curriculum coverage:** every examinable objective is mapped; minimum 15 distinct items per topic/section; broad topics receive more based on scope.

**Gate B — uniqueness:** exact stem duplicates, normalised duplicates, near-duplicates and repeated concept/answer pairs are checked across both blocks, not only within a topic. Similar items are retained only where they test a meaningfully different decision or context.

**Gate C — answer integrity:** independently verify the key, rationale, units, terminology, age group, route, contraindications and any numerical values against the cited source. Clinical protocol/dose items require exact current Zimbabwean source support and reviewer attention.

**Gate D — item construction:** one focused problem; sufficient scenario data; no irrelevant cues; plausible parallel distractors; no grammatical/key-length clues; avoid absolutes, trick wording, double negatives and “all/none of the above”; avoid ambiguity and culturally inappropriate assumptions.

**Gate E — explanation quality:** explain the clinical/scientific principle, why the correct option fits, why each distractor does not, and when escalation/local protocol applies. Avoid turning rationales into unsupported treatment instructions.

**Gate F — technical QA:** valid schema, stable IDs, valid answer indexes, exactly one key for single-best-answer items, no missing sources, no unapproved items marked reviewed, rendering tests, and cross-block duplicate checks.

**Gate G — human review:** reviewer sees source references, rationale, risk flags and version history; reviewer approval is an explicit separate action. Developer cannot self-approve. Rejected/changed items retain audit history.

## 6. Release and integrity controls

- New items remain unverified and visibly labelled as drafts until human approval.
- No “clinically approved”, “exam validated”, “MoHCC approved” or equivalent claims without documented authority.
- Keep reviewer identity, decision, date, comments and version in an audit trail; do not overwrite reviewer decisions.
- Freeze a reviewed version and checksum; any later content change reopens review for that item.
- Publish a content scope note: supplementary revision resource, not a substitute for formal teaching, clinical placement, supervision or current facility protocols.
- Do not use real patient-identifiable data in scenarios.
- Conduct pilot testing with learners and item analysis before claiming exam-performance validity. Automated checks and editorial proofing do not establish psychometric validity.

## 7. Current baseline confirmed from supplied files

- Stage 17 ZIP: 733 Block I MCQs and 57 Block II MCQs; the archive does not contain the 3,005 additional texts reported in the JSON count report.
- The expanded Block II source-data file contains 19 courses and 191 learning sections; the 57 actual questions are starter items and do not meet the requested breadth standard.
- Existing Block I and Block II approval flags must be preserved. New items must remain unreviewed.

## 8. Handover evidence required

The next candidate build should include: topic-level question counts; objective coverage matrix; duplicate/near-duplicate report; item/source ledger; clinical-risk and unresolved-conflict register; automated test results; human-review status export; and a build checksum. A build must not be described as proofread or commercially cleared if any of these release-critical checks remain unresolved.
