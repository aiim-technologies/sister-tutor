// Stage 32: add EDLIZ 2025 content the audit found missing. Principles only, no dose tables.
// Sources are the EDLIZ pages supplied with the review: p.22 (major changes: asthma), p.273 (acute respiratory
// infection), p.277-279 (COPD), p.284 and p.287 (asthma), p.566 (snake, scorpion, mushrooms).
// Every item is reviewed:false and flagged for clinical-reviewer protocol verification.
import fs from 'node:fs';
const FILE = new URL('../functions/_lib/year1-block1.js', import.meta.url);
const raw = fs.readFileSync(FILE, 'utf8');
const data = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
const anat = data.courses.find(c => c.id === 'anatomy');
const fa = data.courses.find(c => c.id === 'firstaid');
const rot = (options, answer, target) => { const n = options.length, s = ((target - answer) % n + n) % n; return { options: options.map((_, i) => options[((i - s) % n + n) % n]), answer: (answer + s) % n }; };
let counter = 0;
const Q = (id, src, stem, options, answer, why, whyNot) => { const r = rot(options, answer, counter++ % 4); return { id, stem, options: r.options, answer: r.answer, why, why_not: whyNot, source: src, reviewed: false }; };

// ---------- ASTHMA (new topic in A&P > Circulation and breathing, after the respiratory system) ----------
const ASTHMA_SRC = 'EDLIZ 2025 (9th ed.) pp.22, 284 and 287, major changes and asthma management. Principles only. Clinical reviewer must verify against the current edition before release.';
if (!anat.topics.some(t => t.id === 'asthma-edliz')) {
  const idx = anat.topics.findIndex(t => t.id === 'respiratory');
  anat.topics.splice(idx + 1, 0, {
    id: 'asthma-edliz', title: 'Asthma: what EDLIZ 2025 changed', group: 'Circulation and breathing', weight: 0,
    notes: {
      summary: 'Asthma is a chronic inflammatory disease of the airways. EDLIZ 2025 lists the new asthma recommendations among the major changes in this edition: every asthmatic needs a controller that treats inflammation, and a reliever on its own is no longer acceptable.',
      key_points: [
        'Asthma has two parts: bronchospasm (tight airways) and inflammation of the airway lining. Salbutamol, a short-acting beta-2 agonist (SABA), relaxes the muscle but does not treat the inflammation.',
        'EDLIZ 2025: no asthmatic should be on salbutamol alone. Use of an inhaled SABA on its own is no longer recommended.',
        'Every patient should have a controller containing an inhaled corticosteroid (ICS), or an ICS with a long-acting beta-2 agonist (LABA).',
        'Over-reliance on SABAs is linked to more exacerbations, poorer control and higher mortality.',
        'EDLIZ 2025 guidance: the patient takes an additional puff of ICS every time salbutamol is used for symptom relief.',
        'The nurse uses the ASSESS, ADJUST and REVIEW cycle. ASSESS confirms the diagnosis and checks control (daytime symptoms, night symptoms, reliever use, limitation of activity), the risk of exacerbations, triggers, comorbidities and inhaler technique.',
        'Control is classed as controlled (none of the 4 features), partly controlled (1 to 2) or uncontrolled (3 to 4).',
        'ADJUST the controller dose according to control, treat comorbidities such as allergic rhinitis, reinforce trigger avoidance and teach inhaler and spacer technique. REVIEW with the Asthma Control Test (ACT), triggers, side effects and satisfaction.',
        'Write an Asthma Action Plan on the patient card explaining which medicine to use and when.',
        'Children: use a pressurised metered-dose inhaler with a spacer and mouthpiece above 3 years, and a spacer with a face mask below 3 years. A spacer can be improvised from a 500 ml plastic bottle. Do not give children long-term beta-2 agonist medicines on their own.',
        'Do not use antibiotics routinely for a known asthmatic with wheeze.',
        'Acute attack: assess severity from observation (breathing, talking, alertness, accessory muscle use, colour, mental status), because blood gas facilities are often not available. The page lists paradoxical breathing, accessory muscle use, colour and altered mental state as the signs to watch for.'
      ],
      numbers: ['Control classes: controlled 0 of 4 features, partly controlled 1 to 2, uncontrolled 3 to 4.'],
      red_flags: ['EDLIZ 2025 (p.284) tells the nurse to watch for paradoxical breathing, use of accessory muscles, change in colour and an altered mental state during an asthma attack. Any of these means the attack is severe: escalate to a clinician immediately.'],
      exam_traps: [
        'Salbutamol alone is NOT an acceptable plan under EDLIZ 2025. A controller with an inhaled corticosteroid is always needed.',
        'Do not give antibiotics just because an asthmatic wheezes. Wheeze is usually inflammation or bronchospasm, not infection.'
      ],
      hiv: ['In a patient with HIV and a chronic cough or wheeze, always exclude tuberculosis and Pneumocystis pneumonia before labelling it asthma (EDLIZ 2025 p.273).'],
      source: ASTHMA_SRC
    },
    questions: [
      Q('asthma-edliz-1', ASTHMA_SRC, 'According to EDLIZ 2025, which is the recommended approach to long-term asthma therapy?', ['Salbutamol alone as needed', 'An inhaled corticosteroid controller, or an ICS with a LABA', 'Oral antibiotics every month', 'Oral salbutamol tablets daily'], 1, 'EDLIZ 2025 states that no asthmatic should be on salbutamol alone. Every patient needs a controller with an inhaled corticosteroid (with or without a LABA).', 'A SABA alone treats bronchospasm but not the inflammation. Antibiotics are not part of routine asthma care.'),
      Q('asthma-edliz-2', ASTHMA_SRC, 'Why is a short-acting beta-2 agonist on its own no longer recommended for asthma?', ['It does not relax airway muscle', 'It treats bronchospasm but not airway inflammation', 'It is not available in Zimbabwe', 'It causes bacterial infection'], 1, 'Salbutamol relieves bronchospasm but does not treat the inflammation that drives asthma. Over-reliance is linked to more exacerbations and higher mortality.', 'It does relax the airway muscle, which is why it is still used as a reliever alongside an ICS.'),
      Q('asthma-edliz-3', ASTHMA_SRC, 'EDLIZ 2025 advises that each time salbutamol is used for relief the patient should also:', ['Take an additional puff of inhaled corticosteroid', 'Take an antibiotic', 'Skip the next controller dose', 'Lie flat for ten minutes'], 0, 'An extra puff of ICS with each reliever use treats the inflammation and lowers the risk of exacerbation.', 'The other actions are not part of the recommendation.'),
      Q('asthma-edliz-4', ASTHMA_SRC, 'What are the three steps of the personalised asthma care cycle in EDLIZ 2025?', ['Assess, adjust, review', 'Admit, treat, discharge', 'Diagnose, prescribe, refer', 'Observe, record, report'], 0, 'The cycle is ASSESS, ADJUST and REVIEW.', 'The other sets are not the asthma care cycle.'),
      Q('asthma-edliz-5', ASTHMA_SRC, 'A patient has daytime symptoms, night symptoms and uses the reliever often (3 of the 4 features). Asthma control is:', ['Controlled', 'Partly controlled', 'Uncontrolled', 'Cured'], 2, 'EDLIZ 2025 classes 3 to 4 features as uncontrolled, 1 to 2 as partly controlled and none as controlled.', 'Controlled means none of the features are present.'),
      Q('asthma-edliz-6', ASTHMA_SRC, 'For a child under 3 years, the EDLIZ 2025 device advice is a metered-dose inhaler with:', ['A spacer and face mask', 'A mouthpiece only', 'No spacer', 'A dry powder inhaler only'], 0, 'Children below 3 years use a pMDI with a spacer and face mask. Older children use a spacer with a mouthpiece.', 'Young children cannot use a mouthpiece alone or a dry powder device reliably.'),
      Q('asthma-edliz-7', ASTHMA_SRC, 'A known asthmatic has a wheeze and no other signs of infection. Antibiotics should:', ['Not be used routinely', 'Always be given', 'Be given for 14 days', 'Replace the inhaler'], 0, 'EDLIZ 2025 says not to use antibiotics routinely for known asthmatics with wheeze.', 'Wheeze is usually inflammation or bronchospasm, not infection.'),
      Q('asthma-edliz-8', ASTHMA_SRC, 'Which tool is used at review to measure symptom control in asthma?', ['Asthma Control Test (ACT)', 'Glasgow Coma Scale', 'Apgar score', 'Braden scale'], 0, 'The Asthma Control Test is named in the REVIEW step.', 'The other tools measure consciousness, newborn condition and pressure-sore risk.'),
      Q('asthma-edliz-9', ASTHMA_SRC, 'In a patient with HIV who has a chronic cough, which conditions must be excluded first according to EDLIZ 2025?', ['Tuberculosis and Pneumocystis pneumonia', 'Asthma only', 'Allergic rhinitis only', 'Hypertension'], 0, 'EDLIZ 2025 advises always excluding TB and PCP in chronic respiratory presentations, especially with HIV.', 'Asthma is a diagnosis made after dangerous infections are excluded.')
    ]
  });
}

