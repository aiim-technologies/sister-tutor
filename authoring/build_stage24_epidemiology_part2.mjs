import fs from 'node:fs';
const file = new URL('../functions/_lib/year1-block2-stage17-data.js', import.meta.url);
const mod = await import(file.href + `?v=${Date.now()}`);
const data = mod.default;
const course = data.learningModules.find(m => m.courseId === 'epidemiology');
if (!course) throw new Error('Epidemiology module not found');
const sets = {
'epi-causation': [
['In the epidemiological triad, which three components are considered together?','Agent, host and environment',['Person, place and time','Incidence, prevalence and mortality','Screening, diagnosis and treatment']],
['In the triad, what does the host represent?','The person or organism that may be affected by the agent',['The physical location where a disease is reported','The organism or factor that causes exposure only','The public-health authority investigating an event']],
['Which example best represents an environmental component of the triad?','Poor ventilation in a crowded living space',['A person’s inherited susceptibility','The infectious organism itself','A patient’s recorded diagnosis']],
['Which is an example of an agent in an infectious-disease model?','A disease-causing microorganism',['A person’s age','Household ventilation','Access to transport']],
['A host characteristic that may influence susceptibility is:','Immune status',['Rainfall in the district','The organism’s laboratory name','The date a report is submitted']],
['Why is the epidemiological triad useful?','It organises consideration of agent, host and environmental interactions',['It proves that one factor is always the sole cause','It replaces population data with individual opinion','It gives a treatment regimen for every infection']],
['A change in water and sanitation conditions is most directly a change in which triad component?','Environment',['Host','Agent','Outcome measurement']],
['Which statement best describes the epidemiological dyad as commonly taught?','It focuses on the relationship between an agent and a host',['It consists of person, place and time','It combines incidence and prevalence','It is a model of primary, secondary and tertiary prevention']],
['The Teaching Guide names the epidemiological dyad but does not define its components. What should a student do?','Confirm the formulation used by the school and its recommended text',['Assume it means the same as the triad','Invent a local definition','Omit it from study']],
['A study finds that people exposed to a factor have a higher frequency of an outcome. What can be concluded from this observation alone?','There is an association that requires further assessment before causal conclusions',['The factor has been proved to cause the outcome','Confounding and bias have been excluded','The association applies equally to every population']],
['Why should epidemiologists consider more than one determinant when studying a disease?','Many health outcomes have multiple contributing factors',['Every disease has exactly one cause','Environmental factors are never relevant','Host characteristics always determine the outcome alone']],
['Which is a modifiable environmental determinant mentioned in the study framework?','Housing and ventilation conditions',['A person’s date of birth','A fixed historical event','The name assigned to a disease']],
['The same causal framework can be applied to which health outcomes?','Communicable and non-communicable conditions',['Infectious diseases only','Conditions diagnosed in hospitals only','Diseases with a known vaccine only']],
['A community intervention improves ventilation in an overcrowded setting. Which causal-model element is it primarily changing?','The environment',['The host’s genetic makeup','The pathogen’s classification','The outcome denominator']],
['Which statement about a causal model is most accurate?','It helps organise possible relationships but must be considered alongside evidence',['It independently confirms a diagnosis','It establishes legal notification requirements','It guarantees that an intervention will work']]
],
'epi-measures-prevention': [
['A defined group has 20 new cases during one year among 400 people at risk at the start. What is the one-year incidence proportion?','5%',['0.5%','20%','50%']],
['A survey finds 60 existing cases among 600 people on a specified date. What is the point prevalence?','10%',['1%','6%','60%']],
['Which numerator is used when calculating incidence?','New cases arising during the specified period',['All existing cases regardless of when they began','All deaths from every cause','All people who were ever exposed']],
['Which numerator is used for point prevalence?','All existing cases at the stated point in time',['Only new cases during the previous year','Deaths during the stated period','People who recovered before the survey']],
['What is the key denominator concept for an incidence proportion?','People at risk at the beginning of the defined period',['All cases ever recorded in any year','Person-time accumulated by people who already had the condition','Only people who recovered']],
['When is person-time particularly relevant?','When calculating an incidence rate',['When calculating a simple point prevalence proportion','When counting the total population in a census','When describing a case definition']],
['An outbreak affects 30 people among 150 people who attended an event and were initially at risk. What is the attack rate?','20%',['2%','30%','50%']],
['Why must a reported mortality rate identify its cause, period and denominator?','So readers know which deaths are counted and the population/time basis of comparison',['Because every mortality measure uses the same denominator','So the rate can be interpreted without population information','Because the multiplier alone defines the measure']],
['Which statement correctly distinguishes incidence from prevalence?','Incidence concerns new cases; prevalence concerns existing cases in a defined population',['Incidence counts all existing cases; prevalence counts only new cases','Both always measure deaths','They are interchangeable terms']],
['A screening programme aims to detect a condition early before symptoms become advanced. Which prevention level is this?','Secondary prevention',['Primary prevention','Tertiary prevention','Primordial treatment']],
['Immunisation before a person develops the target infection is an example of:','Primary prevention',['Secondary prevention','Tertiary prevention','Rehabilitation']],
['Rehabilitation intended to reduce disability after a stroke is an example of:','Tertiary prevention',['Primary prevention','Secondary prevention','Case ascertainment']],
['Which activity best represents primary prevention?','Improving community sanitation to reduce exposure to disease risks',['Screening people to detect an early condition','Rehabilitating a person with established disability','Counting deaths after an outbreak']],
['Which activity best represents secondary prevention?','An appropriate screening activity for early detection',['Health education to prevent initial exposure','Long-term rehabilitation after established disease','A census of household size']],
['Why should an epidemiological measure state its population and reference period?','The meaning and comparability of the measure depend on who and when it covers',['The numerator is always self-explanatory','The denominator is optional in population measures','A reference period is needed only for mortality']]
],
'epi-data': [
['Which is an example of an existing source of epidemiological data named in the Teaching Guide?','Census information',['A nurse’s unrecorded impression','A theatre instrument list','A personal social-media timeline']],
['Vital statistics are useful because they provide information about:','Events such as births and deaths in a population',['Only the stock levels of medicines','Only the number of hospital beds','The opinions of one focus group']],
['Disease surveillance is included in the guide as which type of data source?','An existing source of epidemiological information',['A form of surgical treatment','A method of patient counselling only','A measure of staff attendance']],
['Which method is explicitly listed in the Teaching Guide for data collection?','Questionnaire',['Randomised drug prescribing','Surgical observation only','Financial auditing']],
['A researcher compares groups with and without a health outcome to explore prior exposures. Which study approach listed in the guide is relevant?','Case-control study',['A census of all households only','A theatre audit','A single unstructured anecdote']],
['Descriptive epidemiology commonly organises information by which dimensions?','Person, place and time',['Drug, dose and route','Ward, bed and staff grade','Income, expense and balance']],
['What is the main purpose of defining a study population before collecting data?','To clarify who is included and to whom findings may apply',['To guarantee that every participant has the outcome','To avoid defining variables','To remove the need for a denominator']],
['Why are consistent case definitions important when collecting disease data?','They support consistent identification and comparison of cases',['They ensure that all cases have identical severity','They remove the need for quality checks','They make population definitions unnecessary']],
['Which is a data-quality concern?','Missing or inaccurate information in records',['A clearly documented population and period','Consistent use of an agreed case definition','A transparent description of the method']],
['How can missing data affect interpretation?','It may distort estimates if missingness is related to the people or outcomes being studied',['It always makes estimates more accurate','It has no effect on any analysis','It proves that the condition is rare']],
['A team checks records for completeness, consistency and accuracy. What is it assessing?','Data quality',['Disease severity only','The success of a treatment regimen','The legal status of a health facility']],
['What is the purpose of analysing epidemiological data?','To organise and examine information so patterns and relationships can be interpreted',['To replace data collection with assumptions','To guarantee that an association is causal','To conceal variation between groups']],
['Which statement best describes interpretation of epidemiological findings?','Consider the pattern, population, period, data quality and limitations before drawing conclusions',['Report a percentage without its denominator','Assume every observed difference is causal','Ignore missing information if the sample is large']],
['Why might group comparison be useful in epidemiology?','It can help assess whether patterns differ between defined groups',['It removes the need for comparable definitions','It proves causation regardless of study design','It is used only to count the national population']],
['What should a report do when a dataset has important limitations?','Describe the limitations and explain how they may affect conclusions',['Omit limitations to make findings more persuasive','Replace missing values with invented observations','Present estimates as exact regardless of uncertainty']]
]
};
let added=0;
for (const [sectionId, rows] of Object.entries(sets)) {
 const section=course.sections.find(s=>s.id===sectionId); if(!section) throw new Error(`Missing ${sectionId}`);
 const existing=new Set(section.questions.map(q=>q.stem.trim().toLowerCase()));
 for (let i=0;i<rows.length;i++) {
  const [stem,correct,distractors]=rows[i];
  if(existing.has(stem.toLowerCase())) throw new Error(`Duplicate stem ${stem}`);
  const options=[correct,...distractors];
  const shift=(i*3+Object.keys(sets).indexOf(sectionId))%4;
  const rotated=options.map((_,j)=>options[(j+shift)%4]);
  const answer=rotated.indexOf(correct);
  section.questions.push({id:`b2-epidemiology-${sectionId}-${String(i+1).padStart(2,'0')}-s24`,stem,options:rotated,answer,why:`The correct response reflects the epidemiological concepts and curriculum scope stated for ${section.title}.`,why_not:'The other options confuse the measure, model, data source or prevention concept being tested.',source:'MoHCC Registered General Nurse Teaching Guide (2023), pp.140–141; original revision item.',reviewed:false,draft:true,reviewStatus:'unverified; academic and clinical review pending'});
  existing.add(stem.toLowerCase()); added++;
 }
}
data.stage24={title:'Epidemiology expansion — Part 2',added,sections:Object.keys(sets),status:'draft-unverified'};
data.coverage={...(data.coverage??{}),reviewStatus:'not-started'};
fs.writeFileSync(file,`// Stage 24: Epidemiology Part 2 additions; all additions are unverified drafts.\nexport default ${JSON.stringify(data)};\n`);
console.log(`Added ${added} questions`,course.sections.map(s=>`${s.id}:${s.questions.length}`).join(', '));
