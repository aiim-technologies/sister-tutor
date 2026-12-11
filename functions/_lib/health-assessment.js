// Student-facing Health Assessment learning draft based on the MoHCC RGN Teaching Guide (October 2023), pp.121-125.
// The guide's topic structure, time allocations and examination sequences are preserved. Explanatory study prose is original.
export default {
  courseId: 'health-assessment',
  title: 'Health Assessment',
  status: 'student-learning-draft-unverified',
  sourceBasis: [{ title: 'MoHCC Registered General Nurse Teaching Guide, October 2023', pages: '121–125', role: 'Course description, objectives, content, physical examination sequence and competence requirements' }],
  review: { academicReviewed: false, clinicalReviewed: false, studentFeedbackMode: 'tutor-mediated; in-app submission not yet implemented', releaseApproved: false },
  studentNotice: 'LEARNING DRAFT — NOT YET VERIFIED. Available during development for study, testing and student feedback. It is not a clinical instruction, competency sign-off or substitute for supervised practice. Do not use it to guide patient care. Follow current authorised Zimbabwean protocols, facility policy and tutor direction. Do not enter identifiable patient information.',
  sections: [
    { id: 'ha-purpose', title: '1. Definition, role and importance', guidePages: [122, 123],
      summary: 'The guide introduces health assessment, its role in nursing and its importance. The course description links history taking, systematic physical examination, communication, critical thinking, documentation and the nursing process.',
      keyPoints: [
        'Health assessment is the systematic collection and consideration of information about a person’s health, health history, current concerns, physical findings and relevant circumstances.',
        'In nursing, assessment helps the nurse understand the person’s needs, strengths, risks and responses to health or illness.',
        'Assessment supports identification of actual and potential problems, nursing diagnoses, care planning, implementation and evaluation.',
        'A useful assessment combines information reported by the person with relevant observations, examination findings, records and information from appropriate sources.',
        'Assessment is not a one-off event: findings may need to be reviewed when the person’s condition, concerns or care needs change.'
      ],
      source: 'MoHCC RGN Teaching Guide (2023), pp.121–123. These are original learning explanations of the stated course scope.'
    },
    { id: 'ha-ethics', title: '2. Ethical considerations and a holistic approach', guidePages: [122, 123],
      summary: 'The guide allocates one hour to ethical considerations, specifically patient rights and a holistic approach to patient assessment.',
      keyPoints: [
        'Respect the patient as a person and protect dignity, privacy and confidentiality throughout the assessment.',
        'Explain the purpose and nature of the assessment in language the person can understand, and seek consent in accordance with applicable law, professional standards and facility policy.',
        'Support the person’s right to ask questions, express preferences and participate in decisions about their care.',
        'Use respectful, non-judgemental communication and be attentive to language, culture, disability, age, gender-related needs and individual circumstances.',
        'A holistic approach considers physical, psychological, social, cultural and other relevant dimensions of the person’s experience rather than focusing only on a single symptom.',
        'Protect sensitive information and share it only with people who are appropriately involved in care, in line with confidentiality requirements.'
      ],
      caution: 'The guide names patient rights and holistic assessment but does not reproduce a complete legal consent or confidentiality protocol. Use the current Zimbabwean legal, professional and institutional requirements taught by your school.',
      source: 'MoHCC RGN Teaching Guide (2023), p.123.'
    },
    { id: 'ha-principles-interview', title: '3. General principles and interviewing techniques', guidePages: [122, 123],
      summary: 'The guide allocates one hour to general principles and interviewing techniques.',
      keyPoints: [
        'Prepare for the interview by considering privacy, the person’s comfort, communication needs and the purpose of the assessment.',
        'Introduce yourself and your role, establish rapport, explain the assessment and allow the person to describe their concerns.',
        'Use clear, respectful and appropriately paced questions. Begin with open questions where useful, then clarify details with focused questions.',
        'Listen without unnecessary interruption, observe verbal and non-verbal communication, and check that important information has been understood accurately.',
        'Avoid leading, judgemental or unnecessarily complex questions. Clarify unfamiliar terms rather than assuming their meaning.',
        'Summarise key information and give the person an opportunity to correct or add to it.'
      ],
      source: 'MoHCC RGN Teaching Guide (2023), p.123. Interviewing suggestions are original study support, not a verbatim protocol.'
    },
    { id: 'ha-equipment', title: '4. Equipment for health assessment', guidePages: [123],
      summary: 'The guide lists equipment for a health-assessment trolley and notes that the patient should be prepared psychologically and physically.',
      equipment: [
        'Diagnostic set; stethoscope; sphygmomanometer; patella hammer; tuning fork; spatulae; temperature tray; bathroom/detector scale; pen light.',
        'Sterile needles; sugar; sterile wool swabs; salt; methylated spirit; lemon.',
        'Dressing gown and clean linen; disposable gloves; speculum; lubricant; watch with second hand; Snellen’s chart; tape measure.'
      ],
      keyPoints: [
        'Select equipment according to the assessment being undertaken and the person’s needs.',
        'Check that equipment is available, clean, functional and appropriate for use under local infection-prevention and safety procedures.',
        'Prepare the person psychologically and physically, as specifically noted in the teaching guide. Explain what is being done, attend to comfort and privacy, and obtain consent as required.',
        'The guide’s list is a curriculum list; it does not itself provide cleaning, calibration, contraindication or procedure instructions for each item.'
      ],
      caution: 'Do not use needles, diagnostic instruments, specula or other equipment on a patient solely on the basis of this revision note. Practical use requires training, supervision, competency and current facility procedures.',
      source: 'MoHCC RGN Teaching Guide (2023), p.123.'
    },
    { id: 'ha-history', title: '5. Health history', guidePages: [124],
      summary: 'The guide allocates four hours to the health history and specifies the following areas.',
      keyPoints: [
        'Demographic data.',
        'Chief complaint.',
        'History of present illness.',
        'Past medical history.',
        'Past surgical history.',
        'Past obstetric history.',
        'Social history and personal history.',
        'Sexual history, including risk behaviour that may predispose to HIV/AIDS.',
        'Allergies.',
        'Dietary recall covering 24 hours.',
        'Family history, including a genogram.',
        'Review of systems.',
        'Psychological history.'
      ],
      studyPrompts: [
        'Explain why the chief complaint and history of the present illness are recorded separately.',
        'What information may be explored in a past medical history and a past surgical history?',
        'Why should sensitive topics such as sexual and psychological history be approached respectfully and confidentially?',
        'What information can a family genogram help to organise?'
      ],
      source: 'MoHCC RGN Teaching Guide (2023), p.124. The list follows the source order.'
    },
    { id: 'ha-examination-techniques', title: '6. Physical examination: techniques and sequence', guidePages: [124],
      summary: 'The guide names inspection, palpation, percussion and auscultation. It explicitly gives a different order for abdominal examination.',
      keyPoints: [
        'For the other systems, the sequence stated in the guide is: inspection → palpation → percussion → auscultation.',
        'For the abdomen, the guide specifies: inspection → auscultation → percussion → palpation.',
        'Do not silently apply the general sequence to the abdomen. The abdominal sequence is an explicit exception in the source.',
        'The guide then lists a systematic sequence beginning with general appearance and condition, followed by vital observations, and then examination of the named body systems.',
        'The guide’s sequence is a curriculum outline; it is not a complete step-by-step procedure for performing each examination.'
      ],
      sequence: {
        otherSystems: ['Inspection', 'Palpation', 'Percussion', 'Auscultation'],
        abdomen: ['Inspection', 'Auscultation', 'Percussion', 'Palpation']
      },
      caution: 'The order above is reproduced from the MoHCC teaching guide. Practical examination technique, indications, adaptations and safety precautions must be learned through supervised demonstration and current institutional guidance.',
      source: 'MoHCC RGN Teaching Guide (2023), p.124.'
    },
    { id: 'ha-systematic-sequence', title: '7. Systematic physical examination: body-system order', guidePages: [124],
      summary: 'The guide allocates four hours to physical examination and gives the following sequence and teaching-hour allocations.',
      sequence: [
        { item: 'General appearance and condition of patient', hours: null },
        { item: 'Vital observations: temperature, pulse, respiration, blood pressure, height and weight', hours: null },
        { item: 'Integumentary system', hours: 2 },
        { item: 'Head and neck and lymph nodes', hours: 1 },
        { item: 'Eyes and vision', hours: 2 },
        { item: 'Ears and hearing', hours: 2 },
        { item: 'Nose, smell and sinuses', hours: 1 },
        { item: 'Mouth and taste', hours: 1 },
        { item: 'Breast, axillae and lymph nodes (male and female)', hours: 1 },
        { item: 'Thorax and lungs', hours: 2 },
        { item: 'Heart', hours: 2 },
        { item: 'Abdomen', hours: 2 },
        { item: 'Genitalia — male and female', hours: 1 },
        { item: 'Rectum', hours: null },
        { item: 'Musculoskeletal system', hours: 2 },
        { item: 'Neurologic system and mental status', hours: 4 }
      ],
      keyPoints: [
        'The source notes that videos should be shown for all systems.',
        'The teaching-hour values shown are those printed beside the individual systems in the guide; they should not be assumed to be a complete reconciliation of the overall course allocation.',
        'The guide lists rectum without a separate time allocation in this sequence.'
      ],
      source: 'MoHCC RGN Teaching Guide (2023), p.124. Names, order and printed time allocations are retained.'
    },
    { id: 'ha-analysis-documentation', title: '8. Analyse, interpret and document findings', guidePages: [125],
      summary: 'The guide allocates 30 minutes to analysis and interpretation and 1½ hours to documentation.',
      keyPoints: [
        'Analyse and interpret assessment information to identify actual and potential problems of the patient, as stated in the guide.',
        'Distinguish the information collected from the interpretation made from that information. Avoid presenting an assumption as an observed fact.',
        'Documentation includes recording and reporting. Records should be clear, accurate, relevant, timely and respectful, following the approved clinical record and facility policy.',
        'Use only abbreviations accepted by the relevant institution and professional requirements. The guide assigns internationally recognised abbreviations as homework but does not provide a list on this page.',
        'Never include patient-identifiable information in revision-platform feedback or public learning examples.'
      ],
      source: 'MoHCC RGN Teaching Guide (2023), p.125. General documentation principles are original study support; follow local approved record standards.'
    },
    { id: 'ha-care-plan-competence', title: '9. Nursing care plan and course competence', guidePages: [125],
      summary: 'The guide allocates one hour to writing a nursing care plan and identifies minimum exposure to four patients as a competence requirement.',
      keyPoints: [
        'Formulate nursing diagnoses from identified problems.',
        'Formulate goals.',
        'Plan nursing interventions.',
        'The guide lists a minimum of four patients under competences.',
        'It states that clinical assessment is a requirement for the State Final Examination.',
        'A revision module cannot certify clinical competence. Competence must be assessed through the school’s approved clinical assessment process.'
      ],
      source: 'MoHCC RGN Teaching Guide (2023), p.125.'
    }
  ],
  itemBank: { mcqs: [], shortNotes: [], essays: [], status: 'not-created' },
  releaseGate: { academicReviewed: false, clinicalReviewed: false, protocolVerified: false, formalAssessmentApproved: false }
};