// ---------- ENVENOMATION / POISONING (First Aid): snake, scorpion, mushrooms, EDLIZ p.566 ----------
const ENV_SRC = 'EDLIZ 2025 (9th ed.) p.566, snake bite, scorpion sting, mushrooms. Principles only. Clinical reviewer must verify against the current edition before release.';
if (!fa.topics.some(t => t.id === 'fa-envenomation-edliz')) {
  fa.topics.push({
    id: 'fa-envenomation-edliz', title: 'Snake bite, scorpion sting and mushrooms (EDLIZ)', group: 'First Aid', weight: 0,
    notes: {
      summary: 'EDLIZ 2025 gives the first-line hospital approach to snake bite, scorpion sting and mushroom poisoning. Nurses at first-aid level recognise, make safe, reassure and refer quickly. Antivenom decisions are made by clinicians.',
      key_points: [
        'Polyvalent antivenom covers all the main venomous snakes in Zimbabwe except the boomslang, which needs its own specific antivenom.',
        'Antivenom can prevent tissue death (necrosis) after an adder bite only if it is given early. It has no effect once gangrene has set in. Early referral therefore matters.',
        'The decision to give antivenom for a cytotoxic snake bite may use the 20 minute whole blood clotting test (20WBCT).',
        '20WBCT: a few millilitres of venous blood go into a new, clean, dry GLASS vessel and are left undisturbed at room temperature for 20 minutes, then tipped once. If the blood has not clotted the test is positive.',
        'The vessel must be glass, not plastic, so that clotting is activated through Hageman factor (FXII). Glass cleaned with detergent or still wet may fail to activate clotting and give a false result.',
        'Scorpion sting: most scorpions are small and the sting is painful but not life threatening. Analgesia and reassurance are enough, except in small children and in anaphylaxis.',
        'Parabuthus scorpions are large (8 to 15 cm), dark or yellow, with small pincers and thick tails, found mostly in the south-eastern lowveld and southern Zimbabwe.',
        'Systemic signs of a dangerous sting include neurotoxic features (agitation, hypersalivation, respiratory distress) and cardiotoxic effects. Monitor the heart rhythm, give respiratory support if needed and refer.',
        'Mushroom poisoning: if the patient presents within 4 hours of eating, with or without symptoms, gastric lavage followed by a single dose of activated charcoal is advised. If stomach symptoms start within 1 to 2 hours, treat symptomatically.'
      ],
      numbers: ['20WBCT: 20 minutes in a glass vessel.', 'Mushrooms: lavage and charcoal if seen within 4 hours of ingestion.', 'Parabuthus scorpions: 8 to 15 cm long.'],
      red_flags: ['Hypersalivation, sweating, agitation, breathing difficulty or an abnormal heart rhythm after a scorpion sting needs urgent referral.', 'Unclotted blood on the 20WBCT after a snake bite signals coagulopathy.'],
      exam_traps: ['The 20WBCT needs a GLASS vessel. A plastic tube is the classic wrong answer.', 'Polyvalent antivenom does NOT cover the boomslang.'],
      hiv: [],
      source: ENV_SRC
    },
    questions: [
      Q('fa-env-edliz-1', ENV_SRC, 'Polyvalent snake antivenom in Zimbabwe does NOT cover which snake?', ['Puff adder', 'Boomslang', 'Black mamba', 'Cobra'], 1, 'EDLIZ 2025 states that polyvalent antivenom covers the main venomous snakes except the boomslang, which needs a specific antivenom.', 'The other snakes are covered by the polyvalent antivenom.'),
      Q('fa-env-edliz-2', ENV_SRC, 'For the 20 minute whole blood clotting test (20WBCT) the blood must be placed in a:', ['New, clean, dry glass vessel', 'Plastic syringe', 'Wet plastic tube', 'EDTA bottle'], 0, 'Glass activates clotting through Hageman factor (FXII). Plastic, detergent-cleaned or wet glass may give a false result.', 'Plastic does not activate clotting properly.'),
      Q('fa-env-edliz-3', ENV_SRC, 'In the 20WBCT, how long is the blood left undisturbed before it is tipped once?', ['2 minutes', '10 minutes', '20 minutes', '60 minutes'], 2, 'The test is left for 20 minutes at room temperature, then tipped once to see if it has clotted.', 'The other times are not the test duration.'),
      Q('fa-env-edliz-4', ENV_SRC, 'Antivenom can prevent tissue necrosis after an adder bite only if it is:', ['Given early', 'Given after gangrene develops', 'Given orally', 'Delayed for 24 hours'], 0, 'It will have no effect once gangrene has set in, so early treatment matters.', 'Late antivenom does not reverse established necrosis.'),
      Q('fa-env-edliz-5', ENV_SRC, 'Most scorpion stings are best managed with:', ['Analgesia and reassurance', 'Immediate antivenom', 'Gastric lavage', 'A tourniquet'], 0, 'Most stings are painful but not life threatening. Analgesia and reassurance suffice, except in small children and anaphylaxis.', 'Antivenom is reserved for systemic envenomation, such as Parabuthus stings.'),
      Q('fa-env-edliz-6', ENV_SRC, 'Which feature suggests a dangerous Parabuthus scorpion sting?', ['Mild local pain', 'Hypersalivation and respiratory distress', 'A small red mark', 'Itching'], 1, 'Neurotoxic signs such as agitation, hypersalivation and respiratory distress, with cardiotoxic effects, signal systemic envenomation.', 'Mild local pain is typical of an ordinary sting.'),
      Q('fa-env-edliz-7', ENV_SRC, 'A patient presents within 4 hours of eating wild mushrooms. EDLIZ 2025 advises:', ['Gastric lavage then single-dose activated charcoal', 'Observation only at home', 'A tourniquet', 'Induced vomiting with salt water'], 0, 'Within 4 hours, with or without symptoms, use gastric lavage followed by a single dose of activated charcoal.', 'Salt-water emesis is dangerous and not advised.')
    ]
  });
}
fs.writeFileSync(FILE, 'export default ' + JSON.stringify(data));
const count = c => c.topics.reduce((n, t) => n + t.questions.length, 0);
console.log('anatomy topics', anat.topics.length, 'questions', count(anat), '| firstaid topics', fa.topics.length, 'questions', count(fa));
