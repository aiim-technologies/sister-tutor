# Sister Tutor — Year I Block I content review status

## Current inventory

The current bundled Year I Block I content contains:

- 7 courses
- 59 topics
- 733 multiple-choice questions
- 75 written questions (short notes and essays)
- 4 configured timed papers (including the practice paper)

At the time of this engineering build, all 733 MCQs and all 75 written items have
`reviewed: false`. They are therefore pending human review and are not eligible
for formal timed papers.

## Approval rule

A question is eligible for a formal timed paper only when its own record contains
`reviewed: true`. Missing, false, or any other value is treated as unapproved.
The same rule applies to written questions. Do not set this flag merely because
an item is structurally complete or passes software tests.

The designated human academic/clinical reviewer remains responsible for checking
accuracy, curriculum alignment, local practice, marking outlines, references and
suitability. Engineering tests do not constitute clinical or academic approval.
No clinical answers or review flags were changed in this stage.

## What this stage enforces

- Timed-paper question pools include only explicitly approved MCQs.
- Timed-paper written pools include only explicitly approved short notes and essays.
- A paper cannot start unless its required number of approved items is available.
- Previously saved papers containing pending or unflagged content are invalidated.
- The app reports the approved pool count and explains when a paper is waiting for review.

## Reviewer workflow

After completing review of an item, the authorised content maintainer may set
that individual item's `reviewed` field to `true` in the source content bundle.
Keep the original source, review evidence and reviewer sign-off record. Do not
bulk-approve a course or block without item-level review. Re-run `npm test` and
`npm run check` after editing content. The formal paper availability display will
update from the approved item counts.

## Scope note

This status applies only to Year I Block I. Year I Block II has not yet been added
or reviewed in this bundle. Future years and blocks must follow the same staged
review and approval process.

## Year I Block II — Basic and Plastic Surgery draft

A first-course learning module is now present in `functions/_lib/basic-plastic-surgery.js`. It is original explanatory revision prose aligned to the MoHCC RGN Teaching Guide (October 2023), pp. 113–119. Burn assessment and treatment protocol notes are separately attributed to EDLIZ 2025, Chapter 27, pp. 479–488. Protocol values and sequence are retained as stated; do not edit them casually. The complete official EDLIZ and current authorised local guidance must be checked by the clinical reviewer.

The module is `draft-review-required`; all review and release flags are false. It contains no MCQs, short notes, essays or marking schemes. Shock and haemorrhage notes intentionally do not invent drug/fluid algorithms. This course must not be made student-visible until academic and clinical review, protocol verification, assessment review, automated tests and explicit release approval are complete.

## Health Assessment (Year I Block II)
- Source: MoHCC RGN Teaching Guide, October 2023, pp.121–125.
- Draft status: student-learning draft; academic and clinical review pending; not approved for formal assessment or clinical reliance.
- Check source fidelity, patient-rights/consent wording against current Zimbabwean requirements, equipment safety, interview guidance, exact examination sequences, documentation standards and practical competence expectations.
- Critical sequence preserved from p.124: other systems = inspection, palpation, percussion, auscultation; abdomen = inspection, auscultation, percussion, palpation.
- The guide lists minimum competence involving four patients and states clinical assessment is required for the State Final Examination (p.125). The app does not certify competence.

## Pharmacology and Antimicrobial Resistance (Year I Block II)
- Source: MoHCC RGN Teaching Guide, October 2023, pp.126–134. The module follows the course's listed objectives, topic sequence, drug-class headings and assessment scope.
- Draft status: student-learning draft; academic/clinical review, protocol verification and release approval remain false.
- The source bibliography on p.134 cites EDLIZ 2020 (8th edition) and EDLIZ 2005 ART guidelines. Those historical citations are recorded as a source-version warning, not treated as current prescribing authority. EDLIZ 2025 was not consulted for this module's clinical regimen details; no dose tables, ART regimens or treatment algorithms have been added.
- Review terminology carefully, particularly the guide's phrase “partial antagonist” and its repeated NRTI abbreviation for nucleotide reverse transcriptase inhibitors. Do not silently amend the source wording; agree any correction with the academic reviewer and record the decision.
- Verify all medicine classes, local ART recommendations, drug interactions, AMR phenotypes, laboratory testing, controlled-drug requirements and medication-safety wording against current authorised Zimbabwean sources before approval.
- No MCQs, short notes, essays, answers, dose tables or prescribing protocols are included. Never use this module to direct patient care.

