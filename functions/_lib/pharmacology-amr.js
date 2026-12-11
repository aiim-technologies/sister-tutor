// Original student revision explanations aligned to the MoHCC RGN Teaching Guide (2023), pp.126–134.
// No drug doses, regimens or patient-care protocols are supplied in this draft.
export default {
  courseId: 'pharmacology-amr',
  title: 'Pharmacology and Antimicrobial Resistance (AMR)',
  status: 'student-learning-draft-unverified',
  sourceBasis: [{ title: 'MoHCC Registered General Nurse Teaching Guide, October 2023', pages: '126–134', role: 'Course description, objectives, topic sequence, drug groups and examination scope' }],
  review: { academicReviewed: false, clinicalReviewed: false, protocolVerified: false, releaseApproved: false, studentFeedbackMode: 'tutor-mediated; in-app submission not yet implemented' },
  studentNotice: 'LEARNING DRAFT — NOT YET VERIFIED. Available during development for study, testing and student feedback. It is not a prescribing guide, medication-administration instruction, clinical decision aid or substitute for supervised practice. Do not use it to guide patient care. Never calculate or administer a medicine from this draft. Follow current authorised Zimbabwean treatment guidelines, medicine references, facility policy, prescription requirements and tutor direction. Do not enter identifiable patient information.',
  sections: [
    { id: 'pharm-foundations', title: '1. Key terms, history and sources of drugs', guidePages: [127], summary: 'The guide introduces pharmacology terminology, its international and Zimbabwean history, and sources of medicines.', keyPoints: [
      'Pharmacology is the study of medicines and their effects in living systems. The guide separately names pharmacokinetics and pharmacodynamics as core areas.',
      'A drug or medicine is a substance used to produce a biological effect. In study discussions, distinguish the intended therapeutic effect from unwanted or harmful effects.',
      'The guide lists agonist, antagonist, toxicity, potency, resistance, tolerance, dose, receptor, specificity, affinity, efficacy and dependency as terms to know. Learn each term precisely and distinguish similar concepts.',
      'The guide asks students to outline the history of pharmacology internationally and in Zimbabwe; it does not provide a detailed historical chronology in the course outline.',
      'The four listed sources are animal, plant, mineral and synthetic sources.'
    ], source: 'MoHCC RGN Teaching Guide (2023), p.127.' },
    { id: 'pharm-kinetics', title: '2. Pharmacokinetics', guidePages: [127], summary: 'The guide allocates two hours to pharmacokinetics and lists dose, route, metabolism, absorption, distribution and excretion.', keyPoints: [
      'Pharmacokinetics concerns what the body does to a medicine over time.',
      'Absorption is movement of a medicine from its administration site into the circulation. The extent and rate can differ with formulation and route.',
      'Distribution is movement from the circulation into body fluids and tissues. Distribution is influenced by factors such as blood flow and medicine/tissue characteristics.',
      'Metabolism is chemical transformation of a medicine in the body. The liver is an important site for many medicines, but metabolism is not limited to one organ.',
      'Excretion is removal of a medicine or its metabolites from the body; renal elimination is important for many medicines.',
      'The guide lists dose and route alongside these processes. This module does not provide dose calculations or patient-specific dosing instructions.'
    ], source: 'MoHCC RGN Teaching Guide (2023), p.127. Explanatory definitions are original revision support.' },
    { id: 'pharm-dynamics', title: '3. Pharmacodynamics', guidePages: [127], summary: 'The guide allocates three hours to drug action via receptors, agonists, antagonists, partial antagonists and miscellaneous actions.', keyPoints: [
      'Pharmacodynamics concerns what a medicine does to the body, including its effects and mechanisms of action.',
      'A receptor is a biological target with which a medicine or endogenous substance may interact.',
      'An agonist binds to and activates a receptor to produce a response.',
      'An antagonist binds to a receptor and prevents or reduces activation by an agonist.',
      'A partial agonist activates a receptor but produces a lower maximal response than a full agonist in the same system. The teaching guide uses the phrase “partial antagonist”; students should retain and discuss the guide’s wording with their tutor rather than silently substituting terminology.',
      'The course outline also includes miscellaneous actions; examples and classification should be developed with the course tutor.'
    ], source: 'MoHCC RGN Teaching Guide (2023), p.127. Terminology note is flagged for academic review.' },
    { id: 'pharm-forms-routes', title: '4. Drug names, presentations and routes', guidePages: [127, 129], summary: 'The guide distinguishes generic and trade names, lists dosage presentations and identifies routes of administration.', keyPoints: [
      'A generic name identifies the active medicine independently of a manufacturer’s brand. A trade name is a product name used by a manufacturer or supplier.',
      'Presentations listed in the guide: tablets, capsules, drops/solutions, pills, emulsions, elixirs, creams, lotions, liniments, ointments, pastes, gases, aerosols, injections, suppositories, pessaries and enemas.',
      'Routes listed: oral, topical, rectal, vaginal and inhalation.',
      'The guide also lists injection routes: intravenous, intramuscular, intradermal, subcutaneous, intrathecal, intraperitoneal, intrapleural, intra-articular, intraspinal and intracardial.',
      'A presentation describes the form in which a medicine is supplied; a route describes how it enters or is applied to the body. They are related but not interchangeable concepts.',
      'The route must be authorised for the specific medicine and prescribed use. This list is a curriculum outline, not permission or instruction to perform an invasive procedure.'
    ], source: 'MoHCC RGN Teaching Guide (2023), pp.127–129.' },
    { id: 'pharm-dosage-factors', title: '5. Factors affecting drug dosages', guidePages: [128], summary: 'The guide lists factors that may influence medicine dosage.', keyPoints: [
      'The listed factors are weight, age, genetic factors, nutritional factors, ethnicity, intercurrent illness, drug interactions and psychological factors.',
      'These factors help explain why a dose suitable for one person may not be suitable for another.',
      'A student should recognise these factors and understand why prescribing decisions require an authorised prescriber, an appropriate current reference and patient-specific assessment.',
      'No dose formula, dose range or dose adjustment rule is supplied in this revision module.'
    ], source: 'MoHCC RGN Teaching Guide (2023), p.128.' },
    { id: 'pharm-abbreviations', title: '6. Prescription abbreviations', guidePages: [129], summary: 'The guide asks students to recap internationally recognised abbreviations used in drug administration.', keyPoints: [
      'The teaching guide does not print a definitive abbreviation list on this page; it directs students to recap abbreviations taught in the course.',
      'Do not guess an unfamiliar, ambiguous or potentially unsafe abbreviation. Clarify it with the prescriber or follow the facility’s approved medication-safety process.',
      'Use only abbreviations permitted by current institutional policy and professional requirements.'
    ], source: 'MoHCC RGN Teaching Guide (2023), p.129. The source does not enumerate the abbreviations.' },
    { id: 'pharm-nursing-role', title: '7. Nurse’s role and principles of drug administration', guidePages: [129], summary: 'The guide names ordering, storage, prescribing, administration, dispensing, patient education and monitoring as areas in the nurse’s role. It separately covers general principles and dangerous/controlled drugs.', keyPoints: [
      'The guide’s role headings are ordering, storage, prescribing, administration, dispensing, patient education and monitoring of patients on drugs.',
      'The scope of each activity depends on the nurse’s registration, legal authority, competence, workplace policy and the applicable prescribing/dispensing framework. The course outline does not itself confer authority to prescribe or dispense.',
      'Safe practice requires checking the authorised prescription and the correct patient, medicine, dose, route and timing, together with relevant allergies, contraindications, expiry, documentation and monitoring requirements taught by the school and facility.',
      'If a prescription is unclear, incomplete, inconsistent or appears unsafe, pause and seek clarification through the authorised clinical chain. Do not guess or independently change a prescribed regimen.',
      'Storage and handling must follow the medicine’s approved product information, controlled-drug requirements and facility procedures.',
      'Patient education should use understandable language and cover the information authorised for that medicine and care plan. Monitoring includes observing and reporting intended response and possible adverse effects.',
      'Dangerous and controlled drugs require the additional safeguards set by current law and facility policy; this draft does not reproduce those procedures.'
    ], caution: 'The above is a high-level learning summary, not a complete medication-administration checklist or controlled-drug procedure. Use the current Zimbabwean legal and institutional requirements and supervised skills teaching.', source: 'MoHCC RGN Teaching Guide (2023), p.129.' },
    { id: 'pharm-harm-interactions', title: '8. Negative effects and drug interactions', guidePages: [129], summary: 'The guide lists adverse drug reactions, side effects, toxic effects, hypersensitivity, dependency and interactions.', keyPoints: [
      'An adverse drug reaction is an unwanted or harmful response associated with use of a medicine. The nature and seriousness vary.',
      'A side effect is an unintended effect that may occur alongside the intended therapeutic effect. The term should not be used to dismiss a serious reaction.',
      'Toxic effects arise when exposure or response causes harm. Hypersensitivity describes an immune-mediated reaction to a medicine or substance.',
      'Drug dependency is included in the guide’s list of negative effects and should be studied in the context of the medicine and patient.',
      'A drug interaction occurs when another medicine, food, drink, substance or clinical factor changes a medicine’s effect or exposure. Interactions may increase harm, reduce benefit or otherwise alter response.',
      'The guide specifically includes drug interactions in HIV/AIDS patients among its course objectives. This draft does not provide patient-specific interaction decisions or ART changes.',
      'Suspected serious or unexpected reactions should be escalated and documented using current facility and national pharmacovigilance procedures.'
    ], source: 'MoHCC RGN Teaching Guide (2023), pp.127, 129. Specific reporting pathways require local review.' },
    { id: 'pharm-nursing-process', title: '9. Applying the nursing process to pharmacology', guidePages: [129], summary: 'The guide applies assessment, nursing diagnosis, planning, implementation/nursing implications and evaluation to pharmacology.', keyPoints: [
      'Assessment: gather relevant, accurate information within scope, including the prescribed treatment, relevant history, allergies, current medicines and the patient’s reported or observed response.',
      'Nursing diagnosis: identify nursing problems supported by assessment findings; do not present an unverified assumption as a fact.',
      'Planning: establish appropriate, measurable goals and plan nursing care within the authorised care plan and scope of practice.',
      'Implementation/nursing implications: carry out only authorised and competent nursing actions, following the current prescription and local procedures.',
      'Evaluation: review the patient’s response and whether the intended goals were achieved; report concerns and document according to facility requirements.'
    ], source: 'MoHCC RGN Teaching Guide (2023), p.129. This section follows the five headings in the source.' },
    { id: 'pharm-groups', title: '10. Groups and classes of drugs', guidePages: [129, 133], summary: 'The guide asks students to describe drug groups using a specified format and surveys medicines used across multiple body systems.', keyPoints: [
      'The guide’s requested format is: class/group; mode of action; dose, routes and frequency; indications; contraindications; side effects; nursing care/implications; and other drugs in the same group.',
      'For revision, organise each class under those headings. Dose, route and frequency must be completed only from the current authorised Zimbabwean reference and reviewed by the clinical reviewer; they are intentionally not populated here.',
      'The body-system groups named in the guide include central nervous system drugs; cardiovascular drugs; drugs for blood disorders; diuretics; endocrine drugs; anti-inflammatory drugs; drugs used in labour; respiratory drugs; anti-allergy drugs; gastrointestinal drugs; ophthalmic drugs; anaesthetic drugs; cytotoxic drugs; and vitamins.',
      'Examples of subgroups specifically listed include antihypertensives, cardiac glycosides, antianginal and antiarrhythmic drugs; anticoagulants and antianaemics; thiazide, loop, potassium-sparing and osmotic diuretics; bronchodilators; antihistamines; antiemetics; laxatives; miotics and mydriatics; local and general anaesthetic agents; and water- and fat-soluble vitamins.',
      'The guide also lists analgesics, opioids, non-opioids and NSAIDs, and several central nervous system classes including sedatives/hypnotics, antipsychotics, antidepressants and anticonvulsants.',
      'This overview records the syllabus categories; it is not a complete pharmacology formulary and does not establish indications or treatment choices for an individual patient.'
    ], source: 'MoHCC RGN Teaching Guide (2023), pp.131–133. Class names are syllabus headings; detailed drug information requires a current authorised reference.' },
    { id: 'pharm-amr', title: '11. Antimicrobials and antimicrobial resistance', guidePages: [130, 131], summary: 'The guide covers the meaning of antimicrobial, antibiotics versus antimicrobials, antibiotic history, resistance, its drivers and mechanisms, testing, important resistance phenotypes, global strategies and the nurse’s role.', keyPoints: [
      'An antimicrobial is a substance used to act against microorganisms. Antibiotics are a subgroup directed against bacteria; antimicrobial is the broader term and includes agents directed against other classes of microorganisms.',
      'Antimicrobial resistance occurs when microorganisms develop or acquire the ability to survive or multiply despite exposure to an antimicrobial that would ordinarily inhibit or kill susceptible organisms.',
      'Resistance may be intrinsic or acquired. The guide asks students to study types and forms, mechanisms in bacteria, and resistance phenotypes of major public-health importance.',
      'The guide identifies the need to study the main drivers of antibiotic resistance, laboratory methods for testing resistance, and local, regional and global strategies for combating resistance.',
      'Examples of mechanisms to understand conceptually include drug inactivation, alteration of the antimicrobial target, reduced entry, active efflux and bypass of an inhibited pathway. The relevance differs by organism and medicine.',
      'Antimicrobial susceptibility testing is performed by a laboratory using validated methods. Results must be interpreted by appropriately trained staff alongside the clinical context and current guidance.',
      'Nursing contributions include supporting infection prevention, specimen processes as trained and authorised, appropriate antimicrobial use, adherence support, patient education, observation and timely escalation, and stewardship activities under local policy.',
      'Do not pressure a prescriber for antibiotics, share leftover medicines, stop or change a prescribed antimicrobial without authorised advice, or treat this overview as a regimen guide.'
    ], caution: 'The guide specifies the topics but does not provide a complete current Zimbabwean AMR action plan or laboratory interpretation standard in this course section. The clinical reviewer must validate these against current national guidance.', source: 'MoHCC RGN Teaching Guide (2023), p.130.' },
    { id: 'pharm-antimicrobial-classes', title: '12. Antibacterial, antifungal and antiparasitic groups', guidePages: [130, 131], summary: 'The guide lists antibiotic classes, antifungals and antiparasitic groups for study.', keyPoints: [
      'Antibacterial classes named in the guide: penicillins, tetracyclines, aminoglycosides, sulphonamides, macrolides, cephalosporins, quinolones, chloramphenicol, anti-tuberculous medicines, clindamycin, metronidazole and nitrofurans.',
      'For antifungals, the guide asks for mechanisms of action, mechanisms of resistance in fungi, strategies for combating fungal resistance and classes of antifungal agents.',
      'For antiparasitic medicines, the guide asks for mechanisms of action and resistance, strategies for combating parasite resistance, and classes including antihelminthics and antischistosomiasis medicines.',
      'The guide separately includes vaccines/immunisation and asks students to consider the use of vaccines in preventing AMR.',
      'This module does not state specific drug choices, doses, combinations, durations or treatment pathways. Those must be studied from current approved Zimbabwean guidelines and reviewed references.'
    ], source: 'MoHCC RGN Teaching Guide (2023), pp.130–131.' },
    { id: 'pharm-art', title: '13. Antiretroviral drugs and HIV drug resistance', guidePages: [130, 131], summary: 'The guide includes principles of ART in Zimbabwe, recommended ART in Zimbabwe, points of action for ARVs, drug classes, HIV resistance mechanisms and strategies to combat resistance.', keyPoints: [
      'The guide requires study of principles of antiretroviral therapy (ART) in Zimbabwe and the recommended ART in Zimbabwe. Regimens change as national guidance is updated; this draft deliberately does not reproduce a regimen or dose.',
      'The classes named in the guide include nucleoside reverse transcriptase inhibitors (NRTIs), nucleotide reverse transcriptase inhibitors (the guide repeats the NRTI abbreviation), non-nucleoside reverse transcriptase inhibitors (NNRTIs) and protease inhibitors (PIs).',
      'The guide also asks students to learn the points of action for ARVs, mechanisms of HIV resistance and local, regional and global strategies for combating HIV resistance.',
      'HIV drug resistance can reduce the activity of one or more antiretroviral medicines. Selection and spread of resistant virus are important reasons for appropriate ART use, adherence support, viral-load monitoring and expert management under current national guidance.',
      'The guide’s objective includes explaining drug interactions in people with HIV/AIDS. Interaction review must consider the complete regimen and other medicines and be undertaken using a current authorised reference.',
      'Do not initiate, stop, substitute, combine or adjust antiretroviral medicines on the basis of this study note. Refer to the current Zimbabwean ART guidelines and authorised clinical team.'
    ], caution: 'The MoHCC guide cites older EDLIZ and ART references in its bibliography. Current regimen details must be checked against the latest authorised national guidance before any regimen content is added.', source: 'MoHCC RGN Teaching Guide (2023), pp.127, 130–131, 134.' },
    { id: 'pharm-assessment-revision', title: '14. Revision framework and course assessment', guidePages: [134], summary: 'The guide lists lecture/discussion and group work/presentation, and identifies the course assessment formats.', keyPoints: [
      'The guide lists lecture/discussion and group work/presentation as teaching methods.',
      'The teaching aids include chalk and chalk board, real objects, drug charts, pamphlets and computer/LCD projector.',
      'The listed assessment formats include essays, short notes, multiple-choice questions, true/false, short notes and short questions; the course contributes to Paper III as stated in the guide.',
      'Useful revision practice is to explain a concept, compare related terms, organise a medicine class using the source’s headings, and identify where current local guidance is required.',
      'No formal examination items or answer keys are included in this unverified module.'
    ], source: 'MoHCC RGN Teaching Guide (2023), p.134.' }
  ],
  itemBank: { mcqs: [], shortNotes: [], essays: [], status: 'not-created' },
  releaseGate: { academicReviewed: false, clinicalReviewed: false, protocolVerified: false, formalAssessmentApproved: false }
};
