// Original revision notes aligned to the MoHCC RGN Teaching Guide (October 2023).
// EDLIZ 2025 protocol details are source-linked and kept distinct from explanatory notes.
// Draft only: academic/clinical review required before student release.
export default {
  courseId: 'basic-plastic-surgery',
  title: 'Basic and Plastic Surgery',
  status: 'draft-review-required',
  sourceBasis: [
    { title: 'MoHCC Registered General Nurse Teaching Guide, October 2023', pages: '113–119', role: 'Course outcomes, scope and sequencing' },
    { title: 'EDLIZ 2025, 9th edition', pages: '478–488', role: 'Burn assessment and management protocol reference' }
  ],
  originalityAndProtocolPolicy: 'Explanatory teaching prose is newly written for Sister Tutor and is not copied from either source. Clinical protocol values, thresholds, sequence and named methods are retained as stated in EDLIZ 2025; they must not be edited for style. A clinical reviewer must compare every protocol statement with the official EDLIZ before release. Where a local/national update supersedes this edition, the reviewer must document the authorised replacement source and version.',
  review: { reviewed: false, reviewer: null, reviewedAt: null, releaseApproved: false },
  sections: [
    {
      id: 'surgical-terms', title: '1. Core surgical terminology', guidePages: [113,114],
      learningOutcomes: ['Explain the listed terms in a surgical context.', 'Distinguish the listed procedure suffixes and give an appropriate example after tutor confirmation.'],
      notes: [
        { term: 'Atrophy', explanation: 'A reduction in the size of a cell, tissue or organ.' },
        { term: 'Hypertrophy', explanation: 'An increase in cell size that enlarges a tissue or organ.' },
        { term: 'Hyperplasia', explanation: 'An increase in the number of cells in a tissue.' },
        { term: 'Metaplasia', explanation: 'A potentially reversible change in which one mature cell type is replaced by another mature cell type.' },
        { term: 'Dysplasia', explanation: 'Abnormal cellular growth and organisation; its significance depends on the tissue and clinical context.' },
        { term: 'Dehiscence', explanation: 'Separation or reopening of a previously closed wound, including a surgical incision.' },
        { term: 'Adhesions', explanation: 'Fibrous bands that form between tissues or organs, often after inflammation or surgery.' },
        { term: 'Necrosis', explanation: 'Death of cells or tissue in a living body.' },
        { term: 'Pain', explanation: 'An unpleasant sensory and emotional experience associated with, or resembling that associated with, actual or potential tissue damage.' },
        { term: 'Consent', explanation: 'A voluntary and informed agreement made by a person with decision-making capacity after receiving relevant information; follow applicable law and institutional policy.' }
      ],
      suffixes: [
        { suffix: '-ectomy', meaning: 'Surgical removal or excision.' },
        { suffix: '-lysis', meaning: 'Release, separation or destruction, depending on the procedure.' },
        { suffix: '-orrhaphy', meaning: 'Surgical suturing or repair.' },
        { suffix: '-oscopy', meaning: 'Visual examination using an instrument.' },
        { suffix: '-ostomy', meaning: 'Creation of an opening.' },
        { suffix: '-otomy', meaning: 'Incision into a structure.' },
        { suffix: '-plasty', meaning: 'Surgical repair, reconstruction or reshaping.' }
      ],
      note: 'Suffix meanings are introductory language aids. Confirm procedure-specific usage and examples with the tutor; a suffix alone does not describe the full operation.'
    },
    {
      id: 'surgery-types-and-perioperative-care', title: '2. Types of surgery and perioperative nursing', guidePages: [114,115],
      learningOutcomes: ['Differentiate elective and emergency surgery.', 'Organise nursing responsibilities across pre-operative, intra-operative and post-operative phases.', 'Recognise immediate and longer-term post-operative complications.'],
      notes: [
        'The guide identifies elective and emergency surgery. Elective procedures are planned; emergency procedures are undertaken urgently because delay may threaten life, limb or function.',
        'Pre-operative nursing focuses on preparation, identity and procedure checks, relevant history and assessment, explanation and emotional support, confirmation that required investigations and documentation are available, and checking that consent has been obtained by the responsible practitioner. Follow the facility checklist and escalation pathway.',
        'Intra-operative nursing prioritises patient identification, safe positioning, dignity, asepsis, counts and specimen handling where applicable, equipment safety, accurate records, observation and communication with the operating team. The guide specifically highlights maintenance of safety, psychological monitoring and psychological support.',
        'Immediate post-operative care begins with a structured handover and assessment of airway, breathing, circulation, consciousness, pain, wound/dressing, drains, temperature and fluid balance as appropriate to the patient and procedure. Continue observations and interventions according to the prescribed plan and local protocol.',
        'Longer-term care includes reassessment, wound and drain care, mobility and respiratory support as indicated, nutrition and hydration, pain review, prevention/early recognition of complications, education and discharge planning.'
      ],
      complications: {
        immediate: ['Airway or respiratory compromise', 'Bleeding and circulatory instability', 'Altered consciousness', 'Severe pain, nausea or vomiting', 'Early wound or anaesthetic-related problems'],
        longerTerm: ['Wound infection or delayed healing', 'Dehiscence', 'Venous thromboembolism', 'Pressure injury', 'Persistent pain', 'Reduced mobility or functional complications']
      },
      safetyNote: 'This is a learning framework, not a substitute for the current theatre checklist, local perioperative policy, prescribed orders or supervision.'
    },
    {
      id: 'wounds-healing', title: '3. Wounds and wound healing', guidePages: [115,116],
      learningOutcomes: ['Classify common wound types.', 'Describe the broad phases of healing.', 'Identify factors that support or delay healing and signs requiring escalation.'],
      notes: [
        'A wound is a disruption of the normal continuity of skin or other body tissue. Causes include trauma, surgery, pressure, impaired circulation and other disease processes.',
        'Wounds may be described as open or closed, acute or chronic, clean or contaminated/infected, and by depth or mechanism. Use the classification system taught by the school or facility.',
        'Healing is commonly described through overlapping phases: haemostasis, inflammation, proliferation (including granulation and epithelialisation) and remodelling/maturation. The timing varies with the wound and the patient.',
        'Factors that may support healing include adequate perfusion and oxygenation, nutrition, hydration, appropriate wound care and control of underlying conditions. Factors that may delay healing include infection, poor circulation, pressure, smoking, inadequate nutrition, diabetes or other chronic illness, some medicines and repeated trauma.',
        'Assessment should describe site, size, depth where assessable, wound bed, edges, surrounding skin, exudate, odour, pain and relevant systemic observations. Document objectively and compare over time.',
        'Escalate unexpected bleeding, rapidly increasing pain, spreading redness or swelling, purulent discharge, systemic deterioration, wound separation or exposed deeper structures. Management and dressing selection follow the wound plan and local infection-prevention policy.'
      ],
      hivNote: 'The guide specifically asks students to consider wound healing in HIV/AIDS. Avoid assumptions based on HIV status alone: consider immune status, concurrent infection, nutrition, treatment history and the actual wound assessment, while maintaining confidentiality and non-discriminatory care.'
    },
    {
      id: 'inflammation-infection', title: '4. Inflammation and infection', guidePages: [115,116],
      learningOutcomes: ['Explain inflammation as a response to tissue injury.', 'Differentiate local and systemic infection.', 'Recognise when assessment findings require prompt escalation.'],
      notes: [
        'Inflammation is a protective tissue response to injury or harmful stimuli. It involves vascular and cellular responses intended to contain the cause and begin repair.',
        'Common local features include redness, warmth, swelling, pain and reduced function. Their presence, severity and pattern must be interpreted in context; they do not by themselves prove bacterial infection.',
        'Healing may occur through regeneration, where suitable cells replace damaged cells, or repair by replacement with connective tissue and scar formation. The balance depends on tissue type and the extent of injury.',
        'Infection occurs when pathogenic microorganisms invade and multiply in tissue. It may remain local or produce systemic illness. Assess the patient, not only the wound: temperature, pulse, respiratory status, mental state and other observations may indicate deterioration.',
        'Infection prevention includes hand hygiene, appropriate personal protective equipment, aseptic technique for relevant procedures, safe sharps practice, environmental cleaning, appropriate waste handling and correct reprocessing of equipment. Apply standard precautions to every patient and additional precautions when indicated.'
      ],
      safetyNote: 'Antimicrobial selection and duration are not specified in these notes. Use current authorised treatment guidelines, culture results where indicated, prescriber direction and antimicrobial stewardship policy.'
    },
    {
      id: 'haemorrhage', title: '5. Haemorrhage', guidePages: [115,116],
      learningOutcomes: ['Classify haemorrhage by timing, vessel and location.', 'Recognise possible blood loss and circulatory compromise.', 'Describe the need for urgent escalation and protocol-led management.'],
      classifications: {
        byTiming: ['Primary: occurs at the time of injury or operation.', 'Reactionary/intermediary: occurs after the initial event, commonly within the early post-event period.', 'Secondary: occurs later, often associated with infection or breakdown of a vessel wall.'],
        byVessel: ['Capillary', 'Venous', 'Arterial'],
        byLocation: ['External/evident', 'Internal/concealed']
      },
      notes: [
        'Haemorrhage is loss of blood from the circulation. Visible blood loss may underestimate the total loss when bleeding is concealed.',
        'Possible findings include active bleeding, pallor, cool clammy skin, weakness, dizziness, anxiety or altered consciousness, tachycardia, weak peripheral pulses and falling blood pressure. A patient may not show every feature, and early observations can be deceptively reassuring.',
        'Treat suspected significant haemorrhage as urgent. Call for appropriate help, assess and support the patient within scope, monitor and document observations, and follow the current emergency, trauma and transfusion protocols. Do not delay escalation while waiting for every sign to appear.'
      ],
      safetyNote: 'Specific haemorrhage-control procedures, fluid/blood products and transfusion thresholds must come from the current authorised emergency protocol and supervised practical teaching.'
    },
    {
      id: 'shock', title: '6. Shock', guidePages: [116,117],
      learningOutcomes: ['Define shock and outline its pathophysiological basis.', 'Identify broad categories and warning signs.', 'Explain why early recognition and urgent escalation matter.'],
      notes: [
        'Shock is a life-threatening state in which tissue perfusion and oxygen delivery are inadequate to meet cellular needs. Without timely treatment, cellular dysfunction can progress to organ failure.',
        'Broad clinical categories include hypovolaemic, cardiogenic, distributive (including septic and anaphylactic) and obstructive shock. More than one mechanism may coexist.',
        'Possible warning signs include altered mental state, restlessness, tachycardia, weak peripheral pulses, cool or mottled skin, delayed capillary refill, rapid breathing and reduced urine output. Hypotension may be a late finding in some patients.',
        'The nurse should recognise deterioration, summon emergency assistance, assess airway/breathing/circulation, monitor and record observations, provide care within scope and follow the specific cause-based emergency protocol. Definitive treatment differs by cause; do not apply one fluid or medicine plan to every type of shock.'
      ],
      safetyNote: 'The RGN guide lists shock for study but does not provide a complete resuscitation algorithm in the mapped course pages. No drug, fluid or dose algorithm has been invented here. Use current national/facility emergency guidance.'
    },
    {
      id: 'burns', title: '7. Burns: assessment and EDLIZ protocol reference', guidePages: [116,117], edlizPages: [479,488],
      learningOutcomes: ['Classify burns by cause, extent and depth.', 'Describe initial assessment and referral criteria in EDLIZ 2025.', 'Locate and reproduce the source fluid-resuscitation calculations accurately under supervision.', 'Identify nursing monitoring, infection prevention, nutrition and rehabilitation priorities.'],
      notes: [
        'The teaching guide requires revision of skin anatomy and fluid balance, burn causes and classification, assessment of extent using Wallace rule of nines and Lund–Browder, depth, pathophysiology, first aid, fluid replacement, nursing care, pain, infection prevention, nutrition and complications.',
        'EDLIZ 2025 groups causes as thermal, chemical, radiation and electrical. It classifies extent by burn surface area and depth as superficial, superficial partial thickness, deep partial thickness and deep.',
        'EDLIZ 2025 specifies initial brief assessment using airway, breathing and circulation. Burn surface area assessment follows; use Lund–Browder for children and Wallace rule of nines or Lund–Browder for adults. EDLIZ cautions that Wallace is inaccurate in children and that over-estimating burn size can cause over-hydration.',
        'EDLIZ notes that pain is a poor guide to burn depth in children. Severity depends on both body surface area and depth.'
      ],
      protocol: {
        authority: 'Structured study transcription of EDLIZ 2025, 9th edition, Chapter 27, pages 482–488. Keep this protocol data unchanged unless a clinical reviewer records an authorised newer Zimbabwean protocol and version. In practice, consult the complete official guideline and local referral pathway.',
        firstAid: [
          'Heat burns: EDLIZ states immediate cooling by immersion in water at approximately 25°C for 15–30 minutes; then simple dry dressings. Remove clothing if it is not adherent to the burn and wrap in a clean cloth.',
          'Chemical burns: if dry powder is present, brush off excess; wash preferably with large amounts of running water for at least 20 minutes. Remove contaminated clothing, shoes, socks and jewellery immediately and avoid contaminating unaffected skin. EDLIZ separately notes copper sulphate solution for sulphur or phosphorus burns.',
          'Electrical burns: cool as above. Unconscious patients after electrical/lightning injury need urgent cardiac assessment and resuscitation.',
          'Radiation burns: EDLIZ says manage similarly to burns caused by heat.',
          'Smoke inhalation: assess for cough, shortness of breath and soot/burns around mouth and nose; enclosed-space exposure may require 100% oxygen. Check SpO2 if possible.'
        ],
        assessmentAndReferral: [
          'Resuscitation takes precedence over other management; EDLIZ directs assessment according to airway, breathing and circulation, followed by a brief history and estimation of burn extent.',
          'EDLIZ identifies burns greater than 10% body surface area as extensive and serious because of fluid loss, catabolism, anaemia and risk of secondary infection.',
          'EDLIZ admission criteria include adults with burns of 10% or more; children with burns of 8–10% or more; burns of face, neck, hands, feet, perineum or joints; circumferential burns; electrical, lightning or chemical burns; burns with inhalation injury, associated trauma or significant pre-existing illness; and very young/very old patients, psychiatric patients/para-suicidal cases or suspected abuse.',
          'For severe burns, EDLIZ recommends management in a suitable hospital/burns unit and endeavouring to transfer the listed cases within 24 hours. It distinguishes short/easy journeys from prolonged/delayed journeys and gives precautions for resuscitation, records, warmth and ongoing care.'
        ],
        fluidResuscitation: [
          'EDLIZ large-surface-area adult section: for adults with burns greater than 15% and children with burns greater than 10%, it states to establish an IV line and start Ringer’s lactate at 10 mL/kg/hour for 12 hours, then reduce to 8 mL/kg/hour.',
          'EDLIZ adult Parkland calculation: total amount in first 24 hours (mL) = 4 × weight in kg × area of burn %. It states to give one-half of the total in the first 8 hours, one-quarter in the next 8 hours and the remaining one-quarter in the final 8 hours.',
          'EDLIZ child section for shock or large burns: Ringer’s lactate 15–25 mL/kg over 1–2 hours, then calculate total amount = 3.5 × weight in kg × area of burn %. It states to give one-third of the calculated total every 8 hours, together with normal daily requirement using Darrow’s half strength with dextrose 2.5%.',
          'EDLIZ cautions not to exceed a burned body-surface-area calculation of 45% for adults and 35% for children; it says monitoring is the best guide to prevent over- or under-transfusion.',
          'The above are transcribed as EDLIZ 2025 states them. The guideline contains separate adult and child calculations and thresholds; do not combine, substitute or extrapolate them. A prescriber/clinical tutor must verify the applicable pathway, timing convention and monitoring against the complete current guideline before any clinical use.'
        ],
        nursingCare: [
          'EDLIZ emphasises reassurance, analgesia, IV access for large burns, appropriate dressings, elevation where indicated, warmth, input/output records, mental responsiveness, pulse, blood pressure where possible, temperature, breathing, colour and urine monitoring.',
          'EDLIZ gives specific dressing, topical treatment, tetanus, antimicrobial, nutrition and physiotherapy guidance across pages 484–488. Because these are treatment decisions and medicine regimens, this revision module directs learners to those exact pages rather than re-keying drug tables or substituting doses.',
          'Students should understand why fluid balance, urine output, infection surveillance, nutritional support, positioning and early physiotherapy matter, while carrying out interventions only under current authorised orders and local policy.'
        ]
      },
      clinicalCaution: 'Burn resuscitation is high-risk and time-sensitive. This revision summary is not a bedside chart or prescribing aid. Always use the full current EDLIZ and authorised local protocol, clinical supervision and patient-specific assessment.'
    },
    {
      id: 'plastic-surgery-and-lesions', title: '8. Plastic surgery, ulcers, tumours, cysts and keloids', guidePages: [117,118],
      learningOutcomes: ['Explain the broad purpose of plastic and reconstructive surgery.', 'Distinguish the listed skin and tissue conditions at an introductory level.', 'Describe nursing support, observation and referral principles.'],
      notes: [
        'Plastic surgery includes reconstructive procedures intended to restore or improve form and function after injury, disease, congenital difference or tissue loss. The exact procedure and expected outcome depend on the clinical indication.',
        'An ulcer is a break in the skin or mucous membrane that may extend into underlying tissue. Consider cause, perfusion, pressure, sensation, infection, nutrition and the patient’s general health when assessing it.',
        'A tumour is an abnormal mass of tissue. Tumours may be benign or malignant; appearance alone cannot establish the diagnosis. Assessment, investigation and histopathology may be required.',
        'A cyst is a closed sac-like structure that may contain fluid, semi-solid material or other contents. Do not assume all lumps are cysts without assessment.',
        'A keloid is an overgrowth of scar tissue that extends beyond the boundaries of the original wound. It may itch, be painful or cause cosmetic and functional concerns.',
        'Nursing care includes respectful communication, accurate observation and documentation, wound care according to the plan, pain and psychosocial support, patient education and timely referral for changes or complications.'
      ],
      safetyNote: 'Do not diagnose a mass or select a surgical treatment from appearance alone. Follow referral and investigation pathways.'
    },
    {
      id: 'pain', title: '9. Pain and pain management', guidePages: [118,119],
      learningOutcomes: ['Describe pain assessment and documentation.', 'Explain multimodal and person-centred pain care.', 'Recognise the need to reassess response and adverse effects.'],
      notes: [
        'Pain is individual and should be assessed by asking the patient whenever possible. Consider location, onset, character, intensity, duration, pattern, aggravating and relieving factors, effect on function and the patient’s own goals.',
        'Use an age- and communication-appropriate validated pain scale where available. For patients unable to self-report, use an approved behavioural assessment tool and clinical judgement.',
        'Pain management may combine prescribed medicines with positioning, reassurance, relaxation, environmental measures, splinting or other appropriate non-pharmacological strategies. Choice depends on cause, severity, patient factors and the authorised plan.',
        'Document the assessment, intervention, time, response and adverse effects. Reassess after intervention at an interval appropriate to the route and medicine, and escalate uncontrolled or changing pain.'
      ],
      safetyNote: 'Medicine choice, dose, route, interval and maximum daily dose must be checked against current EDLIZ, the prescription, patient-specific factors and local medication policy.'
    }
  ],
  itemBank: { mcqs: [], shortNotes: [], essays: [], status: 'not-created-pending-course-review' },
  releaseGate: { required: ['academic-review', 'clinical-review', 'protocol-verification-against-current-authorised-guideline', 'assessment-item-review', 'automated-tests', 'explicit-release-approval'], approved: false }
};
