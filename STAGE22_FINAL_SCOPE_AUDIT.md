# Sister Tutor — Stage 22 Final Scope and Release-Gate Audit

**Status: HOLD — not a complete curriculum question bank and not approved for production.**

## Purpose
This audit rechecks the Stage 21 source tree and automated safeguards before any claim that the Year I Block I/II expansion is finished. It does not silently convert unverified drafts into approved content.

## Verified content inventory

| Area | Curriculum units | Current MCQs | Units below 15 | Minimum additional MCQs to reach 15 in every unit |
|---|---:|---:|---:|---:|
| Year I Block I | 59 topics | 733 | 45 | 197 |
| Year I Block II | 191 sections across 19 courses | 246 | 178 | 2,619 |
| **Combined** | **250** | **979** | **223** | **2,816** |

The arithmetic above is a minimum-count planning measure only. It is not a recommendation to generate filler questions. Sections with sufficient distinct examinable content may need more than 15; sections without adequate source support must remain on hold until suitable licensed sources and expert review are available.

## Block II course distribution

| Course | Sections | MCQs | Sections below 15 |
|---|---:|---:|---:|
| Basic and Plastic Surgery | 9 | 3 | 9 |
| Nursing Foundation II | 4 | 60 | 0 |
| Health Assessment | 9 | 135 | 0 |
| Pharmacology and Antimicrobial Resistance | 14 | 3 | 14 |
| Infection Prevention and Control | 9 | 3 | 9 |
| Epidemiology | 9 | 3 | 9 |
| Nursing Sciences and Art | 12 | 3 | 12 |
| Operating Theatre Technique | 8 | 3 | 8 |
| Trauma and Emergency Care and Toxicology | 19 | 3 | 19 |
| Tropical and Infectious/Communicable Diseases | 9 | 3 | 9 |
| Family Planning | 11 | 3 | 11 |
| Community Health Nursing I | 10 | 3 | 10 |
| Child Health I/Paediatrics I | 12 | 3 | 12 |
| Sexually Transmitted Infections | 9 | 3 | 9 |
| HIV and AIDS | 12 | 3 | 12 |
| Adolescent and Youth Sexual and Reproductive Health | 9 | 3 | 9 |
| Gender Based Violence | 10 | 3 | 10 |
| Child Abuse | 8 | 3 | 8 |
| Palliative Care | 8 | 3 | 8 |

## Automated verification

- `npm test`: **79 passed, 0 failed**.
- `npm run check`: **passed** (JavaScript syntax checks).
- Existing test gates continue to ensure formal paper pools exclude unreviewed questions, draft content remains visibly unverified, and clinical protocol-sensitive details are not invented.

Passing automated tests establishes structural/software checks only. It does not establish clinical correctness, curriculum completeness, assessment validity, legal compliance or readiness for sale.

## Mandatory release holds

1. **Academic and clinical review:** All newly authored question items remain unverified. No review or approval flags were changed by this audit.
2. **Clinical protocol verification:** Drug doses, ART regimens, emergency algorithms, IPC procedures, reproductive-health eligibility and other changeable protocols require current authorised Zimbabwean sources and qualified review. The Teaching Guide is a curriculum outline, not a complete clinical procedure manual.
3. **Copyright and commercial rights:** EDLIZ 2025 expressly restricts reproduction for sale or other commercial use without written permission. User-supplied access does not grant commercial adaptation rights. WHO materials with non-commercial licences are not automatically suitable for paid adaptations. Obtain written permissions or use independently authored content based on appropriately commercially licensed sources, with local legal advice.
4. **Curriculum scope reconciliation:** Confirm official course status and block placement for topics whose placement has changed (including obstetrics) before claiming complete Year I Block II coverage.
5. **Security and deployment:** This audit is not a penetration test or production deployment approval. Protect production secrets, conduct environment-specific security review, and deploy only with explicit authorisation.
6. **Clinical competency:** The app cannot certify clinical placements, return demonstrations, minimum patient encounters, State Final Examination practical requirements or independent clinical competence.

## Decision

Stage 21 remains the latest content expansion package. Stage 22 is an audit/hold record, not a new question-bank expansion. The remaining minimum 2,816 MCQs needed to bring every currently mapped Block I/II unit to 15 have **not** been created. No formal examination papers have been approved for the unverified Block II content. No production deployment is authorised.

The correct next action is controlled, source-by-source authoring and human review—not a bulk-generated count target. Preserve the Stage 21 package unchanged as the rollback point.
