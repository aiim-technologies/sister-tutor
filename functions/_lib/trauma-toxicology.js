// Student-facing Trauma and Emergency Care and Toxicology learning draft.
// Course sequence and allocations follow the MoHCC RGN Teaching Guide (October 2023), pp.151–156.
// EDLIZ 2025 is used only for bounded toxicology and emergency-medicine source context.
export default {
  courseId: 'trauma-toxicology',
  title: 'Trauma and Emergency Care and Toxicology',
  status: 'student-learning-draft-unverified',
  sourceBasis: [
    { title: 'MoHCC Registered General Nurse Teaching Guide, October 2023', pages: '151–156', role: 'Course description, objectives, 20-hour topic sequence, suggested trauma-specific equipment/skills and recommended references' },
    { title: 'EDLIZ 2025, 9th Edition', pages: '549–566', role: 'Poisoning information, general prevention and safety context, organophosphate poisoning, snake bite and scorpion sting. Not used to create a stand-alone treatment protocol or dosing guide.' },
    { title: 'EDLIZ 2025, 9th Edition', pages: '568–578', role: 'Medicines used in anaesthesia and medicines used in shock are identified as specialist clinical references. This student draft does not reproduce doses or administration instructions.' }
  ],
  review: { academicReviewed: false, clinicalReviewed: false, protocolVerified: false, releaseApproved: false, studentFeedbackMode: 'tutor-mediated; in-app submission not yet implemented' },
  studentNotice: 'LEARNING DRAFT — NOT YET VERIFIED. Available during development for study, testing and student feedback. This is a revision aid, not emergency medical direction, a trauma-care algorithm, toxicology treatment protocol or substitute for formal nursing education and supervised practice. Do not use it to assess or treat a patient, direct an emergency response, administer medicines or perform procedures. Follow current authorised Zimbabwean protocols, institutional policy and instructions from appropriately qualified clinicians. Skills require approved equipment, supervision and competency assessment. Do not enter identifiable patient information.',
  teachingGuideHours: { total: 20, note: 'The course guide lists the following topic allocations. Some entries are marked with an asterisk and are linked to the suggested trauma-specific skills note; confirm local teaching allocations with the school.', topics: [
    { topic: 'Definition of terms', hours: 0.5 }, { topic: 'Basic resuscitation principles in the acute-care phase', hours: 1 },
    { topic: 'Basic trauma nursing assessment using the ATLS-standardised approach', hours: 2 }, { topic: 'Pre-hospital care', hours: 1 },
    { topic: 'Emergency response', hours: 1 }, { topic: 'Disaster preparedness and management', hours: 1 },
    { topic: 'Types of disasters', hours: 1 }, { topic: 'Triage and triage tools', hours: 1 },
    { topic: 'Mechanism of injury/kinematics', hours: 1 }, { topic: 'Spinal cord injury', hours: 1 },
    { topic: 'Evidence preservation (forensics)', hours: 0.5 }, { topic: 'Thoracic trauma', hours: 2 },
    { topic: 'Abdominal trauma', hours: 2 }, { topic: 'Spiritual, cultural and psychosocial needs', hours: 0.5 },
    { topic: 'Trauma prevention strategies', hours: 0.5 }, { topic: 'Trauma in special populations', hours: 1 },
    { topic: 'Basic pharmacodynamics and kinetics for emergency-care drugs', hours: 0.5 },
    { topic: 'Ethical considerations in trauma and emergency care', hours: 0.5 }, { topic: 'Toxicology', hours: 2 }
  ] },
  sections: [
    {
      id: 'trauma-terms', title: '1. Definitions of key terms', guidePages: [151, 152], hours: 0.5,
      summary: 'The guide lists trauma, emergency, triage, injury, blunt injury, penetrating injury, disaster and resuscitation.',
      keyPoints: [
        'Trauma refers to physical injury or harm caused by an external force or event. The mechanism, energy transfer, body region and patient context influence the possible pattern of injury.',
        'An emergency is a situation requiring prompt assessment and response because delay may lead to deterioration, disability or death.',
        'Triage is the structured prioritisation of people for assessment and care according to urgency and available resources. It is not a definitive diagnosis.',
        'Blunt injury occurs without an object penetrating the body; penetrating injury involves an object passing through the body surface into underlying tissues or cavities.',
        'A disaster is an event that causes disruption and harm requiring a coordinated response beyond routine capacity. Resuscitation refers broadly to urgent measures intended to support or restore essential physiological functions.'
      ],
      caution: 'Use the definitions and terminology taught by the school and current national guidance. Triage categories and operational thresholds must come from the authorised local system.',
      source: 'MoHCC RGN Teaching Guide (2023), pp.151–152.'
    },
    {
      id: 'trauma-resuscitation', title: '2. Basic resuscitation principles in the acute-care phase', guidePages: [152], hours: 1,
      summary: 'The guide names adult perfusion-status assessment, adult respiratory-status assessment, paediatric emergency assessment, fluid replacement, oxygen therapy, blood and blood products, equipment and clinical algorithms.',
      keyPoints: [
        'The topic introduces recognition of compromised circulation/perfusion and respiratory function in adults, alongside the distinct assessment needs of children.',
        'The guide identifies fluid replacement, oxygen therapy, blood and blood products, and emergency equipment as areas for study. These are clinical interventions requiring an authorised indication, trained personnel, monitoring and an appropriate care setting.',
        'Students should be able to explain why early recognition, timely escalation, teamwork, reassessment and accurate documentation matter in acute care.',
        'The guide refers to medical algorithms but does not reproduce them in this course section. Students must use the current approved algorithms taught by their institution.'
      ],
      caution: 'No resuscitation sequence, oxygen target, fluid type/volume, blood-product threshold, equipment setting or emergency drug regimen is supplied here. Do not use this section to direct patient care.',
      source: 'MoHCC RGN Teaching Guide (2023), p.152; EDLIZ 2025, pp.568–578 for specialist medicine reference context only.'
    },
    {
      id: 'trauma-assessment', title: '3. Basic trauma nursing assessment', guidePages: [152], hours: 2,
      summary: 'The guide requires a basic trauma nursing assessment in collaboration with the ATLS-standardised approach, covering primary, secondary and tertiary surveys.',
      keyPoints: [
        'The primary survey is the initial structured assessment for immediately life-threatening problems. The guide names the ABCDE framework; learn the meaning and purpose of each element from the current ATLS teaching materials used by the school.',
        'The secondary survey is a more detailed assessment performed after immediate threats have been addressed and the patient is sufficiently stable for that assessment.',
        'The tertiary survey is a subsequent systematic review intended to identify injuries or issues not recognised earlier and to support ongoing care planning.',
        'Nursing assessment is collaborative: communicate findings promptly, document objectively, reassess as directed and escalate deterioration through the local chain of care.'
      ],
      caution: 'This draft does not provide an ATLS algorithm, examination sequence, treatment priority, spinal-motion procedure or clinical decision threshold. Use the current authorised ATLS course materials and facility protocols.',
      source: 'MoHCC RGN Teaching Guide (2023), p.152.'
    },
    {
      id: 'trauma-prehospital', title: '4. Pre-hospital care', guidePages: [152], hours: 1,
      summary: 'The guide specifies the structure of pre-hospital care in Zimbabwe, roles of pre-hospital care, and related legislation and requirements.',
      keyPoints: [
        'Pre-hospital care refers to care and coordination before arrival at a definitive healthcare facility. It may involve dispatch, scene response, initial assessment, stabilisation within provider scope, transport and communication with the receiving facility.',
        'The guide expects students to understand Zimbabwe’s pre-hospital structure and the roles and responsibilities of relevant personnel.',
        'Legal requirements, provider scope, service availability and referral pathways must be studied from current Zimbabwean legislation and authorised service documents.'
      ],
      caution: 'The Teaching Guide section does not name the current legislation or enumerate operational service structures. The reviewer should add verified, current Zimbabwean legal and service references rather than relying on an assumed list.',
      source: 'MoHCC RGN Teaching Guide (2023), p.152.'
    },
    {
      id: 'trauma-response', title: '5. Emergency response', guidePages: [152], hours: 1,
      summary: 'The guide covers EMS communication, scene management, transportation and documentation.',
      keyPoints: [
        'Emergency response depends on clear communication between the scene, emergency medical services and the receiving facility.',
        'Scene management includes recognising hazards and coordinating a safe response within the responsibilities and training of each responder.',
        'Transport planning and transfer communication should preserve continuity of care and communicate relevant assessment findings and interventions.',
        'Documentation should be timely, factual, legible and consistent with the approved record and legal requirements.'
      ],
      caution: 'No dispatch codes, radio phrases, transport priority rules, scene command system or transfer checklist is invented here. Use the current EMS and facility procedures.',
      source: 'MoHCC RGN Teaching Guide (2023), p.152.'
    },
    {
      id: 'trauma-disaster', title: '6. Disaster preparedness and management', guidePages: [152], hours: 1,
      summary: 'The guide includes disaster preparedness and management, disaster plans, nursing roles and disaster communication.',
      keyPoints: [
        'Preparedness involves planning, defined responsibilities, training, communication arrangements, resources and coordination before an event occurs.',
        'A disaster plan should be understood in the context of the institution and the wider response system. Students should know where the approved plan is held and the role assigned to them during training.',
        'Nurses may contribute to preparedness, response, patient care, documentation, communication and recovery within their training and delegated responsibilities.',
        'Communication should be coordinated, accurate and consistent with the incident command or management arrangements adopted by the responsible authority.'
      ],
      caution: 'The course outline does not provide a national disaster plan or a facility-specific command structure. Do not treat this summary as an activation plan.',
      source: 'MoHCC RGN Teaching Guide (2023), p.152.'
    },
    {
      id: 'trauma-disaster-types', title: '7. Types of disasters and pre-hospital triage tools', guidePages: [152], hours: 1,
      summary: 'The guide requires study of types of disasters, disaster plans, nurses’ roles, disaster communication, METTEG and SALT pre-hospital triage tools.',
      keyPoints: [
        'Disasters may arise from natural hazards, disease events, technological failures or human actions. The consequences depend on exposure, vulnerability, preparedness and response capacity.',
        'The guide specifically names the Medical Emergency Triage Tag (METTEG) and Sort, Assess, Lifesaving Interventions, Treatment and Transportation (SALT). Students should learn their purpose and terminology from the approved teaching materials.',
        'Disaster communication and nursing responsibilities should be considered across preparedness, response and recovery.'
      ],
      caution: 'No METTEG or SALT colour/category criteria, triage tags, allocation rules or operational workflow are reconstructed. Use the current official tool and local disaster plan.',
      source: 'MoHCC RGN Teaching Guide (2023), p.152.'
    },
    {
      id: 'trauma-triage-tools', title: '8. Triage and triage tools', guidePages: [152, 153], hours: 1,
      summary: 'The guide names the Triage Early Warning Score (TEWS), Revised Trauma Score (RTS) and Glasgow Coma Scale (GCS).',
      keyPoints: [
        'TEWS, RTS and GCS are named assessment tools in the course. Students should know the purpose, components, limitations and appropriate context of each tool as taught in the school curriculum.',
        'A score is an aid to structured assessment and communication; it does not replace clinical judgement, a complete assessment or escalation when a patient deteriorates.',
        'Correct use depends on accurate observations, the correct age/context version and the scoring instructions in the authorised tool.'
      ],
      caution: 'No scoring tables, cut-offs, age-specific modifications or triage categories are reproduced. Use current authorised versions and supervised instruction; do not calculate or act on scores using this revision summary.',
      source: 'MoHCC RGN Teaching Guide (2023), pp.152–153.'
    },
    {
      id: 'trauma-kinematics', title: '9. Mechanism of injury and kinematics', guidePages: [153], hours: 1,
      summary: 'The guide covers road traffic accidents and other injuries, including blunt injuries to the chest, abdomen, head and pelvis, and penetrating injuries.',
      keyPoints: [
        'Mechanism of injury describes how an injury occurred and the forces or energy involved. Kinematics considers movement and energy transfer and can help the team anticipate possible injury patterns.',
        'A history of the event should be considered alongside the patient’s symptoms, examination findings and available information; mechanism alone does not confirm an injury.',
        'The guide highlights blunt chest, abdominal, head and pelvic injury and penetrating injury as learning areas.'
      ],
      caution: 'Do not infer a diagnosis or exclude injury solely from the reported mechanism. Assessment and imaging decisions belong to the authorised clinical team.',
      source: 'MoHCC RGN Teaching Guide (2023), p.153.'
    },
    {
      id: 'trauma-spinal', title: '10. Spinal cord injury', guidePages: [153], hours: 1,
      summary: 'Spinal cord injury is a distinct one-hour topic in the course outline.',
      keyPoints: [
        'Spinal cord injury may affect motor, sensory and autonomic function. The nature and level of injury influence the pattern of impairment.',
        'Students should study mechanisms, clinical manifestations, assessment, complications, nursing priorities and rehabilitation using tutor-approved spinal injury materials.',
        'Possible associated injury and deterioration require prompt recognition and escalation by the clinical team.'
      ],
      caution: 'The guide lists the topic but does not specify spinal immobilisation or movement procedures. Do not use this summary to move, position or immobilise a patient; follow current trauma protocols and supervised skills teaching.',
      source: 'MoHCC RGN Teaching Guide (2023), p.153.'
    },
    {
      id: 'trauma-forensics', title: '11. Evidence preservation and forensics', guidePages: [153], hours: 0.5,
      summary: 'The guide allocates 30 minutes to evidence preservation (forensics).',
      keyPoints: [
        'Forensic considerations may arise when an injury is associated with assault, sexual violence, road traffic events or another matter requiring legal investigation.',
        'The nurse’s responsibilities include respectful care, objective documentation, confidentiality, preservation of dignity and following the approved institutional and legal pathway.',
        'Evidence handling must be performed only by trained and authorised personnel using the required forms, packaging, labelling and chain-of-custody arrangements.'
      ],
      caution: 'No forensic examination, specimen collection, packaging, photography, storage or chain-of-custody procedure is provided. Follow current Zimbabwean law, survivor-centred guidance and facility forensic protocols.',
      source: 'MoHCC RGN Teaching Guide (2023), p.153.'
    },
    {
      id: 'trauma-thoracic', title: '12. Thoracic trauma', guidePages: [153], hours: 2,
      summary: 'The guide includes mechanism of injury, paediatric growth and development implications, pathophysiology, clinical manifestations and assessment, treatment and nursing care, pain management, decompensation and complications.',
      keyPoints: [
        'Thoracic trauma may affect the chest wall, lungs, pleura, major vessels or other structures within the thorax. The mechanism and injury pattern influence possible physiological effects.',
        'Assessment and teaching should connect anatomy and pathophysiology with observed signs, symptoms, patient history and the risk of deterioration.',
        'The guide specifically asks students to consider how growth and development affect paediatric patients and how pain may be addressed using pharmacological and non-pharmacological approaches.',
        'Potentially life-threatening deterioration and complications should be studied using current tutor-approved clinical material and institution-specific data, as the guide directs.'
      ],
      caution: 'No chest injury diagnosis, decompression procedure, chest-drain technique, oxygen prescription, analgesic dose or treatment algorithm is included. Use current trauma guidance and supervised clinical teaching.',
      source: 'MoHCC RGN Teaching Guide (2023), p.153.'
    },
    {
      id: 'trauma-abdominal', title: '13. Abdominal trauma', guidePages: [153], hours: 2,
      summary: 'The guide covers blunt and penetrating abdominal trauma, mechanism, paediatric implications, pathophysiology, manifestations and assessment, treatment and nursing care, pain management, deterioration and complications.',
      keyPoints: [
        'Abdominal trauma may be blunt or penetrating and can involve solid organs, hollow organs, blood vessels and the abdominal wall.',
        'The clinical picture may evolve; mechanism, symptoms, examination findings and serial assessment are interpreted by the responsible clinical team.',
        'The guide asks students to consider paediatric growth and development, pain management, life-threatening deterioration and complications, including the use of institution-specific data.',
        'Nursing study should connect assessment and documentation with the collaborative plan of care and timely escalation.'
      ],
      caution: 'No abdominal examination sequence, fluid resuscitation plan, surgical threshold, medication regimen or management algorithm is supplied. Follow current authorised trauma protocols.',
      source: 'MoHCC RGN Teaching Guide (2023), p.153.'
    },
    {
      id: 'trauma-psychosocial', title: '14. Spiritual, cultural and psychosocial needs', guidePages: [153], hours: 0.5,
      summary: 'The guide requires assessment and planning for the patient and family, including spiritual, cultural and psychosocial needs and child life for paediatric patients.',
      keyPoints: [
        'Trauma can affect the patient and family beyond physical injury. Distress, uncertainty, disruption of family roles and longer-term adjustment may influence care needs.',
        'Assessment should be respectful and individualised. Ask about preferences and needs without making assumptions based on a person’s background.',
        'Care planning may involve family or chosen support persons when appropriate and permitted, as well as spiritual care, social support, psychological services and other relevant teams.',
        'The guide specifically identifies child life considerations for paediatric patients.'
      ],
      caution: 'Respect consent, confidentiality, safeguarding requirements and the patient’s choices. Do not promise services or outcomes that are not available.',
      source: 'MoHCC RGN Teaching Guide (2023), p.153.'
    },
    {
      id: 'trauma-prevention', title: '15. Trauma prevention strategies', guidePages: [154], hours: 0.5,
      summary: 'The guide divides prevention strategies into pre-injury and post-injury approaches.',
      keyPoints: [
        'Pre-injury prevention aims to reduce exposure to hazards and the likelihood of injury. Examples for classroom discussion may include safer environments, risk education and prevention programmes approved by public-health authorities.',
        'Post-injury prevention aims to reduce further harm, complications and avoidable disability after an injury has occurred, through timely access to appropriate care and follow-up.',
        'Prevention strategies should be considered at individual, family, community, institutional and policy levels.'
      ],
      caution: 'Examples are discussion prompts, not a complete Zimbabwean injury-prevention policy. Use current national and local prevention programmes when teaching specific interventions.',
      source: 'MoHCC RGN Teaching Guide (2023), p.154.'
    },
    {
      id: 'trauma-special-populations', title: '16. Trauma in special populations', guidePages: [154], hours: 1,
      summary: 'The guide identifies pregnancy, geriatrics and paediatrics as special-population topics.',
      keyPoints: [
        'Pregnancy may change assessment and care considerations because the pregnant person and fetus may both be affected. The clinical team must use appropriate current obstetric and trauma guidance.',
        'Older adults may have different physiological reserves, comorbidities, medication exposure and injury patterns. A seemingly minor mechanism does not necessarily mean a minor injury.',
        'Paediatric patients differ from adults in anatomy, physiology, communication, growth and development. Assessment and care must be age-appropriate and safeguarding needs considered.',
        'The guide expects students to recognise these population-specific considerations and apply them in collaboration with appropriately qualified clinicians.'
      ],
      caution: 'No pregnancy, geriatric or paediatric treatment thresholds, drug adjustments or resuscitation algorithms are supplied. Use current authorised specialist guidance.',
      source: 'MoHCC RGN Teaching Guide (2023), p.154.'
    },
    {
      id: 'trauma-pharmacology', title: '17. Basic pharmacodynamics and kinetics for emergency-care drugs', guidePages: [154], hours: 0.5,
      summary: 'The guide names adrenergic agonists, adrenergic antagonists, cholinergic antagonists (atropine), adenosine and drugs for rapid induction.',
      keyPoints: [
        'Pharmacodynamics concerns what a medicine does to the body, including its effects and mechanisms of action. Pharmacokinetics concerns how the body absorbs, distributes, metabolises and eliminates a medicine.',
        'The guide lists adrenergic agonists and antagonists, atropine, adenosine and medicines used for rapid induction as examples for study.',
        'Students should connect drug class, intended effect, potential adverse effects, contraindications, monitoring and nursing responsibilities using current authorised pharmacology teaching materials.',
        'EDLIZ 2025 contains specialist sections on medicines used in anaesthesia and medicines used in shock; its general notes restrict use to trained personnel in appropriately equipped institutions.'
      ],
      caution: 'No drug dose, route, dilution, administration rate, indication algorithm or emergency medicine selection is reproduced. This draft is not a prescribing or administration reference.',
      source: 'MoHCC RGN Teaching Guide (2023), p.154; EDLIZ 2025, pp.568–578.'
    },
    {
      id: 'trauma-ethics', title: '18. Ethical considerations in trauma and emergency care', guidePages: [154], hours: 0.5,
      summary: 'The guide includes the role of the ethics committee, caregiver responsibilities, end-of-life decisions, guardianship, consent, treatment of minors and confidentiality.',
      keyPoints: [
        'Ethical decision-making considers the patient’s rights, dignity, preferences, safety and relevant professional responsibilities.',
        'Consent and guardianship questions require particular care when a patient is a child, cannot make a decision or has an emergency requiring urgent action. Apply current law and institutional policy.',
        'End-of-life decisions should involve the appropriate clinical team, patient or authorised representative as applicable, and ethics support where indicated.',
        'Confidentiality remains important in emergency settings. Share information only as permitted and necessary for care or lawful duties.',
        'The nurse should recognise the limits of their role and seek senior, legal or ethics guidance when a decision is uncertain.'
      ],
      caution: 'This is not legal advice and does not define Zimbabwean consent, guardianship or child-protection law. The reviewer should verify current statutes, professional codes and institutional policies before release.',
      source: 'MoHCC RGN Teaching Guide (2023), p.154.'
    },
    {
      id: 'trauma-toxicology', title: '19. Toxicology', guidePages: [154, 155, 156], hours: 2,
      summary: 'The guide names snake bites, scorpion bites, bee stings and organophosphate poisoning, and places management of anaphylaxis in the topic. EDLIZ 2025 provides additional poisoning and toxicology information.',
      keyPoints: [
        'Toxicology concerns harmful effects caused by exposure to medicines, chemicals, plants, animals or other poisonous substances. Exposure may occur by ingestion, inhalation, injection, bites or absorption through skin.',
        'EDLIZ 2025 advises gathering key information when seeking poison-information support: the product or organism, route of exposure, patient age, elapsed time, estimated amount, signs and symptoms, treatment already given, existing illnesses and current medicines.',
        'EDLIZ 2025 emphasises prevention, including safe storage of medicines and poisons, keeping hazardous substances in their original containers and using appropriate protective clothing when handling agricultural or industrial poisons.',
        'The guide’s named study areas are snake bite, scorpion bite, bee sting, organophosphate poisoning and anaphylaxis. Students should study recognition, risk, prevention, complications and the need for prompt escalation using current authorised materials.',
        'EDLIZ 2025 includes dedicated sections on organophosphate and carbamate insecticides, snake bite and scorpion sting. Its content should be checked directly by the reviewer against the current edition before any clinical teaching use.'
      ],
      caution: 'No antidote selection, dose, decontamination method, induced emesis, lavage, charcoal use, antivenom regimen, insecticide exposure protocol or anaphylaxis treatment algorithm is reproduced. EDLIZ is a clinical reference and must be used by authorised professionals in accordance with its full current text and local policy.',
      source: 'MoHCC RGN Teaching Guide (2023), pp.154–155; EDLIZ 2025, pp.549–566.'
    }
  ],
  recommendedSkills: {
    guidePages: [154, 155],
    note: 'The Teaching Guide explicitly says this is a suggested, non-exhaustive list and that skills should be tailored to the capability, equipment and care provided by the specific trauma unit/centre. Skills education may occur during the RGN course or through unit orientation and competency evaluation.',
    equipmentAreas: [
      'Airway management equipment, including endotracheal tubes, rescue airway devices, bag-valve-mask resuscitators, oxygen sources and mechanical ventilators',
      'Arterial pressure monitoring devices', 'Central venous pressure monitoring devices', 'Chest tubes',
      'Continuous cardiac monitoring, ECG and defibrillator equipment for adult and paediatric use',
      'End-tidal CO2/waveform capnography monitoring', 'High-volume rapid infuser', 'Intra-compartmental pressure measuring device',
      'Intracranial pressure monitoring', 'Intraosseous device', 'Naso/orogastric tubes', 'Pulse oximetry',
      'Skeletal immobilisation devices: cervical collar, pelvic binder, splints and traction splints',
      'Turning patients in spinal immobilisation (three-person turn/logroll)', 'Suction devices', 'Commercial tourniquet',
      'Vacuum-assisted wound closure device', 'Patient, parenteral-fluid and blood warming devices'
    ],
    caution: 'This list is reproduced as a curriculum inventory, not a how-to guide. Equipment operation, procedures and competency sign-off require current institutional instruction and direct supervision.'
  },
  studyPrompts: [
    'Define the eight trauma and emergency terms listed in the Teaching Guide.',
    'Explain the assessment topics named under basic resuscitation principles, distinguishing adult and paediatric assessment.',
    'Describe the purpose of primary, secondary and tertiary trauma surveys within the ATLS-standardised approach.',
    'Outline the pre-hospital care topics specified for Zimbabwe in the Teaching Guide and identify which current legal sources your school requires you to consult.',
    'Explain the roles of EMS communication, scene management, transportation and documentation in emergency response.',
    'Describe the components of disaster preparedness and management and the role of nurses.',
    'Expand METTEG and SALT and explain why triage tools must be used according to their authorised instructions.',
    'State the purpose of TEWS, RTS and GCS without relying on unverified scoring thresholds.',
    'Explain how mechanism of injury and kinematics inform—but do not replace—clinical assessment.',
    'Discuss spinal cord injury and the importance of current supervised trauma-care instruction.',
    'Explain the nurse’s responsibilities for respectful, lawful evidence preservation and documentation.',
    'Compare the course learning areas for thoracic and abdominal trauma, including paediatric implications and signs of deterioration.',
    'Develop a patient-and-family support discussion covering spiritual, cultural, psychosocial and child-life needs.',
    'Distinguish pre-injury from post-injury prevention strategies.',
    'Discuss considerations in trauma involving pregnancy, older adults and children.',
    'Explain pharmacodynamics and pharmacokinetics and identify the emergency drug classes listed in the guide.',
    'Discuss consent, guardianship, treatment of minors, confidentiality and end-of-life decision-making as ethical topics requiring current legal guidance.',
    'List the toxicology topics in the guide and the information EDLIZ recommends gathering when contacting a poison-information service.',
    'List the trauma-specific equipment categories in the Teaching Guide and explain why listing equipment does not establish competence to use it.'
  ],
  written: [],
  papers: [],
  coverage: { sourceStatus: 'teaching-guide-and-selected-EDLIZ-mapped', reviewStatus: 'not-started', contentStatus: 'student-learning-draft-available-pending-human-review', note: 'Student-accessible unverified revision draft. No MCQs, essays, short notes, marking outlines or formal papers have been created. Academic review, clinical review, legal/protocol verification and explicit release approval are required before formal assessment or operational use.' }
};
