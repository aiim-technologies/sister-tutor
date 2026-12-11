// Stage 32: close Anatomy and Physiology gaps found by auditing the app against the
// MoHCC RGN Teaching Guide (Oct 2023), Year I Block I, A&P course content (guide pp.22-45).
// Every added item is reviewed:false and marked for reviewer verification against Ross and Wilson.
// Run: node authoring/stage32_anatomy_gaps.mjs   (idempotent: skips ids that already exist)
import fs from 'node:fs';
const FILE = new URL('../functions/_lib/year1-block1.js', import.meta.url);
const raw = fs.readFileSync(FILE, 'utf8');
const data = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
const anat = data.courses.find(c => c.id === 'anatomy');
const topic = id => anat.topics.find(t => t.id === id);
const SRC = 'MoHCC RGN Teaching Guide 2023, Year I Block I, Anatomy and Physiology; Ross and Wilson (latest edition). Added Stage 32, needs reviewer check against the textbook.';
const addNotes = (t, field, lines) => { t.notes[field] = t.notes[field] || []; for (const l of lines) if (!t.notes[field].includes(l)) t.notes[field].push(l); };
let qAdded = 0;
const addQ = (t, id, stem, options, answer, why, whyNot) => {
  if (t.questions.some(q => q.id === id)) return;
  // Balance answer positions: rotate the options so the correct answer lands on A, B, C, D in turn.
  // (Authored items otherwise cluster on one letter, which students learn to exploit.)
  const target = qAdded % 4;
  const shift = ((target - answer) % options.length + options.length) % options.length;
  const rotated = options.map((_, i) => options[((i - shift) % options.length + options.length) % options.length]);
  t.questions.push({ id, stem, options: rotated, answer: (answer + shift) % options.length, why, why_not: whyNot, source: SRC, reviewed: false });
  qAdded++;
};

