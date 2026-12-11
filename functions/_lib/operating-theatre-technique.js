// Student-facing Operating Theatre Technique learning draft.
// Scope follows the MoHCC RGN Teaching Guide (October 2023), pp.149–150.
// EDLIZ 2025 is used only for its stated peri-operative/anaesthetic safety principles.
// No procedural sequence or recovery-care algorithm is reconstructed from a course outline.
export default {
  courseId: 'operating-theatre-technique',
  title: 'Operating Theatre Technique',
  status: 'student-learning-draft-unverified',
  sourceBasis: [
    { title: 'MoHCC Registered General Nurse Teaching Guide, October 2023', pages: '149–150', role: 'Course description, objectives, seven-hour topic allocation, evaluation and prescribed references' },
    { title: 'Phillips N (2004), Beery & Kohn’s Operating Room Technique, 10th Edition', pages: 'Guide bibliography, p.150', role: 'Prescribed reference; complete text not supplied for this stage' },
    { title: 'Rothrock JC (2003), Alexander’s Care of the Patient in Surgery, 12th Edition', pages: 'Guide bibliography, p.150', role: 'Prescribed reference; complete text not supplied for this stage' },
    { title: 'EDLIZ 2025', pages: '569', role: 'General anaesthetic and peri-operative principles: pre-operative assessment, equipment readiness, identity/procedure confirmation, surgical checklist, anaesthetic staffing, records and recovery-room handover; not a theatre skills manual' }
  ],
  review: { academicReviewed: false, clinicalReviewed: false, protocolVerified: false, studentFeedbackMode: 'tutor-mediated; in-app submission not yet implemented', releaseApproved: false },
  studentNotice: 'LEARNING DRAFT — NOT YET VERIFIED. Available during development for study, testing and student feedback. It is a revision aid, not clinical instruction, a procedural checklist, a recovery-room observation chart or a competency sign-off. Do not use it to guide patient care or perform theatre/recovery duties. Follow current authorised Zimbabwean theatre, anaesthetic and IPC protocols, facility policy and tutor direction. Clinical care must be supervised by appropriately authorised staff. Do not enter identifiable patient information.',
  teachingGuideHours: {
    total: 7,
    topics: [
      { topic: 'Introduction and definitions', hours: '30 minutes' },
      { topic: 'Theatre design and layout; personnel', hours: '30 minutes' },
      { topic: 'Roles: runner, scrub nurse and anaesthetist assistant', hours: '1 hour' },
      { topic: 'Infection-control methods in theatre', hours: '1 hour' },
      { topic: 'Care of specimens in theatre', hours: '1 hour' },
      { topic: 'Instruments and sutures used for different surgical procedures', hours: '1 hour' },
      { topic: 'Medico-legal hazards in theatre', hours: '1 hour' },
      { topic: 'Duties of a nurse in the recovery room', hours: '1 hour' }
    ],
    note: 'The eight allocations add to the stated seven hours. The course section lists these durations separately; this module preserves them without adding teaching time.'
  },
  sections: [
    {
      id: 'ott-orientation', title: '1. Course purpose, prerequisites and key terms', guidePages: [149, 150],
      summary: 'The guide describes Operating Theatre Technique as a seven-hour Year I Block II course intended to develop the knowledge, skills and attitudes required in pre-operative, intra-operative and post-operative care. It lists anatomy and physiology, health assessment, microbiology and parasitology, infection control, hygiene, sociology and psychology, and Nursing Science and Art as prerequisite knowledge.',
      keyPoints: [
        'General terminology aid (not a definition quoted from the guide): perioperative refers to the period and care associated with an operation, including pre-operative, intra-operative and post-operative phases.',
        'General terminology aid (not a definition quoted from the guide): asepsis refers to practices and conditions intended to prevent contamination by microorganisms.',
        'General terminology aid (not a definition quoted from the guide): disinfection reduces or eliminates microorganisms on inanimate objects; the required level depends on the method and standard used.',
        'General terminology aid (not a definition quoted from the guide): sterilization is a validated process intended to render an item free of viable microorganisms, including resistant microbial forms.',
        'The guide names these four terms but does not define them. The brief terminology aids above are general explanatory notes and must be checked against current Zimbabwean IPC definitions; the guide does not specify disinfection agents, sterilization methods, parameters or validation procedures.'
      ],
      caution: 'Use the current Zimbabwean IPC and sterile-services definitions and standards taught by the institution where terminology or operational requirements differ. No disinfection concentration, contact time or sterilisation cycle is provided here.',
      studyPrompts: ['Define perioperative, asepsis, disinfection and sterilization.', 'Name the three perioperative phases.', 'List the prerequisite subjects stated in the guide.'],
      source: 'MoHCC RGN Teaching Guide (2023), p.149; terminology section also appears on p.150.'
    },
    {
      id: 'ott-theatre-layout', title: '2. Theatre design, layout and personnel', guidePages: [149, 150],
      summary: 'The course objective asks students to describe theatre design and layout. The one-hour outline allocates 30 minutes to theatre design/layout and personnel, followed by a separate hour on the named personnel roles.',
      keyPoints: [
        'A theatre layout should be understood in relation to safe, coordinated surgical care, the people working in the environment, and the movement and availability of equipment and materials.',
        'The guide explicitly includes personnel as part of the design/layout topic and separately identifies the runner, scrub nurse and anaesthetist assistant for role study.',
        'The course outline does not provide a room plan, dimensions, zoning scheme, traffic-flow map, attire specification or a local staffing establishment. These details must be taught from the current facility/theatre standard.'
      ],
      caution: 'Do not use this overview to decide theatre zoning, restricted-area access, attire, traffic routes, room pressure/ventilation requirements or equipment placement. Follow current authorised theatre and IPC standards.',
      studyPrompts: ['Explain why theatre layout and personnel arrangements matter to coordinated care.', 'Which three roles are specifically named in the course objectives?', 'What local documents would you consult to learn the actual theatre layout and access rules?'],
      source: 'MoHCC RGN Teaching Guide (2023), pp.149–150.'
    },
    {
      id: 'ott-personnel-roles', title: '3. Roles of theatre personnel', guidePages: [149, 150],
      summary: 'The guide requires students to outline the roles of the runner, scrub nurse and assistant anaesthetist (called “anaesthetist assistant” in the detailed content). EDLIZ 2025 separately states that an adequately trained anaesthetic assistant should be present in the operating theatre and that the anaesthetist should remain present throughout the anaesthetic.',
      keyPoints: [
        'Runner: a named theatre-team role included in the guide. The exact task list, authority and local boundaries are not detailed in the course outline and must be learned from the facility’s approved role description.',
        'Scrub nurse: a named theatre-team role included in the guide. The guide expects students to outline the role but does not specify scrub preparation, sterile-field management or instrument-passing steps in this section.',
        'Assistant anaesthetist: the course objective uses this wording; the detailed topic uses “anaesthetist assistant”. EDLIZ emphasises adequate training and presence of an anaesthetic assistant, and the presence of the anaesthetist throughout the anaesthetic.',
        'Team members work within their competence, assigned responsibilities and professional scope. The guide does not authorise students to undertake independent theatre or anaesthetic duties.'
      ],
      caution: 'The local job descriptions, scope of practice, supervision arrangements and emergency responsibilities must be confirmed by the theatre manager/educator and current Zimbabwean standards. No scrub sequence, anaesthetic procedure or emergency response role is invented here.',
      studyPrompts: ['Outline the three roles named in the guide using your tutor-approved role descriptions.', 'Why does EDLIZ emphasise a trained anaesthetic assistant?', 'Distinguish the role of the anaesthetic assistant from the responsibility of the anaesthetist.'],
      source: 'MoHCC RGN Teaching Guide (2023), pp.149–150; EDLIZ 2025, p.569.'
    },
    {
      id: 'ott-infection-control', title: '4. Infection prevention and control in theatre', guidePages: [150],
      summary: 'The course allocates one hour to infection-control methods in theatre. This topic connects with the Block II Infection Prevention and Control module, but the Operating Theatre Technique course outline does not enumerate a theatre-specific procedure set.',
      keyPoints: [
        'The purpose of infection prevention in the operating theatre is to reduce avoidable contamination and infection risk for patients and staff.',
        'The topic should be considered alongside asepsis, disinfection and sterilization, which are defined in the introductory section of this course.',
        'The learner should be able to explain why adherence to approved infection-control standards matters throughout pre-operative preparation, the operation and post-operative care.',
        'The guide names the topic but does not provide the operational steps or technical parameters for theatre cleaning, hand preparation, gowning, gloving, instrument reprocessing or environmental control.'
      ],
      caution: 'No hand-scrub sequence, antiseptic product/concentration, contact time, gowning/gloving method, sterilizer cycle, instrument-pack handling rule, environmental-cleaning protocol or theatre traffic procedure is supplied. Use current authorised Zimbabwean IPC and facility protocols.',
      studyPrompts: ['Explain the purpose of infection control in an operating theatre.', 'Relate asepsis, disinfection and sterilization to theatre infection prevention.', 'Identify which operational details must be learned from approved local protocols rather than this revision draft.'],
      source: 'MoHCC RGN Teaching Guide (2023), p.150; related IPC draft follows pp.135–138.'
    },
    {
      id: 'ott-specimens', title: '5. Care of specimens in theatre', guidePages: [150],
      summary: 'The guide identifies care of specimens in theatre as a one-hour topic and expects students to state how specimens are cared for. It does not provide a specimen-specific handling or transport procedure.',
      keyPoints: [
        'A specimen is material collected for examination or investigation. In theatre, the specimen topic is part of safe continuity between the surgical team and the diagnostic service.',
        'The learner should understand that correct identification, clear communication, complete documentation and transfer to the appropriate service are important safety themes to discuss with the tutor.',
        'The exact requirements depend on specimen type, investigation requested, laboratory requirements and current institutional policy. The source course outline does not name specimen categories or containers.'
      ],
      caution: 'No labelling sequence, label fields, container, preservative/fixative, fresh/frozen handling, chain-of-custody form, storage temperature, transport time or dispatch pathway is specified here. Do not handle or dispatch a patient specimen on the basis of this summary; follow the current laboratory and theatre SOP.',
      studyPrompts: ['What is meant by a specimen in the operating-theatre context?', 'Why are identification, communication and documentation important?', 'Which local laboratory instructions must be checked before a specimen is handled or sent?'],
      source: 'MoHCC RGN Teaching Guide (2023), p.150.'
    },
    {
      id: 'ott-instruments-sutures', title: '6. Instruments and sutures', guidePages: [150],
      summary: 'The guide allocates one hour to instruments and sutures used for different surgical procedures. The objective is to state the instruments and material used; the course outline does not include an instrument catalogue or procedure-specific selection table.',
      keyPoints: [
        'Surgical instruments are designed for particular functions during an operation. Students should learn the names, broad functions and procedure associations from the approved institutional instrument set and teaching demonstrations.',
        'Suture materials are used to approximate or secure tissues. Selection is influenced by the clinical purpose and tissue requirements and must follow the operating surgeon’s plan and local policy.',
        'Instrument and suture recognition is a knowledge objective; it does not confer competence to prepare, handle, pass or use instruments during an operation.',
        'The guide’s wording is broad (“different surgical procedures”) and does not enumerate procedures, instrument names, suture materials, sizes or selection criteria.'
      ],
      caution: 'No procedure-specific instrument list, suture type/size, needle choice, sterilisation status, instrument count method or instrument-passing sequence is invented. Review the actual sets and approved theatre teaching materials with a qualified tutor.',
      studyPrompts: ['Explain why instruments are grouped by function.', 'What is the purpose of suture material?', 'Prepare a tutor-verified table of instruments and sutures used in the procedures taught at your institution.'],
      source: 'MoHCC RGN Teaching Guide (2023), p.150.'
    },
    {
      id: 'ott-medico-legal', title: '7. Medico-legal hazards in theatre', guidePages: [150],
      summary: 'The guide asks students to describe medico-legal hazards that may be encountered in theatre. It does not provide a legal checklist or a list of statutory offences in this course section.',
      keyPoints: [
        'Medico-legal hazards are situations in which unsafe care, failure to follow professional duties, inadequate communication or poor records may expose a patient or practitioner to harm and legal/professional scrutiny.',
        'EDLIZ 2025 states that patient identity and the planned procedure should be confirmed before each case, recommends use of a surgical checklist, and requires pre-, intra- and post-operative records to be documented in the patient’s case file.',
        'These source statements support discussion of identity/procedure errors, inadequate preparation, failure to use required checks, poor documentation and unclear handover as safety concerns.',
        'Students should understand the importance of consent, confidentiality, accurate records, working within scope, speaking up about safety concerns and following institutional policy; exact legal duties must be checked against current Zimbabwean law and professional standards.'
      ],
      caution: 'This is not legal advice and does not state the complete Zimbabwean legal framework. Do not infer consent forms, witness rules, count policies, incident-reporting deadlines or mandatory reporting obligations from this summary; verify current requirements with the institution and authorised legal/professional guidance.',
      studyPrompts: ['Give examples of theatre situations that may create medico-legal risk.', 'What peri-operative checks and records does EDLIZ identify?', 'Why are consent, confidentiality and working within scope important?'],
      source: 'MoHCC RGN Teaching Guide (2023), p.150; EDLIZ 2025, p.569.'
    },
    {
      id: 'ott-recovery-room', title: '8. Duties of a nurse in the recovery room', guidePages: [150],
      summary: 'The guide allocates one hour to duties of a nurse in the recovery room. EDLIZ 2025 states that recovery-room management is the responsibility of the anaesthetist, requires continuous individual observation, and describes information to be transferred to recovery staff before they accept responsibility for care.',
      keyPoints: [
        'Recovery-room nursing takes place after an operation and anaesthetic. It is a continuation of peri-operative care and requires clear communication with the anaesthetic and surgical teams.',
        'EDLIZ states that the anaesthetist is responsible for recovery-room management and that continuous individual observation is required. This is an important role-boundary statement, not a replacement for local nursing duties or staffing policy.',
        'The EDLIZ handover information includes the patient’s name, type of anaesthetic, surgical procedure, condition including significant disease, airway or circulation problems, and detailed post-operative orders and analgesia.',
        'Recovery staff should be satisfied with the patient’s condition before accepting responsibility for care. The handover must be clear enough to support continuity and escalation through the authorised team.',
        'The course guide asks students to outline nursing duties but does not provide observation parameters, monitoring frequency, discharge criteria or escalation/resuscitation algorithms.'
      ],
      caution: 'No vital-sign thresholds, observation frequency, airway manoeuvres, oxygen settings, analgesic doses, discharge scoring, escalation triggers or resuscitation steps are provided. Follow current Zimbabwean anaesthetic standards, facility recovery-room protocol and direct instructions from the responsible anaesthetist.',
      studyPrompts: ['Summarise the handover information EDLIZ says should be transferred to recovery staff.', 'Who is responsible for management in the recovery room according to EDLIZ?', 'Why must recovery staff be satisfied with the patient’s condition before accepting responsibility?', 'Which clinical monitoring details must be learned from current local protocols?'],
      source: 'MoHCC RGN Teaching Guide (2023), p.150; EDLIZ 2025, p.569.'
    }
  ],
  written: [],
  papers: []
};
