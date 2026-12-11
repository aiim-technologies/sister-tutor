# Sister Tutor engineering progress

## Baseline
- Official source: `Sister-tutor-v19.zip`.
- Original archive is preserved; changes are made in a separate working copy.
- Product scope: Year I Block I and Block II, individual student customers. Additional years are staged only after the current year is built, tested, reviewed, and approved.

## Stage 1 — test foundation and licence-token hardening

### Completed
- Confirmed the existing test and syntax-check scripts run successfully on the unmodified baseline: 6 tests passed; syntax checks passed.
- Added endpoint tests for check-in token handling.
- Check-in now verifies the signed token against the submitted licence code and device ID before making database calls.
- Check-in and activation now share the same token-signing helper.
- Both endpoints fail closed when `TOKEN_KEY` is missing or shorter than 32 characters.
- Corrected month addition to clamp to the last valid day of the target month (e.g. month extension from a 31st will not roll into the following month).
- Documented test commands and the remaining content-security limitation.

### Verification
- `npm test`: 10 tests passed, 0 failed.
- `npm run check`: passed.

### Not yet solved
- The question bank remains in `public/content/` and can still be downloaded without a licence. This build is not suitable for paid launch until content is served through an authenticated server-side route and the static public copy is removed.
- Trial remains browser-storage based.
- Student accounts and cloud progress sync are not implemented.
- Payment gateway integration is not implemented.
- Paper generation still needs an explicit reviewed-content policy. Do not infer academic approval from the existing `reviewed` field; the human review process remains authoritative.
- Cloudflare production configuration and live deployment have not been tested.

## Correction to initial audit note
The initial audit raised a possible essay denominator mismatch. On reinspection, the current code calculates the denominator from the highest-mark essays selected for the required answer count, which is consistent with the best-essay scoring approach. This is not currently classified as a confirmed defect.

## Stage 2A — Authenticated content gateway (intermediate)

- Added `GET /api/content` with bearer-token verification, device binding, active licence/expiry checks, and private/no-store response headers.
- The content has now been moved into a server-side module under `functions/_lib/`; the public `/content/year1-block1.json` asset has been removed. The authenticated endpoint returns that bundled content after licence and device checks.
- Added endpoint tests for missing credentials, valid access, token/device mismatch, suspended licences, and unlinked devices.
- Current automated suite: 14 tests passing.
- IMPORTANT: this is an intermediate migration step. The student app still fetches the legacy public JSON directly, so the paid content is NOT yet protected end-to-end. Do not treat this build as ready for paid launch and do not remove the public asset until the client has been migrated, trial access has been redesigned, and authorised offline behaviour has been tested.


## Stage 2B — authenticated student delivery

- Migrated the student app from direct public JSON fetches to `GET /api/content` with the signed bearer token and device ID.
- Activation now performs a server check-in before requesting the study content.
- Moved the Year I Block I content into `functions/_lib/year1-block1.js` and removed the public JSON asset, closing the direct unauthenticated URL identified in the audit.
- Removed the old service-worker precache entry for the public content file and bumped the cache version. API responses are not service-worker cached.
- Added an offline fallback using a previously downloaded copy while the locally held server-issued licence expiry remains valid. This is not DRM: browser storage can be inspected or copied by a determined user.
- Disabled the old browser-only three-day trial because it was resettable and could not safely authorise the protected content. The welcome screen now states that a free sample is being prepared. A server-controlled trial flow remains future work.
- Automated checks: 14 tests pass; syntax checks pass. Live Cloudflare Pages/D1 deployment and browser/device QA have not been performed.

## Stage 3 — exam approval gates and scoring integrity

- Formal timed-paper MCQ pools now include only questions with `reviewed === true`.
- Formal timed-paper written pools now include only short notes and essays with `reviewed === true`; missing flags fail closed.
- Papers remain unavailable until the approved pools meet the paper's configured MCQ, short-note and essay requirements. The intro screen shows approved/required counts and explains the review gate.
- Saved papers containing unreviewed or unflagged content are discarded rather than resumed.
- Essay selection now ranks answers by percentage achieved when essay maxima differ, and the denominator is calculated from the same essays whose marks contribute to the numerator. Current Year I Block I essay items all use 15 marks, so this hardens the scoring logic for future mixed-mark content without changing current paper scoring.
- Added regression tests for explicit approval filtering, incomplete approved pools, saved-paper invalidation and essay scoring/denominator consistency.
- Updated `REVIEW.md` to reflect the current inventory and reviewer-owned approval process. No content answers or `reviewed` flags were changed.
- Verification: `npm test` — 18 tests passed; `npm run check` — passed.
- Production Cloudflare deployment and browser/device acceptance testing remain outstanding.