// ---------- MUSCULAR: guide lists the named muscles by region (guide p.28-30) ----------
let t = topic('muscular');
addNotes(t, 'key_points', [
  'Muscles of the face (guide list): occipitofrontalis (raises the eyebrows, wrinkles the forehead), levator palpebrae superioris (raises the upper eyelid), orbicularis oculi (closes the eye), buccinator (compresses the cheek, as in blowing and chewing), orbicularis oris (closes and purses the lips).',
  'Muscles of mastication: masseter, temporalis and the pterygoid muscles close the jaw and move it side to side.',
  'Muscles of the neck: sternocleidomastoid (turns and flexes the head) and trapezius (raises the shoulder and extends the neck).',
  'Muscles of the upper limb: deltoid (abducts the arm; a common intramuscular injection site), pectoralis major, latissimus dorsi, teres major and minor, coracobrachialis, biceps (flexes the elbow), triceps (extends the elbow), brachialis, brachioradialis, pronator teres, and the flexors of the wrist (flexor carpi radialis, palmaris longus, flexor carpi ulnaris), plus the thenar and hypothenar muscles of the hand.',
  'Muscles of the back: trapezius, latissimus dorsi, teres major, quadratus lumborum, sacrospinalis (erector spinae) and psoas.',
  'Muscles of respiration: 11 pairs of external intercostals, 11 pairs of internal intercostals and the diaphragm.',
  'Muscles of the abdominal wall: rectus abdominis, external oblique, internal oblique and transversus abdominis, with quadratus lumborum and psoas behind. They protect the abdominal organs, raise intra-abdominal pressure and flex and rotate the trunk.',
  'The inguinal canal is an oblique passage through the lower abdominal wall. It carries the spermatic cord in the male and the round ligament of the uterus in the female, and it is a common site of inguinal hernia.',
  'Muscles of the pelvic floor: levator ani and coccygeus. They support the pelvic organs and help control urination and defaecation. They can be weakened by childbirth.',
  'Muscles of the lower limb: psoas and iliacus (flex the hip), quadriceps femoris (rectus femoris, vastus lateralis, vastus medialis, vastus intermedius; extends the knee), gluteal muscles (extend and abduct the hip; the upper outer gluteal quadrant is used for intramuscular injection), sartorius, the adductor and abductor groups, gastrocnemius and soleus (plantar flexion), and tibialis anterior (dorsiflexion).',
  'Healing of muscle: skeletal muscle has limited ability to regenerate. Small injuries repair by regeneration from satellite cells, while larger injuries heal by scar (fibrous) tissue, which is weaker and less elastic.',
  'HIV and AIDS can cause muscle wasting, weakness and muscle pain (myopathy), and some antiretroviral medicines also affect muscle.'
]);
addNotes(t, 'exam_traps', [
  'Do not confuse the gastrocnemius (calf, surface, crosses the knee) with the soleus (deeper, crosses only the ankle). Both plantar flex the foot.',
  'The deltoid and the upper outer gluteal quadrant are common intramuscular injection sites. Know the nerve at risk in each (axillary nerve; sciatic nerve).'
]);
const MSRC = SRC;
addQ(t, 'muscular-s32-1', 'Which muscle closes the eye?', ['Orbicularis oris', 'Orbicularis oculi', 'Buccinator', 'Levator palpebrae superioris'], 1, 'Orbicularis oculi encircles the eye and closes the eyelids.', 'Orbicularis oris closes the lips. Buccinator compresses the cheek. Levator palpebrae superioris raises the upper lid.');
addQ(t, 'muscular-s32-2', 'Which muscle raises the upper eyelid?', ['Orbicularis oculi', 'Levator palpebrae superioris', 'Occipitofrontalis', 'Temporalis'], 1, 'Levator palpebrae superioris lifts the upper eyelid. Weakness causes ptosis (drooping lid).', 'Orbicularis oculi closes the eye. Occipitofrontalis moves the scalp and eyebrows. Temporalis closes the jaw.');
addQ(t, 'muscular-s32-3', 'Which of the following is a muscle of mastication?', ['Buccinator', 'Masseter', 'Platysma', 'Orbicularis oris'], 1, 'The masseter, temporalis and pterygoid muscles move the jaw for chewing.', 'Buccinator compresses the cheek but is classed with the muscles of facial expression. Orbicularis oris purses the lips.');
addQ(t, 'muscular-s32-4', 'Which muscle turns and flexes the head and is easily seen at the side of the neck?', ['Trapezius', 'Sternocleidomastoid', 'Deltoid', 'Masseter'], 1, 'Sternocleidomastoid runs from the mastoid process to the sternum and clavicle and turns and flexes the head.', 'Trapezius lies across the back of the neck and shoulders. The deltoid is at the shoulder.');
addQ(t, 'muscular-s32-5', 'Which muscle is used as an intramuscular injection site in the upper arm?', ['Biceps brachii', 'Deltoid', 'Brachialis', 'Triceps'], 1, 'The deltoid is a thick, accessible shoulder muscle used for small-volume intramuscular injections.', 'The other muscles are not used for routine intramuscular injection.');
addQ(t, 'muscular-s32-6', 'Which muscle extends the elbow?', ['Biceps brachii', 'Brachialis', 'Triceps brachii', 'Brachioradialis'], 2, 'Triceps extends the elbow and opposes the flexors.', 'Biceps, brachialis and brachioradialis all flex the elbow.');
addQ(t, 'muscular-s32-7', 'Which group of muscles forms the anterior abdominal wall?', ['Rectus abdominis and the oblique and transversus muscles', 'Latissimus dorsi and teres major', 'Levator ani and coccygeus', 'Gastrocnemius and soleus'], 0, 'The anterior abdominal wall is formed by rectus abdominis, external oblique, internal oblique and transversus abdominis.', 'Latissimus dorsi and teres major are back and shoulder muscles. Levator ani and coccygeus form the pelvic floor.');
addQ(t, 'muscular-s32-8', 'Which muscles form the pelvic floor?', ['Levator ani and coccygeus', 'Psoas and iliacus', 'Rectus abdominis and transversus abdominis', 'Gluteus maximus and medius'], 0, 'Levator ani and coccygeus form the muscular pelvic floor that supports the pelvic organs.', 'Psoas and iliacus flex the hip. The gluteal muscles lie behind the pelvis.');
addQ(t, 'muscular-s32-9', 'The inguinal canal in the male transmits the:', ['Spermatic cord', 'Femoral artery', 'Sciatic nerve', 'Ureter'], 0, 'The spermatic cord passes through the inguinal canal. In females the round ligament of the uterus passes through.', 'The femoral artery passes under the inguinal ligament, not through the canal. The sciatic nerve and ureter do not.');
addQ(t, 'muscular-s32-10', 'Which muscle group extends the knee?', ['Hamstrings', 'Quadriceps femoris', 'Gastrocnemius', 'Sartorius'], 1, 'Quadriceps femoris is the main extensor of the knee.', 'The hamstrings flex the knee. Gastrocnemius plantar flexes the foot and helps flex the knee.');
addQ(t, 'muscular-s32-11', 'Which muscles are the main muscles of quiet inspiration?', ['Rectus abdominis and obliques', 'Diaphragm and external intercostals', 'Internal intercostals only', 'Sternocleidomastoid and trapezius only'], 1, 'The diaphragm and external intercostals enlarge the thorax for inspiration.', 'Abdominal muscles act in forced expiration. The neck muscles are accessory muscles used in laboured breathing.');
addQ(t, 'muscular-s32-12', 'Which muscle plantar flexes the foot and forms the bulk of the calf?', ['Tibialis anterior', 'Gastrocnemius', 'Sartorius', 'Vastus lateralis'], 1, 'Gastrocnemius with soleus plantar flexes the foot.', 'Tibialis anterior dorsiflexes the foot. Sartorius flexes the hip and knee. Vastus lateralis is part of the quadriceps.');

