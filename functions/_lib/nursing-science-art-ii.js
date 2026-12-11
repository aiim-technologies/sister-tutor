// Student-facing Nursing Sciences and Art learning draft.
// Course outline and practical-learning scope follow the MoHCC RGN Teaching Guide (October 2023), pp.142–148.
// Explanatory prose is original; detailed clinical procedures are deliberately not reconstructed from an outline.
export default {
  courseId: 'nursing-science-art-ii',
  title: 'Nursing Sciences and Art',
  status: 'student-learning-draft-unverified',
  sourceBasis: [
    { title: 'MoHCC Registered General Nurse Teaching Guide, October 2023', pages: '142–148', role: 'Course description, objectives, topic scope, teaching hours, practical attachment requirements and references' },
    { title: 'Potter and Perry, Fundamentals of Nursing (2006)', pages: 'Guide bibliography, p.148', role: 'Prescribed reference; complete text not supplied for this stage' },
    { title: 'Vlok, Manual of Nursing Practice, Volumes I and II (2006)', pages: 'Guide bibliography, p.148', role: 'Prescribed reference; complete text not supplied for this stage' },
    { title: 'EDLIZ 2025', pages: '531–537', role: 'Current Zimbabwean reference context for use of blood and blood products and intravenous fluid replacement; not a substitute for blood-service or facility procedures' }
  ],
  review: { academicReviewed: false, clinicalReviewed: false, protocolVerified: false, studentFeedbackMode: 'tutor-mediated; in-app submission not yet implemented', releaseApproved: false },
  studentNotice: 'LEARNING DRAFT — NOT YET VERIFIED. Available during development for study, testing and student feedback. It is not a clinical instruction, procedural checklist, competency sign-off or substitute for supervised practice. Do not use it to guide patient care or perform invasive procedures. Follow current authorised Zimbabwean protocols, blood-service requirements, facility policy and tutor direction. Do not enter identifiable patient information.',
  teachingGuideHours: {
    total: 70,
    note: 'The course section states 70 total hours. The guide lists individual classroom, ward-practice, return-demonstration, tutorial and family-planning/VMMC allocations across pp.143–147; the entries are reproduced as a topic map rather than silently reconciled into a new timetable.',
    topics: [
      { topic: 'Key terms, lotions and preparation for aseptic technique', hours: '30 min + 30 min + 1 hour' },
      { topic: 'Dressings and simple dressing return demonstration', hours: '30 min + 2 hours + 2 hours' },
      { topic: 'Bandaging and return demonstration', hours: '1 hour + 2 hours' },
      { topic: 'Suturing, suture removal and clip removal', hours: 'As itemised on pp.143–144' },
      { topic: 'Drains and sinus irrigation/packing', hours: 'As itemised on p.144' },
      { topic: 'Drug administration and return demonstration', hours: '4 hours + 2 hours' },
      { topic: 'Intravenous fluids and ward return demonstration', hours: '3 hours + 2 hours' },
      { topic: 'Blood transfusion', hours: '4 hours' },
      { topic: 'Catheterisation and return demonstration', hours: '2 hours + 2 hours' },
      { topic: 'Operating theatre technique', hours: '6 hours' },
      { topic: 'Aseptic technique tutorial', hours: '2 hours' },
      { topic: 'Family planning and VMMC practical teaching', hours: 'See individual entries on pp.145–147' }
    ]
  },
  sections: [
    {
      id: 'nsa-course-orientation', title: '1. Course purpose, prerequisites and learning outcomes', guidePages: [142],
      summary: 'The guide describes this 70-hour Year I Block II course as preparation for rendering quality nursing care, performing aseptic technique and drug administration. It lists prerequisites spanning anatomy and physiology, Nursing Foundation I and II, biochemistry, biophysics, nutrition, hygiene, communication, microbiology and parasitology, infection control and first aid.',
      keyPoints: [
        'The course objectives include defining its key terms; describing lotions used for aseptic procedures; preparing the environment, patient, equipment and nurse; explaining dressings; and developing practical skills in dressing, bandaging, suturing, suture and clip removal, drain care, sinus irrigation and packing.',
        'The remaining objectives cover drug administration, intravenous fluids and their management, blood administration and transfusion care, catheterisation and catheter care.',
        'The guide expects practical learning and return demonstrations. Reading a revision module cannot establish that a learner is competent to perform a procedure.'
      ],
      studyPrompts: ['Name the prerequisites listed by the guide.', 'Distinguish a knowledge objective from a practical skill objective.', 'Why must return demonstration and supervised assessment accompany written revision?'],
      source: 'MoHCC RGN Teaching Guide (2023), p.142.'
    },
    {
      id: 'nsa-asepsis', title: '2. Aseptic technique: terminology, lotions and preparation', guidePages: [142, 143],
      summary: 'The guide introduces septic, asepsis, sterility, contamination and scrubbing; it also asks students to describe lotions and their properties and uses. One hour is allocated to general preparation before aseptic techniques, considering the environment, patient, equipment and nurse.',
      keyPoints: [
        'Sepsis/septic relates to infection or the presence of pathogenic microorganisms; asepsis describes the absence of disease-causing contamination in the context being considered.',
        'Sterility means freedom from viable microorganisms. Contamination is the introduction or presence of unwanted microorganisms or material on a person, surface, item or field.',
        'Scrubbing is a preparation activity named in the course. The guide does not provide a complete scrub sequence, duration or validated technique in this section.',
        'Preparation is broader than arranging equipment: the guide explicitly names the environment, patient, equipment and nurse as areas to consider.',
        'The guide names lotions but does not enumerate their types, formulations, concentrations or indications in the course outline. Do not infer or prescribe a lotion from this revision note.'
      ],
      caution: 'No antiseptic selection, concentration, contact time, sterile-field method, hand-scrub sequence or reprocessing protocol is supplied here. Confirm these details using current authorised Zimbabwean IPC guidance and local policy, then practise under supervision.',
      studyPrompts: ['Define asepsis, sterility and contamination.', 'Discuss preparation of the environment, patient, equipment and nurse before an aseptic procedure.', 'Why is it unsafe to assume that every lotion is suitable for every procedure?'],
      source: 'MoHCC RGN Teaching Guide (2023), pp.142–143; IPC terminology should be checked against current institutional guidance.'
    },
    {
      id: 'nsa-dressings-bandaging', title: '3. Dressings and bandaging', guidePages: [143],
      summary: 'The guide allocates time to reasons for dressings, simple dressing preparation and procedure, ward return demonstration, bandaging rules, procedure and return demonstration.',
      keyPoints: [
        'A dressing is used in wound care to protect the wound and support the planned management of the wound. The reason for a dressing should be linked to the patient’s condition and the authorised care plan.',
        'The course outline asks students to prepare equipment and the patient before a simple dressing and to demonstrate the procedure in ward practice.',
        'Bandaging is included as a separate skill. The guide specifically requires learners to review rules of bandaging and demonstrate the skill.',
        'For study, be able to explain the purpose of the dressing or bandage, identify the required preparation areas, describe what should be documented, and recognise when findings need escalation to the supervising clinician.'
      ],
      caution: 'The guide outline does not specify wound cleansing solutions, dressing selection, wound classification, bandage tension, wrapping sequence, frequency of dressing changes or escalation thresholds. These must come from current wound-care/IPC guidance and supervised skills teaching, not be improvised from this summary.',
      studyPrompts: ['List reasons for doing dressings as taught in your practical class.', 'What preparation should be considered for the patient and equipment?', 'What problems can arise if a bandage is applied incorrectly? Discuss using your tutor-approved skills notes.'],
      source: 'MoHCC RGN Teaching Guide (2023), p.143.'
    },
    {
      id: 'nsa-sutures-drains-sinus', title: '4. Sutures, clips, drains and sinus irrigation/packing', guidePages: [143, 144],
      summary: 'The guide includes suture purpose, materials and techniques; preparation and return demonstration for suturing; suture and clip removal; drain definition, types, purpose, shortening and removal; and sinus irrigation and packing.',
      keyPoints: [
        'A suture is material used to approximate or secure tissues. The course asks students to know the purpose of suturing, types of suture material and types of suturing techniques.',
        'Suture removal and clip removal are listed as distinct practical skills, each requiring equipment, procedure knowledge and return demonstration.',
        'A drain is used to allow fluid or other material to leave a body site or surgical area. The course names drain types and purposes, then separately covers drain shortening and removal.',
        'The guide defines a sinus as a topic for study and lists equipment and procedure for sinus irrigation and packing, with return demonstration.',
        'The source distinguishes learning about a procedure from being assessed as able to perform it. Each invasive or wound-related skill requires an authorised indication, appropriate supervision and competency sign-off.'
      ],
      caution: 'No suture technique steps, removal timing, drain shortening/removal method, sinus irrigation solution, packing material, depth, frequency or contraindications are supplied in the guide outline. These details are intentionally not invented here.',
      studyPrompts: ['Explain the purpose of suturing and identify categories of suture material covered by your tutor.', 'Distinguish drain shortening from drain removal.', 'What assessment and documentation should be completed according to your current local procedure?'],
      source: 'MoHCC RGN Teaching Guide (2023), pp.143–144.'
    },
    {
      id: 'nsa-drug-administration', title: '5. Drug administration', guidePages: [144],
      summary: 'The guide includes the definition and rules of drug administration, ordering of drugs, routes and preparations, preparation for oral medicines, injections and other forms such as suppositories, documentation and return demonstration.',
      keyPoints: [
        'The course outline names oral administration, injections, reconstitution, intramuscular injection sites and other preparations such as suppositories.',
        'The nurse’s responsibilities include checking the authorised order, patient identity, medicine, formulation, route and timing; explaining the medicine; observing the patient; documenting administration or omission; and reporting concerns in accordance with current policy.',
        'A medicine should not be administered when the order, identity, medicine, dose, route, timing, allergy status or other essential safety information is unclear. Pause and seek clarification through the authorised clinical chain.',
        'The guide includes ordering and routes of administration as teaching topics. It does not grant prescribing authority or replace the nurse’s legal scope of practice.',
        'Reconstitution and injection-site selection require product-specific instructions, current infection-prevention technique, patient assessment and supervised competency. This module does not give mixing instructions or injection landmarks.'
      ],
      caution: 'Do not use this learning note to calculate or administer a medicine. Follow the current prescription, EDLIZ 2025, manufacturer information and facility medication policy. The correct route, formulation, dose and preparation are patient- and product-specific.',
      studyPrompts: ['Explain why the medicine order must be checked before administration.', 'Compare oral, injection and suppository routes at a conceptual level.', 'What information belongs in the medication administration record?', 'Why is reconstitution product-specific?'],
      source: 'MoHCC RGN Teaching Guide (2023), p.144; EDLIZ 2025 provides current medicine-specific guidance where applicable.'
    },
    {
      id: 'nsa-iv-fluids', title: '6. Intravenous fluids', guidePages: [144, 145],
      summary: 'The guide covers the definition, types and uses of intravenous fluids; preparation of equipment and patient; cannulation and monitoring; documentation and fluid balance; care of the patient on an infusion; calculation, labelling, regulation and complications; and ward return demonstration.',
      keyPoints: [
        'Intravenous fluid therapy delivers fluid directly into the venous circulation. The guide expects students to understand types and uses, preparation, monitoring, documentation and complications.',
        'Fluid balance records fluid intake and output and helps the care team assess a patient’s fluid status over time.',
        'Monitoring is not limited to observing the infusion container: the patient’s clinical condition and response require repeated assessment by appropriately trained staff.',
        'EDLIZ 2025 states that repeated clinical evaluation is necessary during IV fluid therapy and that formulae or biochemical estimates do not replace clinical evaluation.',
        'EDLIZ 2025 also advises that IV fluids should be used only when strictly necessary; unnecessary IV fluid use can be wasteful and dangerous. This is a general principle, not an individual treatment decision.'
      ],
      caution: 'No cannulation steps, fluid prescription, rate calculation formula, infusion rate, fluid choice or complication-management algorithm is provided here. Use the current authorised prescription and EDLIZ guidance, and practise only under direct supervision after competency training.',
      studyPrompts: ['Define fluid balance and explain why it is documented.', 'List the monitoring and documentation topics named by the guide.', 'Why does EDLIZ emphasise repeated clinical evaluation during IV fluid therapy?'],
      source: 'MoHCC RGN Teaching Guide (2023), pp.144–145; EDLIZ 2025, p.537.'
    },
    {
      id: 'nsa-transfusion', title: '7. Blood transfusion and care of the patient', guidePages: [145],
      summary: 'The guide covers blood transfusion, blood-product types and uses, preparation of equipment and patient, procedure, documentation, calculations, labelling, regulation, special observations and complications.',
      keyPoints: [
        'Blood and blood products are not interchangeable; the appropriate product depends on the clinical indication and the component required.',
        'EDLIZ 2025 emphasises avoiding transfusions wherever possible because blood products are scarce and costly and transfusion carries risks, including transfusion reactions and transfusion-transmitted infections.',
        'EDLIZ 2025 states that there are limited and specific indications for transfusion and that the appropriate blood fraction should be used for the specific defect.',
        'The guide expects nurses to understand preparation, documentation, patient observation and recognition of complications. The exact bedside checking and reaction-response procedure must be taken from current blood-service and facility protocols.',
        'Accurate identification, documentation, observation and prompt escalation are central safety themes for this topic.'
      ],
      caution: 'This is not a transfusion checklist. It does not specify compatibility checks, identity-verification steps, storage/transport limits, infusion rates, observation intervals or transfusion-reaction treatment. Follow current Zimbabwean blood-service guidance and facility policy exactly.',
      studyPrompts: ['Name the blood-product and patient-care topics listed in the guide.', 'Explain the reasons EDLIZ gives for avoiding unnecessary transfusion.', 'Why must the indication and product selection be confirmed by the authorised clinician?'],
      source: 'MoHCC RGN Teaching Guide (2023), p.145; EDLIZ 2025, pp.531–536.'
    },
    {
      id: 'nsa-catheterisation', title: '8. Catheterisation and catheter care', guidePages: [145],
      summary: 'The guide covers catheter definition, types, indications, preparation of equipment and patient, procedure, documentation, care of an indwelling catheter, return demonstration and complications.',
      keyPoints: [
        'A urinary catheter is a device used to drain urine from the bladder when clinically indicated. Catheterisation is an invasive procedure and should not be performed without appropriate training, authorisation and supervision.',
        'The guide asks students to distinguish catheter types and indications and to understand patient/equipment preparation, documentation, ongoing catheter care and complications.',
        'The need for a catheter should be reviewed by the responsible clinical team. Avoid treating catheterisation as routine when a less invasive option is appropriate.',
        'Documentation should follow local policy and accurately record the indication, relevant assessment, procedure details, patient response and ongoing care as required by the approved form.'
      ],
      caution: 'The guide outline does not specify catheter insertion technique, catheter size, balloon volume, lubricant, aseptic steps, maintenance bundle, specimen collection method or removal criteria. Use current Zimbabwean IPC and urinary-catheter guidance.',
      studyPrompts: ['Compare the catheter types taught in your skills class.', 'List the preparation and documentation topics named by the guide.', 'Discuss complications of an indwelling catheter using tutor-approved material.'],
      source: 'MoHCC RGN Teaching Guide (2023), p.145.'
    },
    {
      id: 'nsa-theatre-aseptic-tutorial', title: '9. Operating theatre technique and aseptic tutorial', guidePages: [145],
      summary: 'The course includes six hours of operating theatre technique: theatre attire, scrubbing, preparation of operating theatre rooms, infection prevention and control, and care of the patient before and after operation. A separate two-hour aseptic technique tutorial uses assessment and follow-up forms.',
      keyPoints: [
        'The guide places theatre attire, scrubbing and room preparation within the operating-theatre topic.',
        'Infection prevention and control is a stated part of theatre preparation and patient care.',
        'The pre- and post-operative care topics should be integrated with the relevant surgical nursing teaching and current theatre policy.',
        'The aseptic technique tutorial includes an assessment form and a follow-up form, indicating that learning and follow-up are documented.'
      ],
      caution: 'The outline does not supply theatre attire specifications, surgical hand preparation sequence, room-cleaning method, sterilisation cycle or theatre traffic rules. Do not infer these operational details; follow current theatre and IPC protocols.',
      studyPrompts: ['List the five theatre-technique areas in the guide.', 'What is the purpose of an assessment form and follow-up form in a skills tutorial?', 'How does theatre IPC support patient safety?'],
      source: 'MoHCC RGN Teaching Guide (2023), p.145.'
    },
    {
      id: 'nsa-family-planning', title: '10. Family planning practical learning', guidePages: [145, 146],
      summary: 'The guide includes implant (Jadelle) teaching, method-specific counselling and infection prevention, theoretical input and model demonstration of insertion/removal; IUCD teaching on genital hygiene, infection prevention, counselling, theory and model demonstration; and HIV/AIDS-related VMMC practical work.',
      keyPoints: [
        'For implants, the guide lists management of Jadelle and implant side effects, method-specific counselling, infection prevention in insertion, theoretical input, video and model demonstrations.',
        'For IUCDs, the guide lists female genital hygiene, infection prevention in IUCD service provision, counselling and education, procedure theory, video and model demonstration of insertion and removal.',
        'The VMMC section includes male circumcision procedures, standard male circumcision in Zimbabwe, adverse-event outcomes and management, post-operative care and follow-up, and the Shang ring device method.',
        'Counselling, informed choice, infection prevention, recognition of adverse events and follow-up are explicit teaching themes. Method eligibility and clinical decisions must follow current authorised family-planning guidance.'
      ],
      caution: 'No implant or IUCD insertion/removal steps, VMMC operative steps, eligibility criteria, adverse-event algorithms or contraceptive prescribing instructions are reconstructed here. These require current national guidance, trained providers, approved models and supervised competency assessment.',
      studyPrompts: ['Compare the learning areas listed for implants and IUCDs.', 'Why are counselling and infection prevention included in method-specific training?', 'What VMMC follow-up and adverse-event topics does the guide name?'],
      source: 'MoHCC RGN Teaching Guide (2023), pp.145–147.'
    },
    {
      id: 'nsa-attachment-logbook', title: '11. Practical attachment and logbook requirements', guidePages: [146, 147],
      summary: 'The guide lists practical attachment logbook requirements for implants, IUCD and VMMC. These are learning and supervised practice records, not permissions to perform procedures independently.',
      keyPoints: [
        'Implants: initiation on implants; five Jadelle insertions; three Implanon NXT insertions; and three removals (implant or Jadelle).',
        'IUCD: eleven IUCD insertions and two IUCD removals.',
        'VMMC: ten VMMC procedures, ten counselling sessions and ten group education sessions.',
        'The guide also lists practical work on HIV/AIDS, without specifying a numerical logbook target in the displayed section.',
        'Logbook entries must reflect genuine supervised learning, be completed according to school rules and be verified by the authorised supervisor. A count alone does not establish competence.'
      ],
      caution: 'Do not fabricate logbook entries, signatures or clinical experience. The app does not record or certify these procedures and cannot replace school placement documentation or formal competency assessment.',
      studyPrompts: ['State the exact logbook counts listed for implants, IUCD and VMMC.', 'Why must logbook entries be verified by an authorised supervisor?', 'Explain why a procedure count is not the same as demonstrated competence.'],
      source: 'MoHCC RGN Teaching Guide (2023), pp.146–147.'
    },
    {
      id: 'nsa-reference-limits', title: '12. Prescribed references and source limitations', guidePages: [148],
      summary: 'The guide lists Potter and Perry (2006), Fundamentals of Nursing, and Vlok (2006), Manual of Nursing Practice, Volumes I and II. EDLIZ 2025 adds current Zimbabwean medicine and blood-product context for the relevant topics.',
      keyPoints: [
        'The two nursing-practice books are recorded as prescribed references in the Teaching Guide. Their complete texts were not supplied for this engineering stage, so this module does not claim to reproduce or summarise their full chapters.',
        'EDLIZ 2025 is used for its published guidance on blood and blood products and intravenous fluid replacement, not as a complete manual of nursing procedures.',
        'Where the Teaching Guide lists a practical procedure without a detailed method, this draft preserves the topic and prompts supervised study rather than inventing a procedure.',
        'The reviewer should compare the draft with the school-held editions of Potter and Perry and Vlok, and check every practical procedure against current authorised Zimbabwean standards.'
      ],
      source: 'MoHCC RGN Teaching Guide (2023), p.148; EDLIZ 2025, pp.531–537.'
    }
  ],
  written: [],
  papers: []
};