## Stage 4 — Year I Block II curriculum scaffold

- Added a central curriculum registry with stable IDs for Year I Block I and Block II. Block I remains the default and its content is unchanged.
- Added an explicitly empty Block II data-contract placeholder. No course titles, topics, hours, questions, answers, marking outlines or paper definitions were invented because the Stage 3 source package did not include the authoritative Block II curriculum pages.
- Extended the authenticated content API to select a block by ID. Planned blocks return HTTP 409; unknown block IDs return HTTP 404. Both responses occur only after valid licence/device checks.
- Added Block II intake/release instructions covering source traceability, copyright caution, item-level reviewer sign-off and release gates.
- Added regression tests for registry status, default block, unknown IDs and authenticated API responses.
- No Block I teaching content, clinical answers or review flags were changed.

## Stage 5 — Year I Block II source mapping

- Received and inspected the October 2023 MoHCC RGN Teaching Guide and EDLIZ 2025.
- Mapped the Year I Block II course structure from the teaching guide (summary PDF pages 111–112; course sections PDF pages 113–191).
- Added 18 course records, topic headings, source page ranges, administrative items, the printed assessment blueprint, and post-block placement durations.
- Recorded the source's unresolved hour and examination-count inconsistencies instead of silently reconciling them.
- Preserved the `planned` release status. No questions, answers, marking schemes or EDLIZ text/tables were added; Block II remains unavailable to students.
- Added automated tests for source mapping, review-state safety and the API release gate.

## Stage 6 — Basic and Plastic Surgery learning-module draft

- Added an original, source-aligned learning module for the first Year I Block II course, covering the teaching-guide scope: surgical terminology, perioperative care, wounds, inflammation/infection, haemorrhage, shock, burns, plastic surgery/lesions and pain.
- Used the October 2023 RGN Teaching Guide for course outcomes and scope (pp. 113–119). Explanatory prose is newly written; it is not copied general text.
- Added a separately labelled structured study summary of EDLIZ 2025 Chapter 27 (pp. 479–488). Burn first-aid sequence, thresholds, calculations and timing figures are retained as printed; the full medicine/dressing tables are not re-keyed and students are directed to the exact source pages.
- Explicitly did not invent a shock or haemorrhage treatment algorithm where the mapped guide section does not provide one.
- Added item-level review state, empty question banks and a multi-part release gate. No clinical content is approved and Block II remains unavailable to students.
- Added tests for scope, unapproved status, key EDLIZ protocol figures and fail-closed handling of unsupported protocols.
- Clinical reviewer must verify every protocol against the complete current authorised Zimbabwean guideline before release or clinical use. This draft is a revision aid, not a bedside protocol.


## Stage 7 — Student-facing unverified Block II drafts
- Added Nursing Foundation II revision material from the MoHCC RGN Teaching Guide (2023), pp. 120–121.
- Made the existing Basic and Plastic Surgery and new Nursing Foundation II learning modules visible to licensed students through the authenticated content endpoint and the app's topic/notes views.
- Added persistent, prominent unverified-draft warnings and source references. Explanatory content is original study prose; named syllabus steps and theorists are retained.
- Kept Block II formal question banks and papers empty. Formal paper approval remains independent and locked.
- Student feedback is tutor-mediated for now; no in-app feedback transport has been implemented.
- Automated tests cover authenticated draft delivery, unverified state and curriculum details.

## Stage 8 — development visibility control
- Added a persistent per-device toggle in the Me tab to show or hide unverified learning content.
- Defaults to showing draft content for the current development/testing phase.
- Hiding drafts filters them from topic lists, revision notes, progress selection and direct topic lookup through the shared topic catalogue.
- The toggle is presentation-only: it does not change `reviewed` or release-approval fields and does not make draft items eligible for formal papers.
- Added regression tests for default visibility, filtering and separation from approval status.
- The setting is local to the current browser/device; it is not a centrally managed deployment-wide feature or access-control boundary.