// ---------- JOINTS: the movement vocabulary is a named guide objective ----------
t = topic('joints');
addNotes(t, 'key_points', [
  'Key movement terms listed in the guide: flexion (decreases the angle), extension (increases the angle), abduction (away from the midline), adduction (towards the midline), circumduction (a circular movement combining flexion, extension, abduction and adduction), rotation (turning about the long axis), pronation (palm turned backwards or downwards), supination (palm turned forwards or upwards), inversion (sole turned inwards) and eversion (sole turned outwards).',
  'Types of joint: fibrous (fixed, e.g. skull sutures), cartilaginous (slightly movable, e.g. between vertebrae and the symphysis pubis) and synovial (freely movable).',
  'Synovial joints of the limb named in the guide: elbow, proximal and distal radio-ulnar joints, wrist, joints of the hand and fingers, hip, knee, ankle and joints of the foot and toes.',
  'The elbow is a hinge joint (flexion and extension). The proximal and distal radio-ulnar joints are pivot joints that allow pronation and supination of the forearm. The ankle is a hinge joint (dorsiflexion and plantar flexion).',
  'HIV and AIDS can cause joint pain (arthralgia), arthritis and avascular necrosis of the hip.'
]);
addQ(t, 'joints-s32-1', 'Turning the palm to face backwards or downwards is called:', ['Supination', 'Pronation', 'Circumduction', 'Eversion'], 1, 'Pronation turns the palm backwards or downwards. Supination turns it forwards or upwards.', 'Circumduction is a circular movement. Eversion turns the sole outwards.');
addQ(t, 'joints-s32-2', 'Turning the sole of the foot inwards is called:', ['Eversion', 'Inversion', 'Abduction', 'Rotation'], 1, 'Inversion turns the sole inwards. Eversion turns it outwards.', 'Abduction is movement away from the midline. Rotation is turning about the long axis.');
addQ(t, 'joints-s32-3', 'A circular movement combining flexion, extension, abduction and adduction is:', ['Circumduction', 'Rotation', 'Pronation', 'Inversion'], 0, 'Circumduction describes the cone-shaped movement of a limb, as at the shoulder or hip.', 'Rotation turns a bone about its own axis.');
addQ(t, 'joints-s32-4', 'The radio-ulnar joints allow which movements?', ['Flexion and extension', 'Pronation and supination', 'Abduction and adduction', 'Inversion and eversion'], 1, 'The radio-ulnar joints are pivot joints that allow the forearm to pronate and supinate.', 'Flexion and extension of the forearm occur at the elbow. Inversion and eversion occur in the foot.');
addQ(t, 'joints-s32-5', 'The ankle joint is classified as a:', ['Ball and socket joint', 'Hinge joint', 'Pivot joint', 'Fibrous joint'], 1, 'The ankle is a hinge joint allowing dorsiflexion and plantar flexion.', 'The hip is a ball and socket joint. The radio-ulnar joints are pivot joints.');