## Infection Prevention and Control — student-learning draft
- Source: MoHCC RGN Teaching Guide (October 2023), pp.135–138; 14 teaching hours.
- Draft covers the listed IPC course scope and retains the guide's measures to minimise infection.
- Reviewer attention: confirm all operational detail against the current Zimbabwean IPC policy, IPC guidelines and training module. The teaching guide outline does not provide complete standard-precaution components, PPE selection/donning/doffing procedures, device decontamination specifications, waste codes, specimen collection steps, isolation categories/durations, outbreak definitions/thresholds or occupational-exposure regimens. These have deliberately not been invented in the student draft.
- Academic review, clinical review, protocol verification and release approval are all pending. No examination items have been created.

## Epidemiology — Year I Block II student-learning draft
- Source: MoHCC RGN Teaching Guide (October 2023), pp.139–141; 12 teaching hours.
- The module follows the guide's listed objectives and sequence, including epidemiological terminology, history, functions, causation models, measures, data collection and interpretation, use of findings, epidemic management and HIV/AIDS.
- The guide bibliography names Dreyer et al. (2003), *Fundamental Aspects in Community Health Nursing*, and Stanhope and Lancaster (2004), *Community and Public Health Nursing*, 6th edition. Only public bibliographic/catalogue information was available during this engineering stage; the complete books were not supplied. The academic reviewer should compare this draft with the school-held editions and confirm any Zimbabwe-specific historical content.
- EDLIZ 2025 is referenced for notifiable diseases and notification pathways (pp.252–253), TB notification/contact screening (p.220), geographic malaria patterns (p.255), and HIV clinical context (pp.155–156). The 2025 EDLIZ text is not treated as a current national HIV statistical report or as a source for epidemiological definitions.
- A WHO Global Health Observatory HIV indicator is included as a dated 2025 estimate. Check the latest WHO, UNAIDS and Zimbabwe National AIDS Council data before each academic update; retain the indicator, year, population, denominator and uncertainty interval.
- Worked numerical examples are hypothetical and must not be confused with Zimbabwean disease statistics.
- Reviewer attention: add a source-verified Zimbabwe epidemiology/public-health history; verify the local formulation of epidemiological dyad; check all definitions and formula conventions against the prescribed editions; confirm current notification requirements, forms and reporting channels; update HIV and other disease statistics; verify the outbreak-management teaching sequence against current Zimbabwean public-health guidance.
- No outbreak thresholds, case definitions, forms, response algorithms, treatment protocols or exam items have been invented. Academic review, clinical/public-health review, protocol verification and release approval remain pending.

## Nursing Sciences and Art — Year I Block II student-learning draft
- Source: MoHCC RGN Teaching Guide (October 2023), pp.142–148; 70 hours. The course section calls it “Nursing Sciences and Art”; the Block II summary uses “Nursing Science and Art II F”.
- Prescribed references in the guide: Potter and Perry (2006), *Fundamentals of Nursing*; Vlok (2006), *Manual of Nursing Practice*, Volumes I and II. Complete texts were not supplied for this engineering stage. The academic reviewer should compare the module against the school-held editions.
- EDLIZ 2025 used for transfusion principles and blood-product context (pp.531–536) and IV-fluid general principles (p.537). EDLIZ is not treated as a complete procedural skills manual.
- Review the course's detailed practical skills against current Zimbabwean protocols and approved institutional skills manuals: asepsis, lotions, dressings, bandaging, sutures/clips, drains, sinus irrigation/packing, medication administration, IV fluids, blood transfusion, catheterisation, theatre preparation, implants, IUCD and VMMC.
- No procedural steps, antiseptic concentrations, drug doses, injection landmarks, infusion rates, transfusion-check sequences, catheter insertion steps, implant/IUCD insertion/removal steps or VMMC operative steps have been invented. Confirm all such content against current authorised guidance before student reliance.
- The guide lists practical attachment targets: five Jadelle insertions, three Implanon NXT insertions, three implant/Jadelle removals; eleven IUCD insertions and two removals; ten VMMC procedures, ten counselling sessions and ten group education sessions. Verify the current school logbook and placement requirements; the app does not certify competence.
- Academic review, clinical review, protocol verification and release approval remain pending. No exam items or papers have been generated.

