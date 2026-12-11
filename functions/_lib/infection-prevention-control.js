// Student-facing IPC learning draft based on the MoHCC RGN Teaching Guide (October 2023), pp.135–138.
// Explanatory prose is original study support; no facility-specific procedures are reproduced or invented.
export default {
  courseId: 'infection-prevention-control',
  title: 'Infection Prevention and Control',
  status: 'student-learning-draft-unverified',
  sourceBasis: [{ title: 'MoHCC Registered General Nurse Teaching Guide, October 2023', pages: '135–138', role: 'Course description, objectives, topic sequence and teaching-hour allocations' }],
  review: { academicReviewed: false, clinicalReviewed: false, protocolVerified: false, releaseApproved: false, studentFeedbackMode: 'tutor-mediated; in-app submission not yet implemented' },
  studentNotice: 'LEARNING DRAFT — NOT YET VERIFIED. Available during development for study, testing and student feedback. It is not a clinical instruction, facility IPC policy, competency sign-off or substitute for supervised practice. Do not use it to direct patient care. Follow current authorised Zimbabwean IPC guidance, facility policy, exposure-management procedures and tutor direction. Do not enter identifiable patient information.',
  sections: [
    { id: 'ipc-terms', title: '1. Definitions and key terms', guidePages: [136], summary: 'The guide begins with key terms used in infection prevention and control.', keyPoints: [
      'Infection: the entry and multiplication of an infectious agent in a host; infection may or may not produce recognisable illness.',
      'Infection control: organised measures intended to prevent or limit the spread of infection.',
      'Healthcare-associated infection: an infection associated with receiving care in a healthcare setting that was not present or incubating at the time care began. The precise surveillance definition depends on the applicable national or facility standard.',
      'Asepsis: the state or practice of preventing contamination by disease-causing microorganisms.',
      'Surgical asepsis: practices intended to maintain a sterile field and prevent microbial contamination during procedures requiring sterility.',
      'Personal protective equipment (PPE): equipment worn to reduce exposure to hazards, including infectious material.',
      'Hand hygiene: cleaning hands using an appropriate handwashing or hand-rub method.',
      'Cough etiquette: measures that reduce dispersal of respiratory secretions when coughing or sneezing.',
      'Triage: a structured process for prioritising people according to urgency of need.',
      'Standard precautions: baseline infection-prevention practices applied to care of all patients, according to the current IPC standard.',
      'Mechanical ventilation: support of breathing using a mechanical device; the guide includes the term in its IPC definitions.'
    ], source: 'MoHCC RGN Teaching Guide (2023), pp.135–136. Short explanations are original study prose.' },
    { id: 'ipc-importance', title: '2. Importance of infection prevention', guidePages: [136], summary: 'The guide identifies protection of patients and health workers and reduction of healthcare-associated infection and associated resource use.', keyPoints: [
      'IPC aims to protect patients, clients, visitors and health workers from avoidable exposure to infectious hazards.',
      'The guide links reducing healthcare-associated infections with shorter hospital stays and reduced need for antibiotic therapy and other interventions, including laboratory investigations.',
      'Effective IPC contributes to safer care, continuity of services and more responsible use of healthcare resources.',
      'IPC is a shared responsibility: individual practice must be supported by organisational policies, staffing, supplies, infrastructure, training and monitoring.'
    ], source: 'MoHCC RGN Teaching Guide (2023), p.136.' },
    { id: 'ipc-programme', title: '3. IPC programme, focal person and quality cycle', guidePages: [136, 137], summary: 'The guide allocates time to the main functions of an IPC programme, the IPC focal person, the IPC quality cycle and committee structures.', keyPoints: [
      'An IPC programme provides an organised framework for planning, implementing, supporting and monitoring infection-prevention work in a health facility.',
      'The guide separately identifies programme functions, the role of the IPC focal person, the IPC quality cycle, and essential IPC structures and committee members as learning topics.',
      'An IPC committee or team supports coordination across clinical and operational areas. Its membership and authority should follow the applicable national policy and facility terms of reference.',
      'The IPC focal person supports implementation and coordination within the role assigned by the facility; the exact duties must be taken from the current IPC policy and local role description.',
      'A quality cycle is a repeating approach to identifying gaps, planning improvement, implementing actions, checking results and refining practice. The guide names the cycle but does not print a detailed cycle diagram in this course outline.'
    ], caution: 'The teaching guide does not define a complete national IPC committee organogram, focal-person job description or detailed quality-cycle tool. Do not treat this summary as a substitute for the current IPC policy.', source: 'MoHCC RGN Teaching Guide (2023), p.137.' },
    { id: 'ipc-hai-chain', title: '4. Healthcare-associated infections and infection-control practices', guidePages: [137], summary: 'The guide includes healthcare-associated infections and infection-control practices, with emphasis on breaking the chain of infection.', keyPoints: [
      'Healthcare-associated infections are a patient-safety concern and may arise in connection with healthcare delivery.',
      'The guide identifies three fundamental elements in infection-control practice: education of patients; implementation of best practices; and administrative provision of financial, human, material and structural support.',
      'The best-practice elements specifically listed are an infection-control policy, an infection-control committee or team, use of standard precautions and an antibiotic policy.',
      'Breaking transmission requires attention to the infectious agent and the circumstances that allow it to move between sources, routes and susceptible people.',
      'IPC is not achieved by PPE alone. It depends on coordinated practices, environmental and engineering controls, safe workflows, education and organisational support.'
    ], source: 'MoHCC RGN Teaching Guide (2023), p.137.' },
    { id: 'ipc-standard-precautions', title: '5. Standard precautions and patient safety', guidePages: [137], summary: 'The guide allocates one hour to standard precautions and a separate 30 minutes to patient safety.', keyPoints: [
      'Standard precautions are the baseline practices used in patient care to reduce the risk of transmission from recognised and unrecognised sources of infection.',
      'The guide identifies standard precautions as a distinct course topic. The precise components, indications and implementation details must be learned from the current Zimbabwean IPC policy and training materials used by the school.',
      'Patient safety includes reducing preventable harm, recognising hazards, communicating concerns and following approved clinical and facility procedures.',
      'Apply the relevant precautions to the task and exposure risk; do not assume that a patient’s known diagnosis is the only determinant of precautions.'
    ], caution: 'The course outline does not enumerate the full standard-precaution checklist. This draft deliberately does not invent or replace the official list.', source: 'MoHCC RGN Teaching Guide (2023), p.137.' },
    { id: 'ipc-ppe', title: '6. Personal protective equipment', guidePages: [137], summary: 'The guide allocates one hour to PPE and includes it among the defined terms and measures for minimising infection.', keyPoints: [
      'PPE is selected to reduce exposure to the hazards anticipated in a task or care activity.',
      'Selection, donning, removal, disposal or reprocessing must follow the current national guidance, manufacturer instructions and facility procedure for the specific item and situation.',
      'PPE does not replace hand hygiene, environmental controls, safe equipment handling or other required IPC measures.',
      'The teaching guide does not provide a PPE selection matrix or a step-by-step donning and doffing sequence in this course outline.'
    ], caution: 'Use supervised demonstrations and the current facility-approved PPE procedure. This section is not a donning/doffing instruction.', source: 'MoHCC RGN Teaching Guide (2023), pp.136–137.' },
    { id: 'ipc-minimising-infection', title: '7. Measures to minimise infection in health facilities', guidePages: [137], summary: 'The guide allocates two and a half hours to a set of measures for minimising infection.', keyPoints: [
      'Traffic flow and patient flow: organise movement in ways that support safe care and reduce avoidable exposure and crowding.',
      'Cleaning and decontamination of medical devices: use the approved process appropriate to the device, its intended use and the level of reprocessing required.',
      'Environmental cleaning: maintain the care environment using the facility-approved cleaning schedule, products and procedures.',
      'Linen management: handle, transport, process and store linen according to approved procedures that minimise contamination and exposure.',
      'Healthcare waste: segregate and dispose of waste using the current national and facility waste-management system.',
      'Hand hygiene: the guide explicitly lists hand washing, hand rub and hand scrub, and includes a demonstration. The correct method and indication depend on the activity and current IPC guidance.',
      'Triage and cough etiquette are included among the measures to minimise infection.',
      'Sputum specimen collection is listed as a topic; collection technique, container requirements, labelling, transport and precautions must come from the current authorised procedure.',
      'The guide includes minimising time spent at the health facility, appropriate PPE use, environmental controls and ventilation systems.',
      'The guide also lists prevention and care interventions for health workers, including HIV prevention and preventive therapy for HIV-positive workers. Eligibility and current recommendations must be taken from current occupational-health and national guidance.'
    ], caution: 'No chemical concentrations, contact times, device-reprocessing cycles, waste colour codes, specimen-collection steps or occupational-exposure regimens are supplied here. Use current approved Zimbabwean IPC and occupational-health documents.', source: 'MoHCC RGN Teaching Guide (2023), p.137.' },
    { id: 'ipc-risk-procedures-isolation', title: '8. Risk-prone procedures and isolation of patients', guidePages: [137], summary: 'The guide includes risk-prone procedures and their IPC prevention strategies, followed by isolation of patients.', keyPoints: [
      'A risk-prone procedure is an activity that may create increased opportunity for exposure or transmission and therefore requires specific risk assessment and prevention measures.',
      'The guide expects students to identify risk-prone procedures and relate each to appropriate IPC prevention strategies.',
      'Isolation is included as a separate course topic. The indication, type, room requirements, patient communication, PPE and duration must be determined from the current pathogen-specific guidance and facility policy.',
      'Respectful communication, dignity, psychological support and continuity of care remain important when a patient is isolated.'
    ], caution: 'The course outline does not name the procedures or provide isolation categories, durations or room specifications. Do not infer these details from this revision note.', source: 'MoHCC RGN Teaching Guide (2023), p.137.' },
    { id: 'ipc-risk-surveillance', title: '9. IPC risk assessment, management, surveillance and outbreaks', guidePages: [137, 138], summary: 'The final course topics are IPC risk assessment and management, and surveillance and outbreaks.', keyPoints: [
      'Risk assessment identifies hazards, considers who may be exposed and how, and informs proportionate prevention and control measures.',
      'Risk management involves selecting, implementing and reviewing controls in accordance with the facility IPC system and authorised guidance.',
      'Surveillance is the systematic collection, analysis, interpretation and communication of information used to monitor infection patterns and support prevention action.',
      'An outbreak is an occurrence of cases above what would normally be expected in a defined place, group or period; the applicable case definition and threshold must be determined by public-health authorities.',
      'Suspected clusters or outbreaks should be reported promptly through the designated facility and public-health channels. Follow the current outbreak-response plan rather than improvising control measures.',
      'Documentation, timely communication, appropriate sampling and coordinated response are important, but their operational details must come from current national and facility protocols.'
    ], caution: 'The guide names these topics but does not supply case definitions, notification thresholds, surveillance forms or outbreak-response algorithms in the course outline.', source: 'MoHCC RGN Teaching Guide (2023), pp.137–138.' }
  ],
  studyPrompts: [
    'Explain the importance of infection prevention for patients and health workers.',
    'Distinguish the role of an IPC programme, an IPC focal person and an IPC committee.',
    'Describe the three organisational elements the guide identifies as fundamental to infection-control practice.',
    'Explain why PPE does not replace other infection-prevention measures.',
    'List the measures to minimise infection that appear on page 137 of the teaching guide.',
    'Explain why risk-prone procedures, isolation, surveillance and outbreak management require current local protocols.'
  ],
  teachingGuideHours: { total: 14, topics: [
    { topic: 'Definitions of terms', hours: 0.5 }, { topic: 'Importance of infection prevention', hours: 1 },
    { topic: 'Main functions of an IPC programme', hours: 0.5 }, { topic: 'Role of IPC focal person', hours: 0.5 },
    { topic: 'IPC quality cycle', hours: 0.5 }, { topic: 'IPC structures and committee members', hours: 0.5 },
    { topic: 'Healthcare-associated infections', hours: 0.5 }, { topic: 'Infection-control practices', hours: 2 },
    { topic: 'Standard precautions', hours: 1 }, { topic: 'Patient safety', hours: 0.5 },
    { topic: 'Personal protective equipment', hours: 1 }, { topic: 'Measures to minimise infection', hours: 2.5 },
    { topic: 'Risk-prone procedures and prevention strategies', hours: 0.5 }, { topic: 'Isolation of patients', hours: 0.5 },
    { topic: 'IPC risk assessment and management', hours: 1 }, { topic: 'Surveillance and outbreaks', hours: 1 }
  ] },
  written: [],
  papers: [],
  coverage: { sourceStatus: 'teaching-guide-mapped', reviewStatus: 'not-started', contentStatus: 'student-learning-draft-available-pending-human-review', note: 'This is a student-accessible unverified learning draft. No exam items or facility-specific procedures have been created. Academic review, clinical review, protocol verification and explicit release approval are required before formal assessment or clinical reliance.' }
};