Verification for Stage 8: `npm run check` passed; `npm test` passed with 37 tests and 0 failures. The toggle was tested through regression assertions; live browser/device and Cloudflare deployment testing remain outstanding.

## Stage 9 — Health Assessment learning draft
- Added a student-facing Health Assessment module based on the MoHCC RGN Teaching Guide (October 2023), pp.121–125.
- Preserved source topic structure, history headings, equipment list, physical examination system sequence and printed teaching-hour allocations.
- Explicitly preserved the abdominal examination exception: inspection, auscultation, percussion, palpation; other systems use inspection, palpation, percussion, auscultation.
- Added ethics, interview, documentation and nursing-care-plan study notes, with safety cautions and no patient-care protocol claims beyond the source.
- Added to the Block II learning module list. It remains visible in development when the unverified-content toggle is on, and hidden when off.
- No examination items created; academic, clinical and release approvals remain false.
- Automated tests cover module registration, source topic coverage, exact examination sequences, hour allocations and unverified status.

## Stage 10 — Pharmacology and Antimicrobial Resistance draft

Added `functions/_lib/pharmacology-amr.js` as the fourth student-learning draft for Year I Block II. Its structure follows the MoHCC RGN Teaching Guide (October 2023), pp.126–134: pharmacology foundations, pharmacokinetics, pharmacodynamics, names/forms/routes, dosage factors, nursing role and administration principles, adverse effects/interactions, nursing process, drug classes, antimicrobials, AMR, ART/HIV resistance and body-system drug groups.

The guide's bibliography on p.134 cites EDLIZ 2020 (8th edition) and EDLIZ 2005 ART guidelines. These are historical references, not treated as current prescribing authority. No EDLIZ 2025 dosing or regimen content was imported; no medication doses, ART regimens, treatment algorithms or formal exam items were added. The module flags source terminology requiring reviewer attention, including “partial antagonist” and the guide's repeated NRTI abbreviation.

The module is accessible under the existing development visibility preference, but academic review, clinical review, protocol verification and release approval remain false. Automated checks added for curriculum scope, registration, draft gates and absence of dose/regimen/exam content. Live Cloudflare deployment and browser/device end-to-end tests remain outstanding.

## Stage 11 — Infection Prevention and Control learning draft

Added `functions/_lib/infection-prevention-control.js` as the fifth student-learning draft for Year I Block II, based on the MoHCC RGN Teaching Guide (October 2023), pp.135–138. The module follows the guide's 14-hour course outline and covers definitions, importance of IPC, programme structures and focal-person role, the IPC quality cycle, healthcare-associated infections, infection-control practices, standard precautions, patient safety, PPE, measures to minimise infection, risk-prone procedures, isolation, risk assessment, surveillance and outbreaks.

Preserved the source's specific list of measures, including patient/traffic flow, device cleaning and decontamination, environmental cleaning, linen management, waste segregation/disposal, hand hygiene (hand washing, hand rub and hand scrub), triage, cough etiquette, sputum specimen collection, PPE, health-worker prevention/care and ventilation. Where the guide only names a topic without giving a procedure, this draft does not invent one. No chemical concentrations, contact times, device-reprocessing cycles, waste colour codes, specimen collection steps, isolation durations or exposure-management regimens have been added.

The module is available to licensed students under the existing show/hide unverified-content preference. Academic review, clinical review, protocol verification and release approval remain false. No MCQs, written examination items or papers have been added. Tests cover module registration, guide scope, 14-hour allocation, draft gates and omission of unsupported operational protocols.

Live Cloudflare deployment and browser/device end-to-end testing remain outstanding.

## Stage 12 — Epidemiology learning draft

Added `functions/_lib/epidemiology.js` as the sixth student-learning draft for Year I Block II. The module follows the MoHCC RGN Teaching Guide (October 2023), pp.139–141, including all ten course objectives and the printed 12-hour allocation. The nine sections cover the specified terms; history; functions; epidemiological triad and dyad; incidence, prevalence, attack and mortality measures; levels of prevention; data sources and methods; analysis and interpretation; use of findings in healthcare; epidemics; and HIV/AIDS epidemiology.