## Operating Theatre Technique — Year I Block II student-learning draft
- Source: MoHCC RGN Teaching Guide (October 2023), pp.149–150; seven hours. The module preserves the guide's stated topic sequence and allocations.
- Prescribed references: Phillips (2004), *Berry & Kohn’s Operating Room Technique*, 10th edition; Rothrock (2003), *Alexander’s Care of the Patient in Surgery*, 12th edition. Complete texts were not supplied for this stage; compare the draft against school-held editions.
- EDLIZ 2025 p.569 is used only for general peri-operative/anaesthetic principles, including patient identity and planned procedure confirmation, equipment readiness, surgical checklist recommendation, anaesthetic staffing, documentation and recovery-room handover/continuous individual observation.
- Reviewer attention: verify local theatre layout/zoning, personnel role descriptions and scopes, current IPC procedures, specimen categories/containers/labels/fixatives/transport, instrument and suture selection, consent and other medico-legal requirements, and recovery-room duties against current Zimbabwean standards and institutional SOPs.
- No scrub/sterile-field sequence, theatre attire rules, sterilisation parameters, specimen handling protocol, instrument-passing sequence, legal reporting deadline, recovery observation thresholds, discharge criteria or resuscitation algorithm has been invented. Do not use this draft to guide patient care.
- Academic review, clinical review, protocol verification and release approval remain pending. No exam items or papers have been created.

## Trauma and Emergency Care and Toxicology — Year I Block II student-learning draft
- Source: MoHCC RGN Teaching Guide (October 2023), pp.151–156; 20 teaching hours. All 19 topic headings and printed hour allocations are represented in the draft.
- EDLIZ 2025 used for poisoning/toxicology context and safety information (pp.549–566), including its poisoning-information referral details and sections on organophosphate/carbamate poisoning, snake bite and scorpion sting. Specialist anaesthesia/shock medicine sections (pp.568–578) are identified as reference context only, not reproduced as treatment instructions.
- Reviewer attention: verify the current Zimbabwean pre-hospital service structure and legislation; current ATLS and resuscitation materials; authorised METTEG, SALT, TEWS, RTS and GCS tools; spinal injury guidance; forensic and chain-of-custody requirements; trauma management for thoracic/abdominal injuries and special populations; emergency pharmacology; consent/guardianship/child-protection law; and current toxicology/anaphylaxis protocols.
- The Teaching Guide's suggested equipment list (pp.154–155) is explicitly non-exhaustive and intended to be tailored to local trauma-unit capability. It must not be treated as a procedural competency checklist.
- No scoring tables, thresholds, resuscitation algorithms, fluid or blood prescriptions, drug doses, antidote regimens, spinal movement procedures, forensic collection steps or trauma treatment algorithms have been invented. Do not use the draft to direct patient care.
- Academic review, clinical review, legal review, protocol verification and release approval remain pending. No exam items or papers have been created.


## Stage 16 review queue — ten remaining Year I Block II modules

All modules below are unverified student-learning drafts. Do not approve by virtue of software tests.