// ---------- SKIN: wound healing by first/second intention is an explicit guide item ----------
t = topic('skin');
addNotes(t, 'key_points', [
  'Wound healing by first intention (primary healing): clean wound with edges brought together, e.g. a surgical incision closed with sutures. It heals quickly with minimal scarring.',
  'Wound healing by second intention (secondary healing): the wound is left open and heals from the base upward by granulation tissue formation and contraction. It takes longer and leaves a larger scar. It is used for infected or gaping wounds.',
  'Systemic factors that delay healing: poor nutrition (especially protein and vitamin C), chronic disease such as diabetes, and reduced immunity including HIV and AIDS, age and some medicines.',
  'Local factors that delay healing: poor blood supply, infection, foreign material, tension on the wound and lack of asepsis.'
]);
addQ(t, 'skin-s32-1', 'A clean surgical incision closed with sutures heals by:', ['Second intention', 'First intention', 'Third intention only', 'Regeneration of the dermis alone'], 1, 'A clean wound with edges apposed heals by first (primary) intention with minimal scarring.', 'Second intention is healing of an open wound from the base by granulation.');
addQ(t, 'skin-s32-2', 'Which is a local factor that delays wound healing?', ['Poor blood supply', 'Young age', 'Good nutrition', 'High vitamin C intake'], 0, 'A poor blood supply limits oxygen and nutrients reaching the wound.', 'Youth and good nutrition support healing.');
addQ(t, 'skin-s32-3', 'A gaping infected wound is usually left open to heal from the base. This is healing by:', ['First intention', 'Second intention', 'Primary closure', 'Primary suture'], 1, 'Healing from the base by granulation tissue, with the wound left open, is second (secondary) intention.', 'First intention applies to clean wounds with apposed edges.');

// ---------- CARDIOVASCULAR / BLOOD: haemopoiesis, immunity types, conducting system (guide p.37-39) ----------
t = topic('blood');
addNotes(t, 'key_points', [
  'Haemopoiesis is the formation of blood cells. After birth it takes place mainly in the red bone marrow. All blood cells arise from stem cells.',
  'Natural immunity is present from birth (innate) or acquired naturally. Artificial immunity is gained through medical intervention.',
  'Active immunity: the body makes its own antibodies. Naturally acquired active immunity follows infection. Artificially acquired active immunity follows vaccination.',
  'Passive immunity: antibodies are received ready-made. Naturally acquired passive immunity comes across the placenta and in breast milk. Artificially acquired passive immunity follows an injection of immunoglobulin or antiserum.',
  'The four ABO blood groups are A, B, AB and O. Rhesus (Rh) positive blood has the D antigen. Group O negative is the universal donor and AB positive the universal recipient for red cells.',
  'Clotting (coagulation) needs platelets, calcium, vitamin K and clotting factors, ending with fibrinogen converted to fibrin by thrombin.',
  'HIV infects CD4 (T helper) cells and progressively destroys them, so the immune system fails. The CD4 count measures the damage.'
]);
addQ(t, 'blood-s32-1', 'Immunity gained from antibodies passing across the placenta is:', ['Naturally acquired active', 'Naturally acquired passive', 'Artificially acquired active', 'Artificially acquired passive'], 1, 'Antibodies received from the mother are ready-made and the baby did not make them, so this is naturally acquired passive immunity.', 'Vaccination is artificially acquired active immunity. Antiserum injection is artificially acquired passive.');
addQ(t, 'blood-s32-2', 'Immunity gained after vaccination is:', ['Naturally acquired passive', 'Artificially acquired active', 'Artificially acquired passive', 'Naturally acquired active'], 1, 'A vaccine stimulates the body to make its own antibodies by artificial means.', 'Naturally acquired active immunity follows actual infection.');
addQ(t, 'blood-s32-3', 'Where does haemopoiesis mainly occur in adults?', ['Liver', 'Spleen', 'Red bone marrow', 'Kidney'], 2, 'Blood cells are formed mainly in red bone marrow after birth.', 'The liver and spleen make blood cells in the fetus.');
addQ(t, 'blood-s32-4', 'Which blood group is the universal donor for red cells?', ['AB positive', 'O negative', 'A positive', 'B negative'], 1, 'Group O negative red cells lack A, B and Rh D antigens.', 'AB positive is the universal recipient.');
addQ(t, 'blood-s32-5', 'Which pair of cells does HIV mainly infect and destroy?', ['Red blood cells', 'CD4 T helper cells', 'Platelets', 'Neutrophils only'], 1, 'HIV binds to CD4 receptors on T helper lymphocytes and destroys them.', 'Red cells and platelets are not the main targets.');

