import fs from 'node:fs';
const file = new URL('../functions/_lib/year1-block2-stage17-data.js', import.meta.url);
const mod = await import(file.href + `?v=${Date.now()}`);
const data = mod.default;
const course = data.learningModules.find(m => m.courseId === 'epidemiology');
if (!course) throw new Error('Epidemiology module not found');
const sets = {
'epi-terms': [
['A nurse reports the number of newly diagnosed cases of a condition in a district during a stated month. Which measure is being described?','Incidence','Prevalence','Mortality','Morbidity'],
['A community survey counts everyone currently living with a condition on a particular date. Which measure does this describe?','Point prevalence','Incidence rate','Case fatality','Cause-specific mortality'],
['Which term describes illness or disease occurring in a population?','Morbidity','Mortality','Demography','Quarantine'],
['Which term refers to deaths in a population?','Mortality','Morbidity','Incidence','Prevalence'],
['A condition is regularly present at its expected level in a particular area. How is this pattern described?','Endemic','Epidemic','Pandemic','Sporadic outbreak'],
['Cases of an illness rise above the expected level in a defined community and period. Which term best describes this?','Epidemic','Endemic','Prevalence','Demography'],
['An epidemic spreads widely across multiple countries or regions. Which term is used?','Pandemic','Endemic','Incidence','Quarantine'],
['Which statement best distinguishes a proportion from a rate?','A proportion has a numerator included in its denominator; a true rate includes a time component.','A proportion always includes person-time; a rate never includes time.','A proportion counts deaths only; a rate counts illness only.','A proportion is always expressed per 100,000; a rate is always a percentage.'],
['Which description best fits demography?','Study of human populations, including size, composition and change.','Study of medicine effects in an individual.','Study of one patient’s clinical history.','Study of laboratory identification of pathogens only.'],
['A public-health team defines its study group as children under five living in one district during a calendar year. What has it clearly specified?','The population','The agent','The numerator only','The outcome severity'],
['Which statement best defines risk in epidemiology?','The probability that a person in a defined population will experience an outcome over a stated period.','The total number of existing cases at one point in time.','The number of deaths from all causes in a country.','The proportion of a population that has ever been exposed.'],
['Which term refers to factors that influence health or the occurrence of disease?','Determinants','Statistics','Mortality','Demography'],
['Which activity is most directly associated with statistics?','Collecting, organising, summarising, analysing and interpreting data.','Separating every person with a chronic condition from the community.','Counting only newly diagnosed infections.','Describing the route by which a medicine is administered.'],
['Which statement correctly distinguishes quarantine from isolation?','Quarantine applies to people who may have been exposed; isolation separates people known or suspected to be infected according to public-health guidance.','Quarantine is only for people who have recovered; isolation is only for healthy contacts.','The terms always mean exactly the same thing.','Isolation is a population measure that never applies to individuals.'],
['Why should an incidence measure state its period and denominator?','Because it describes new cases among a population at risk over a defined period.','Because it includes every existing case regardless of when it began.','Because it measures deaths without reference to a population.','Because it is a description of population size only.']
],
'epi-history': [
['Why should biblical-era descriptions of separating people with certain illnesses be treated as historical examples rather than modern epidemiology?','They predate modern systematic methods for defined populations, case definitions and analytic comparisons.','They used modern laboratory surveillance systems.','They established current national notification forms.','They measured incidence using person-time denominators.'],
['Which development helped epidemiology become a systematic scientific discipline?','Consistent recording and comparison of health events across defined populations.','Replacing observation with unsupported assumptions.','Avoiding population denominators.','Using only individual patient anecdotes.'],
['Which combination best reflects the development of modern epidemiological methods?','Defined populations, reliable data, consistent case definitions and comparisons.','Unstructured observations without dates or locations.','Only treatment trials in individual patients.','Diagnosis without recording or follow-up.'],
['The teaching guide asks students to outline the history of epidemiology in Zimbabwe but does not list milestones. What is the most appropriate study approach?','Consult tutor-approved Zimbabwean public-health histories and authoritative national records.','Invent dates and institutions to complete the timeline.','Assume the international history is identical to Zimbabwe’s.','Use social-media posts as the sole historical evidence.'],
['Which source would be most appropriate for verifying a historical national census milestone in Zimbabwe?','An official census publication or archive.','An unreferenced personal blog.','A current patient’s recollection.','A medicine package insert.'],
['Why are records of births and deaths important in the historical development of population health study?','They provide information about population change and patterns of vital events.','They replace the need to define populations.','They directly prove the cause of every disease.','They measure medicine potency.'],
['Which statement best describes the relationship between early observation and modern epidemiology?','Early observations contributed to public-health thinking, while modern epidemiology adds systematic measurement and analysis.','Early observations and modern epidemiology use identical methods.','Modern epidemiology rejects all population observations.','Modern epidemiology is limited to biblical texts.'],
['A student is preparing a Zimbabwean epidemiology timeline. Which practice best supports historical accuracy?','Record the source, date, context and uncertainty for each claimed milestone.','Include only events that support a preferred conclusion.','Merge dates from different countries without labelling them.','Omit source references to keep the timeline short.'],
['Which type of information can help describe the changing size and composition of a population over time?','Census and vital-registration information.','A list of hospital medicines.','A single patient’s nursing care plan.','A theatre instrument inventory.'],
['Why should students distinguish historical public-health practices from current clinical recommendations?','Historical descriptions do not automatically establish the safety or effectiveness of present-day practice.','Any practice described historically is automatically current policy.','Historical examples always contain complete clinical protocols.','Current recommendations never change.'],
['Which statement is most defensible when a recommended textbook is not available for inspection?','Use the school’s specified edition when accessible and avoid attributing details that have not been checked.','Quote a chapter from memory as if directly verified.','Invent page numbers to make the reference complete.','Assume all editions contain identical wording.'],
['What is the value of studying the history of epidemiology within community health nursing?','It helps explain how population observation and public-health methods developed.','It replaces the need to understand current surveillance.','It provides individual prescribing authority.','It removes the need for local health data.'],
['Which statement about the Zimbabwe-specific historical content in the teaching guide is accurate?','The guide requires students to study it but does not enumerate named events or dates in the course outline.','The guide provides a complete national chronology with dates.','The guide states that Zimbabwe has no epidemiological history.','The guide limits the topic to international pandemics.'],
['A student finds two sources giving different dates for a public-health milestone. What should the student do?','Check the original authoritative records and explain any discrepancy.','Choose the later date without checking.','Average the two dates.','Remove the event from every account.'],
['Which description best captures the role of population records in epidemiological history?','They made it possible to describe population patterns and compare health events over time.','They made case definitions unnecessary.','They proved that all associations are causal.','They were used only to record medicine stock.']
],
'epi-functions': [
['A district team compares disease occurrence across wards. Which function of epidemiology is it performing?','Describing the distribution of a health problem.','Prescribing treatment to an individual.','Certifying clinical competence.','Selecting a surgical instrument.'],
['Identifying which age groups have the highest burden of a condition primarily helps epidemiologists to:','Identify populations that may need targeted prevention or services.','Assume every age group has identical risk.','Avoid collecting further data.','Replace clinical assessment.'],
['Which activity is an example of investigating possible determinants of a health outcome?','Examining whether environmental exposures differ between affected and unaffected groups.','Counting medicine packets in a store without a health question.','Recording staff leave days.','Listing diagnoses without comparing any relevant factors.'],
['How can epidemiology support health-service planning?','By providing population evidence to help prioritise needs and allocate services.','By guaranteeing that every intervention will succeed.','By removing the need for local assessment.','By determining an individual patient’s diagnosis without examination.'],
['A surveillance report shows an unusual rise in cases. Which epidemiological function does this information support?','Early recognition of an unusual pattern and timely public-health action.','Automatic confirmation of the cause.','Replacement of laboratory and clinical verification.','Avoidance of communication with public-health teams.'],
['A programme wants to know whether it is reaching the population it was designed to serve. Epidemiology can help by:','Assessing programme reach and patterns in the intended population.','Assuming service attendance equals population coverage.','Excluding people who did not attend.','Measuring only the programme’s expenditure.'],
['Which statement best describes the relationship between epidemiology and health promotion?','Epidemiological evidence can identify needs and inform prevention and health-promotion priorities.','Epidemiology is concerned only with hospital treatment.','Health promotion does not require information about populations.','Epidemiology replaces communication with communities.'],
['Why does epidemiology examine differences by person, place and time?','These dimensions help reveal patterns and guide further investigation.','They guarantee that a causal factor has been found.','They remove the need for a case definition.','They are used only to calculate medicine doses.'],
['A nurse uses local data to identify a community with limited access to preventive services. This is an example of epidemiology supporting:','Planning and prioritisation of health services.','Individual drug metabolism.','Operating-theatre sterilisation cycles.','A patient’s informed-consent form only.'],
['Which function is most directly supported by comparing health outcomes before and after a community intervention?','Evaluating the intervention or programme.','Determining the historical origin of epidemiology.','Defining a medicine’s trade name.','Measuring the length of a hospital corridor.'],
['Why should epidemiological findings be communicated to decision-makers and communities?','So evidence can inform prevention, planning and service improvement.','So data remain unused after collection.','So uncertainty and limitations can be concealed.','So only researchers can understand the results.'],
['A health team observes that one area has more cases than neighbouring areas. What is the appropriate function of epidemiology at this stage?','Describe the difference and investigate possible explanations.','Declare a proven cause immediately.','Assume the difference is due to patient behaviour.','Stop collecting information.'],
['Which statement about epidemiology and causation is correct?','Epidemiology can investigate possible determinants, but an observed pattern alone does not prove causation.','Any statistical association proves that one factor caused another.','Causation can be established without considering alternative explanations.','Epidemiology cannot investigate determinants.'],
['Which use of epidemiological evidence best supports prevention?','Identifying where and among whom a health problem occurs, then planning proportionate action.','Waiting until every person in the population becomes ill.','Using national averages as if every community were identical.','Ignoring environmental determinants.'],
['A district evaluates whether a health-education programme reached remote communities. Which epidemiological function is being applied?','Assessing programme reach and informing service evaluation.','Measuring mortality without a defined population.','Determining the generic name of a medicine.','Classifying surgical procedures.']
]
};
const titles = Object.fromEntries(course.sections.map(s=>[s.id,s.title]));
for (const [sectionId, rows] of Object.entries(sets)) {
  const section = course.sections.find(s=>s.id===sectionId);
  if (!section) throw new Error(`Missing section ${sectionId}`);
  const existing = section.questions ?? [];
  const needed = 15 - existing.length;
  if (rows.length < needed) throw new Error(`${sectionId}: expected at least ${needed} new rows, got ${rows.length}`);
  rows.length = needed;
  const additions = rows.map(([stem, correct, ...wrong], i) => ({
    id: `b2-epidemiology-${sectionId}-s23-${String(i+1).padStart(2,'0')}`,
    stem,
    options: [correct, ...wrong],
    answer: 0,
    why: `The correct answer applies the epidemiological concept taught in “${titles[sectionId]}”. The question is an original revision draft aligned to the course guide; it requires academic review.`,
    why_not: 'The alternatives confuse the target concept with a different measure, method or purpose, or make a claim not supported by the teaching point.',
    source: 'MoHCC Registered General Nurse Teaching Guide (2023), pp.139–141; original question and explanation.',
    reviewed: false,
    draft: true,
    reviewStatus: 'unverified; academic and clinical review pending'
  }));
  section.questions = [...existing, ...additions];
}
course.coverage = {
  ...(course.coverage ?? {}),
  contentStatus: 'partial course expansion; student-visible unverified drafts',
  reviewStatus: 'not-started',
  note: 'Stage 23 expands the first three Epidemiology sections to 15 MCQs each (45 total). Six sections remain below the 15-item target. All Stage 23 questions are original drafts, unverified and excluded from formal assessment.'
};
data.stage23 = { title: 'Epidemiology expansion — Part 1', added: 44, sections: ['epi-terms','epi-history','epi-functions'], status: 'draft-unverified' };
fs.writeFileSync(file, `// Stage 23: Epidemiology Part 1 additions; all additions are unverified drafts.\nexport default ${JSON.stringify(data)};\n`);
console.log('Updated Epidemiology sections:', course.sections.slice(0,3).map(s=>({id:s.id,count:s.questions.length})));