| Module | MoHCC guide pages | Priority review checks |
|---|---:|---|
| Tropical and Infectious/Communicable Diseases | 157–161 | Verify disease-specific Zimbabwe guidance, TB/DR-TB, malaria, notifiable disease law and reporting workflow.
| Family Planning | 162–165 | Verify current WHO MEC, Zimbabwe method availability, drug interactions, product instructions and supervised procedures.
| Community Health Nursing I | 166–169 | Verify current Ministry structures, PHC policy, Patient’s Charter and ZEPI schedule.
| Child Health I/Paediatrics I | 170–173 | Verify current growth standards, ZEPI, IMNCI charts, infant-feeding/PMTCT guidance and child-protection law.
| Sexually Transmitted Infections | 174–176 | Verify current STI protocols, flowcharts, survivor policy, legal forms and referral pathways.
| HIV and AIDS | 177–179 | Verify current HTS, ART, viral-load, PMTCT, PEP/PrEP, paediatric and VMMC guidelines.
| ASRH | 180–183 | Verify current YFSP standards, age bands, consent/confidentiality law and national sexuality-education policy.
| Gender Based Violence | 184–187 | Verify current sexual-violence policy, law, forensic standards and survivor referral pathways.
| Child Abuse | 188–189 | Verify current child-protection legislation, mandatory reporting and child-sensitive referral procedures.
| Palliative Care | 190–192 | Verify current palliative-care standards, opioid prescribing, symptom protocols and local community support services.

The Teaching Guide contains historical references (including EDLIZ 2006, older TB/STI/HIV manuals and older reproductive-health texts). These are not treated as current prescribing or legal authority. Protocol-dependent details have deliberately been deferred rather than inferred.


## Stage 17 — Block II assessment starter set and progress system

- A starter set of 57 multiple-choice revision drafts has been added across all 19 Year I Block II courses (three items per course). Items are attached to representative sections and cite the MoHCC RGN Teaching Guide course page range. Each carries an explanatory rationale, a `reviewed: false` flag and an explicit unverified-draft status.
- The current starter items largely test recognition of section-specific learning points. They are not a substitute for a full balanced item bank: the academic reviewer should improve item variety, difficulty, clinical vignettes and distractor quality as appropriate, while checking every keyed answer against the source.
- All Block II learning modules remain unverified. `academicReviewed`, `clinicalReviewed`, `protocolVerified`, `assessmentReviewed` and `releaseApproved` remain false. No Block II written questions or formal papers have been created.
- The Block II section IDs are namespaced by course in the learner app (`courseId--sectionId`); original source section IDs are retained in the data. Internal group labels now support the same course → group → section navigation pattern as Block I.
- Progress is stored per licence and per authorised device, then aggregated for the learner and administrator dashboards. It records question attempts/correct counts and last studied topic only; it must not be used to store identifiable patient information.
- Review and release gates remain independent of engineering tests. No Block I answer, Block I review flag or Block II clinical approval flag was changed.

## Stage 30 — in-app reviewer workspace

The reviewer workspace is available at `/reviewer/` after reviewer account activation. Administrator invitation and account management are at `/admin/reviewers.html` (administrator key required). Apply `schema-reviewer.sql` to the existing D1 database before deploying this feature.

The workspace indexes all bundled Year I Block I and Block II MCQs plus the 75 existing Block I written questions. Reviewers can inspect question stems/prompts, answer options and keys, explanations/marking outlines and source attributions. Academic and clinical decisions are recorded independently as Approve, Request revision or Reject, with comments. Reviewer roles are restricted: academic reviewers submit academic decisions, clinical reviewers submit clinical decisions, and review leads can submit both. Section coverage reports approvals and items ready for content-maintainer action. An append-only audit table records decision changes.

The dashboard deliberately does not set `reviewed: true`, approve Block II module gates, unlock formal papers or deploy content. Administrators can download `/api/admin/review-export`; the export is a review manifest, not an automatic approval action. A content maintainer must inspect the evidence and explicitly apply eligible item-level flags in a version-controlled source update, then rerun all tests. Block II course release gates remain separate. Reviewer comments must not contain patient-identifiable information.