t = topic('cardiovascular');
addNotes(t, 'key_points', [
  'Conducting system of the heart: the sinoatrial (SA) node, the pacemaker in the right atrium, starts each beat. The impulse spreads across the atria to the atrioventricular (AV) node, then down the bundle of His and its right and left branches to the Purkinje fibres in the ventricular walls.',
  'The cardiac cycle is one complete heartbeat: atrial systole, ventricular systole and diastole. At 72 beats a minute it lasts about 0.8 seconds.',
  'Blood pressure is the force of blood against the vessel wall. It depends on cardiac output and peripheral resistance. It is controlled by the baroreceptors, the autonomic nervous system, hormones and the kidneys.'
]);
addQ(t, 'cardiovascular-s32-1', 'Where is the impulse that starts each heartbeat normally generated?', ['Atrioventricular node', 'Sinoatrial node', 'Bundle of His', 'Purkinje fibres'], 1, 'The sinoatrial node is the natural pacemaker.', 'The AV node delays and passes on the impulse.');
addQ(t, 'cardiovascular-s32-2', 'What is the correct order of the conducting system?', ['AV node, SA node, bundle of His, Purkinje fibres', 'SA node, AV node, bundle of His, Purkinje fibres', 'SA node, Purkinje fibres, AV node, bundle of His', 'Bundle of His, SA node, AV node, Purkinje fibres'], 1, 'The impulse runs SA node, AV node, bundle of His, then Purkinje fibres.', 'The other sequences are not the path of conduction.');
addQ(t, 'cardiovascular-s32-3', 'Blood pressure is determined by cardiac output and:', ['Peripheral resistance', 'Haemoglobin level', 'Blood group', 'Platelet count'], 0, 'Blood pressure equals cardiac output multiplied by peripheral resistance.', 'The others do not directly set arterial pressure.');