The module records both community-health nursing references named by the guide: Dreyer et al. (2003), *Fundamental Aspects in Community Health Nursing*, and Stanhope and Lancaster (2004), *Community and Public Health Nursing*, 6th edition. Public bibliographic/catalogue material was used only to verify the cited works and broad subject coverage; their complete book texts were not supplied for direct review. The academic reviewer should compare the draft with the school's actual copies before approval.

EDLIZ 2025 is used for selected Zimbabwe-specific epidemiological context rather than prescribing: notifiable diseases and the notification pathway described on pp.252–253; TB notification and contact screening on p.220; geographic variation in malaria on p.255; and HIV clinical course/testing context on pp.155–156. The module does not copy treatment regimens. The Teaching Guide asks for HIV statistics, distribution, disease burden, WHO updates and community-specific reports; a dated WHO Global Health Observatory 2025 estimate is included as a teaching example and explicitly labelled as an estimate, not prevalence or a case count. Students are directed to use the latest WHO, UNAIDS and Zimbabwe National AIDS Council releases when revising statistics.

Worked calculations use clearly labelled hypothetical numbers. The Zimbabwe history component is intentionally flagged for tutor/reviewer supplementation because the supplied Teaching Guide and EDLIZ sections do not identify a detailed local historical timeline. The module does not invent national outbreak thresholds, case definitions, surveillance forms or outbreak-response algorithms. EDLIZ notification details are attributed to the 2025 edition and must be checked against current law and Ministry instructions before operational use.

The draft is student-accessible under the existing development visibility preference. Academic review, clinical/public-health review, protocol verification and release approval remain false. No MCQs, essays, short notes, marking outlines or formal papers have been created. Automated tests cover registration, guide scope, 12-hour allocation, EDLIZ attribution, unverified gates and the absence of exam items. Live Cloudflare deployment and browser/device end-to-end testing remain outstanding.

## Stage 13 — Nursing Sciences and Art (Year I Block II)

- Added `functions/_lib/nursing-science-art-ii.js` and registered it as the seventh Block II student-learning module.
- Source: MoHCC RGN Teaching Guide (October 2023), pp.142–148; course title in the course section is “Nursing Sciences and Art”, Year I Block II, 70 hours.
- Covered the guide's stated objectives and topics: asepsis and preparation; lotions; dressings; bandaging; suturing, suture/clip removal; drains; sinus irrigation/packing; drug administration; IV fluids; blood transfusion; catheterisation; theatre technique; aseptic tutorial; family-planning implant/IUCD teaching; VMMC; and logbook requirements.
- Preserved the guide's named references: Potter and Perry (2006), *Fundamentals of Nursing*, and Vlok (2006), *Manual of Nursing Practice*, Volumes I and II. Their complete texts were not supplied; the module does not claim to reproduce them.
- Used EDLIZ 2025 for relevant Zimbabwean context on avoiding unnecessary transfusion, transfusion risks and appropriate blood-product use (pp.531–536), and the need for strict indication and repeated clinical evaluation during IV fluid therapy (p.537). No medicine doses or patient-specific treatment algorithms were imported.
- Deliberately did not invent procedural steps, antiseptic concentrations/contact times, dressing choices, bandaging sequences, suture/drain removal criteria, sinus irrigation solutions, injection landmarks/reconstitution steps, infusion calculations/rates, transfusion checks/reaction management, catheter insertion technique, theatre scrub sequences, implant/IUCD insertion/removal methods or VMMC operative steps.
- Captured the guide's supervised practical attachment logbook numbers for implants, IUCD and VMMC. The app does not certify competence or generate logbook sign-offs.
- All academic, clinical, protocol and release approval flags remain false. No MCQs, written items or formal papers were added.
- Updated content/API module-count tests and added `tests/nursing-science-art-ii.test.js`.
- `npm run check`: passed. `npm test`: 56 passed, 0 failed.

## Stage 14 — Operating Theatre Technique (Year I Block II)

