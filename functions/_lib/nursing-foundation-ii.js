// Student-facing learning draft based on the MoHCC RGN Teaching Guide (October 2023), pp.120-121.
// Explanatory text is original study support. The guide's named steps and theorists are preserved.
export default {
  courseId: 'nursing-foundation-ii',
  title: 'Nursing Foundation II',
  status: 'student-learning-draft-unverified',
  sourceBasis: [{ title: 'MoHCC Registered General Nurse Teaching Guide, October 2023', pages: '120–121', role: 'Course description, objectives, scope and named theorists' }],
  review: { academicReviewed: false, clinicalReviewed: false, studentFeedbackMode: 'tutor-mediated; in-app submission not yet implemented', releaseApproved: false },
  studentNotice: 'LEARNING DRAFT — NOT YET VERIFIED. This material is available for study and feedback so students can help identify unclear, incomplete or potentially incorrect statements. Do not use it as a clinical instruction or to guide patient care. Discuss uncertainties with your tutor and follow current authorised policies and supervision. Student comments are currently collected through the tutor/reviewer process; in-app submission is not yet implemented.',
  sections: [
    { id: 'nf2-key-terms', title: '1. Key terms in Nursing Foundation', guidePages: [120],
      summary: 'The guide allocates one hour to defining nursing foundation, man, environment, nursing, theory, concept, nursing process, model, conceptual framework and health.',
      keyPoints: [
        'Nursing foundation: the basic body of knowledge, values and concepts that support the study and practice of nursing.',
        'Person (the guide uses “man”): the individual receiving care. In contemporary person-centred language, this includes every person regardless of sex, age or background.',
        'Environment: the internal and external conditions that influence a person’s health and experience of care.',
        'Nursing: a profession concerned with supporting health, preventing illness, responding to health needs and providing care within its professional scope.',
        'Theory: an organised set of related ideas or propositions used to describe, explain or guide understanding of a phenomenon.',
        'Concept: an idea or mental representation used to describe something important in a field of study.',
        'Nursing process: a systematic approach to organising nursing care. The guide lists assessment, nursing diagnosis, planning, implementation and evaluation.',
        'Model: a simplified representation used to organise or explain ideas and relationships.',
        'Conceptual framework: an organised structure of related concepts that helps guide thinking, teaching, research or practice.',
        'Health: a dynamic state of well-being, not simply a label based only on the presence or absence of disease. The exact definition used in assessment should be confirmed with the course tutor.'
      ],
      source: 'MoHCC RGN Teaching Guide (2023), p.120. Definitions above are original explanatory summaries for learning; confirm course-specific wording with the tutor.'
    },
    { id: 'nf2-nursing-process', title: '2. The nursing process', guidePages: [120],
      summary: 'The guide allocates three hours to five steps: assessment, nursing diagnosis, planning, implementation and evaluation.',
      keyPoints: [
        'Assessment: gather and organise relevant information about the person’s health, needs, strengths and circumstances. Use appropriate communication, observation, examination and records within competence and supervision.',
        'Nursing diagnosis: analyse assessment information to identify nursing needs, responses or problems that nursing care can address. Distinguish a nursing diagnosis from a medical diagnosis.',
        'Planning: agree priorities and formulate person-centred, measurable goals or expected outcomes; identify appropriate nursing interventions and how outcomes will be evaluated.',
        'Implementation: carry out the agreed nursing interventions safely, within scope of practice, documented plans, authorised orders and local policy. Record care and any changes or escalation.',
        'Evaluation: compare the person’s response with the expected outcomes, decide whether goals were met, and continue, revise or escalate the plan as appropriate.',
        'The steps are presented in sequence for learning, but information may require reassessment and the plan may need revision as the person’s condition changes.'
      ],
      answerFrame: ['Name the five steps in the guide’s order.', 'Explain the purpose of each step.', 'Show how information and evaluation can lead to reassessment and revision of the plan.'],
      safetyNote: 'This is a learning explanation of the nursing process, not a patient-specific care plan or authority to perform procedures.' ,
      source: 'MoHCC RGN Teaching Guide (2023), p.120.'
    },
    { id: 'nf2-care-plan', title: '3. Nursing care plan', guidePages: [120],
      summary: 'The guide allocates two hours to the nursing care plan but does not prescribe a single template on this page.',
      keyPoints: [
        'A nursing care plan is a written, individualised record of identified nursing needs, priorities, intended outcomes and planned care, together with evaluation of the person’s response.',
        'A useful study structure is: assessment findings; prioritised nursing diagnosis or problem; measurable expected outcome; planned interventions with rationale; implementation record; evaluation and revision.',
        'Use objective, relevant assessment information and distinguish observed facts from the person’s reported experience and from interpretation.',
        'Goals should be clear, realistic, person-centred and time-framed where appropriate. Interventions must be within the nurse’s competence and consistent with authorised plans and local policy.',
        'Documentation should be accurate, timely, respectful, confidential and consistent with the facility’s approved records and professional requirements.',
        'The guide mentions NANDA handouts among teaching aids. Students should use the terminology and edition prescribed by their school; do not assume that a particular taxonomy or template is mandated by this brief course outline.'
      ],
      answerFrame: ['Describe the purpose of a care plan.', 'List its main components.', 'Explain how implementation and evaluation are documented and used to update care.'],
      safetyNote: 'Examples used in class should be anonymised. Never enter identifiable patient information into Sister Tutor.',
      source: 'MoHCC RGN Teaching Guide (2023), pp.120–121.'
    },
    { id: 'nf2-nursing-theories', title: '4. Selected nursing theories', guidePages: [121],
      summary: 'The guide allocates four hours to seven theorists. It asks that each be discussed under individual, environment, health, nursing and goal of nursing.',
      keyPoints: [
        'Florence Nightingale: commonly associated with the environmental approach to nursing and the importance of surroundings in supporting recovery.',
        'Dorothea Orem: commonly associated with Self-Care Deficit Nursing Theory and the person’s ability and need for self-care.',
        'Betty Neuman: commonly associated with the Neuman Systems Model, viewing the person as a system responding to internal and external stressors.',
        'Virginia Henderson: commonly associated with assisting individuals with activities contributing to health, recovery or a peaceful death when they lack the strength, will or knowledge to do so independently.',
        'Sister Callista Roy: commonly associated with the Adaptation Model and the person’s adaptive responses to changing stimuli.',
        'Nancy Roper: commonly associated with the Activities of Living model and supporting independence across daily living activities.',
        'Imogene King: commonly associated with the Theory of Goal Attainment, emphasising interaction, communication and mutually set goals.'
      ],
      compareFramework: ['Individual/person: how does the theorist understand the person?', 'Environment: what environmental influences matter?', 'Health: how is health or illness understood?', 'Nursing: what is the nurse’s role?', 'Goal of nursing: what outcome is nursing intended to support?'],
      source: 'MoHCC RGN Teaching Guide (2023), p.121. The short associations are introductory study summaries, not full statements of each theorist’s original work; verify against the prescribed nursing-theory text and tutor notes.'
    }
  ],
  itemBank: { mcqs: [], shortNotes: [], essays: [], status: 'not-created' },
  releaseGate: { academicReviewed: false, clinicalReviewed: false, studentFeedbackMode: 'tutor-mediated; in-app submission not yet implemented', formalAssessmentApproved: false }
};