// ---------- RESPIRATORY: Boyle, Dalton, Henry are named in the guide objectives ----------
t = topic('respiratory');
addNotes(t, 'key_points', [
  'Boyle\'s law: at constant temperature, the volume of a gas is inversely proportional to its pressure. When the diaphragm contracts the thorax enlarges, the pressure inside falls below atmospheric pressure and air flows in.',
  'Dalton\'s law: the total pressure of a gas mixture is the sum of the partial pressures of each gas. Each gas moves according to its own partial pressure.',
  'Henry\'s law: the amount of a gas that dissolves in a liquid is proportional to its partial pressure. This explains how oxygen and carbon dioxide dissolve in blood.',
  'External respiration is gas exchange between the alveoli and the pulmonary capillaries. Internal respiration is gas exchange between the systemic capillaries and the tissue cells.',
  'Composition of inspired air is about 21% oxygen, 0.04% carbon dioxide and 79% nitrogen (mostly). Expired air contains about 16% oxygen and 4% carbon dioxide.',
  'HIV and AIDS increase the risk of respiratory infection, particularly tuberculosis and Pneumocystis pneumonia.'
]);
addQ(t, 'respiratory-s32-1', 'Which law explains why air flows into the lungs when the thorax enlarges?', ['Boyle\'s law', 'Henry\'s law', 'Dalton\'s law', 'Starling\'s law'], 0, 'Boyle\'s law: as volume increases, pressure falls, so air flows in from the higher atmospheric pressure.', 'Henry\'s law concerns gas solubility. Dalton\'s law concerns partial pressures.');
addQ(t, 'respiratory-s32-2', 'The total pressure of a mixture of gases equals the sum of the partial pressures of each gas. This is:', ['Boyle\'s law', 'Dalton\'s law', 'Henry\'s law', 'Charles\'s law'], 1, 'This is Dalton\'s law of partial pressures.', 'Boyle\'s law relates volume and pressure.');
addQ(t, 'respiratory-s32-3', 'The amount of gas dissolved in a liquid is proportional to its partial pressure. This is:', ['Boyle\'s law', 'Dalton\'s law', 'Henry\'s law', 'Starling\'s law'], 2, 'This is Henry\'s law, which governs how oxygen and carbon dioxide dissolve in plasma.', 'Dalton\'s law concerns the mixture, not solubility.');
addQ(t, 'respiratory-s32-4', 'Gas exchange between the alveoli and the pulmonary capillaries is called:', ['Internal respiration', 'External respiration', 'Cellular respiration', 'Ventilation'], 1, 'External respiration is gas exchange in the lungs.', 'Internal respiration is exchange at the tissues.');

// ---------- CELLS: mutation, sodium pump, bulk transport (guide p.25-26) ----------
t = topic('cell');
addNotes(t, 'key_points', [
  'Mutation is a permanent change in the DNA of a cell. It may be harmless, harmful (some cancers and inherited disorders) or occasionally beneficial. Radiation, some chemicals and some viruses can cause mutation.',
  'Bulk transport moves large particles across the membrane in vesicles: endocytosis (into the cell, including phagocytosis of solids and pinocytosis of fluid) and exocytosis (out of the cell).',
  'The sodium-potassium pump uses ATP to move 3 sodium ions out and 2 potassium ions in. It maintains the membrane potential and cell volume.'
]);
addQ(t, 'cell-s32-1', 'A permanent change in the DNA of a cell is called:', ['Mitosis', 'Mutation', 'Meiosis', 'Osmosis'], 1, 'A mutation is a permanent change in the DNA sequence.', 'Mitosis and meiosis are forms of cell division.');
addQ(t, 'cell-s32-2', 'Movement of large particles into the cell in a vesicle is called:', ['Diffusion', 'Endocytosis', 'Osmosis', 'Facilitated diffusion'], 1, 'Endocytosis takes large particles in by vesicles and is a form of bulk transport that needs energy.', 'Diffusion and osmosis are passive and move small particles.');
addQ(t, 'cell-s32-3', 'The sodium-potassium pump moves:', ['3 Na+ in and 2 K+ out', '3 Na+ out and 2 K+ in', '2 Na+ out and 3 K+ in', '3 Na+ out and 3 K+ in'], 1, 'The pump moves 3 sodium ions out and 2 potassium ions in using ATP.', 'The other ratios are incorrect.');

// ---------- Weight corrections to match the guide's Revised hours ----------
topic('chemlife').weight = 3;            // guide: 3 h (was 4)
topic('cardiovascular').weight = 12;     // guide: Cardiovascular 22 h = cardiovascular + blood (was 12+12=24)
topic('blood').weight = 10;

fs.writeFileSync(FILE, 'export default ' + JSON.stringify(data));
console.log('Added', qAdded, 'questions. A&P total now',
  anat.topics.reduce((n, x) => n + x.questions.length, 0), 'questions;',
  'weights sum', anat.topics.reduce((n, x) => n + x.weight, 0));