- Added `functions/_lib/operating-theatre-technique.js` as the eighth Block II student-learning draft, registered after Nursing Sciences and Art.
- Source: MoHCC RGN Teaching Guide (October 2023), pp.149–150; Year I Block II; seven stated teaching hours. Preserved all eight listed content allocations (30 minutes, 30 minutes, and six one-hour topics), which total seven hours.
- Covered the guide's objectives: perioperative terminology; theatre design/layout and personnel; runner, scrub nurse and assistant anaesthetist roles; infection control; specimen care; instruments and sutures; medico-legal hazards; and recovery-room nursing duties.
- Recorded the guide's prescribed references: Phillips (2004), *Berry & Kohn’s Operating Room Technique*, 10th edition; and Rothrock (2003), *Alexander’s Care of the Patient in Surgery*, 12th edition. Complete texts were not supplied for this stage; reviewer should compare against school-held copies.
- Used EDLIZ 2025 p.569 for its general anaesthetic/peri-operative principles: pre-operative anaesthetist assessment, equipment readiness, confirmation of patient identity and planned procedure, surgical checklist recommendation, trained anaesthetic assistant, anaesthetist presence, peri-operative documentation and recovery-room handover/continuous individual observation.
- Deliberately did not invent theatre zoning/attire, scrub or sterile-field sequences, cleaning/sterilisation parameters, specimen labelling/containers/fixatives/transport, instrument or suture selection tables, medico-legal reporting deadlines, recovery observations/thresholds, discharge criteria or resuscitation algorithms.
- All academic, clinical, protocol and release approval flags remain false. No MCQs, written items, answers or formal papers added. The module follows the existing student-visible unverified-content toggle.
- Updated Block II module-count/API tests and added `tests/operating-theatre-technique.test.js`.
- Live Cloudflare deployment and browser/device end-to-end testing remain outstanding.

Stage 14 verification: `npm run check` passed; `npm test` passed with 60 tests and 0 failures. Archive integrity check passed. No live Cloudflare deployment or browser/device end-to-end test was performed.

## Stage 15 — Trauma and Emergency Care and Toxicology (Year I Block II)

- Added `functions/_lib/trauma-toxicology.js` as the ninth Block II student-learning draft, registered after Operating Theatre Technique.
- Source: MoHCC RGN Teaching Guide (October 2023), pp.151–156; Year I Block II; 20 stated teaching hours. Preserved all 19 topic headings and their printed allocations, which total 20 hours.
- Covered the guide's scope: terminology; acute-care resuscitation principles; primary, secondary and tertiary trauma surveys in collaboration with the ATLS-standardised approach; Zimbabwe pre-hospital care; emergency response; disaster preparedness and disaster types; METTEG, SALT, TEWS, RTS and GCS; mechanism of injury/kinematics; spinal cord injury; forensic evidence preservation; thoracic and abdominal trauma; spiritual/cultural/psychosocial needs; prevention; pregnancy, geriatric and paediatric trauma; emergency pharmacodynamics/kinetics; ethical considerations; and toxicology.
- Preserved the Teaching Guide's suggested trauma-specific equipment inventory (pp.154–155) and its caveat that the list is non-exhaustive and must be tailored to the trauma unit's capabilities, equipment and care. Equipment listing is not treated as skills training or competency sign-off.
- EDLIZ 2025 used selectively: general poisoning information and poison-information referral details, prevention and safety context, organophosphate/carbamate poisoning, snake bite and scorpion sting (pp.549–566); specialist anaesthesia and shock-medicine sections are identified as reference context only (pp.568–578). No medication doses or treatment algorithms imported.
- Deliberately did not invent resuscitation algorithms, fluid/oxygen/blood thresholds, METTEG/SALT criteria, TEWS/RTS/GCS scoring tables, spinal immobilisation procedures, forensic collection/chain-of-custody protocols, thoracic/abdominal trauma treatment algorithms, paediatric/pregnancy/geriatric thresholds, emergency drug doses, antidote regimens or anaphylaxis protocols.
- All academic, clinical, legal, protocol and release approval flags remain false. No MCQs, written items, marking outlines or formal papers added. The draft is student-visible under the existing development visibility preference.
- Added `tests/trauma-toxicology.test.js`, updated module counts/API assertions and syntax checks.
- `npm run check`: passed. `npm test`: 64 passed, 0 failed.
- Live Cloudflare deployment and browser/device end-to-end testing remain outstanding.


## Stage 16 — Consolidated completion of remaining Year I Block II course drafts

- Added ten source-mapped learning modules: Tropical and Infectious/Communicable Diseases; Family Planning; Community Health Nursing I; Child Health I/Paediatrics I; Sexually Transmitted Infections; HIV and AIDS; ASRH; Gender Based Violence; Child Abuse; and Palliative Care.
- Source basis: MoHCC RGN Teaching Guide (October 2023), course-specific pages 157–192. Course titles, allocated hours, objectives, listed topics and course structure follow the guide.
- Checked EDLIZ 2025 reference locators for notifiable diseases (pp.252–253), malaria (pp.255–269), immunisation (pp.93–99), and STI guidance (pp.127–142). No treatment regimens, doses, clinical algorithms, forensic procedures or contraceptive eligibility tables were copied into these drafts.
- Added explicit review boundaries for TB/DR-TB, HIV/ART/PMTCT/PEP/PrEP, STI syndromic management, family-planning eligibility/procedures, paediatric IMNCI/immunisation, GBV/child safeguarding and palliative medicines. Current national documents and human reviewer sign-off are required.
- All ten modules are student-visible when the existing development visibility setting is enabled; all review gates remain false. No MCQs, written questions, answer keys or formal papers were created.
- Total Year I Block II learning modules: 19 of 19.
- Validation and package integrity results are recorded in the Stage 16 handover after running the full suite.


## Stage 17 — Block II grouping, starter question bank and learner progress

### Implemented
- Namespaced Block II section identifiers in the app as `courseId--sectionId`, eliminating the 14 duplicate-ID groups identified in the Stage 16 audit. Added regression coverage for global uniqueness.
- Added internal section group labels for all 191 Block II sections and direct Learn-screen navigation anchors for Year I Block I and Block II.
- Generated 57 source-mapped Block II draft MCQs, exactly three per course across all 19 courses. Items are attached to representative sections and include source, rationale, distractors, unique ID, `draft: true`, and `reviewed: false`.
- Kept Block II written items and formal papers empty. All academic, clinical, protocol, assessment and release approvals remain false. Block I question data and approval flags were not changed.
- Added `learner_progress` D1 storage, authenticated GET/POST `/api/progress`, licence/device validation, bounded payloads, per-device counters and last-write-wins updates within each device. Separating device rows prevents one authorised device from overwriting the other device's counters.
- Added local offline queuing, batched sync, cross-device aggregation and last-studied-topic restoration. Added learner progress summary to Me and an aggregate learner progress view to `/admin`.
- Changed admin key persistence from localStorage to sessionStorage.
- Updated content delivery comments and product documentation.

### Verification
- `npm test`: 73 tests passed, 0 failed.
- `npm run check`: passed.
- Inline administrator script syntax check: passed.

### Deployment and remaining work
- Run the updated `schema.sql` against the deployed D1 database before deploying the progress endpoints. The current live database was not accessible for migration or validation.
- Live Cloudflare deployment, D1 integration, two-device browser acceptance, offline conflict testing and admin dashboard acceptance have not been performed.
- The 57 MCQs are starter drafts. They require the designated human academic/clinical reviewer to check source accuracy, item quality, distractors and curriculum coverage. No item is approved.
- Progress currently synchronises question counts and last studied topic. Written scores, completed-reading flags, full attempt event history and per-course mastery analytics are future work.
- The full question payload and answer keys are still delivered to the licensed browser and cached for offline convenience. This is access control, not DRM or copy-proofing; a determined licensed user can inspect browser memory/storage.
- Paynow sandbox/payment integration remains a separate Stage 18 task. No merchant credentials or production payment endpoints have been added.

## Stage 20 — Health Assessment (sections 1–3)

- Added 45 original MCQ drafts (15 each) for definition/role/importance, ethical considerations/holistic assessment, and interview principles.
- Replaced one generic starter item; retained the other two Health Assessment starter items pending later section work.
- Block II MCQs now total 158; overall Year I Block I + Block II total is 891.
- All 79 tests and syntax checks pass. New items remain unverified and formal exam/production gates remain closed.
- See `STAGE20_HEALTH_ASSESSMENT_PROGRESS.md` and `STAGE20_HEALTH_ASSESSMENT_AUDIT.json`.
