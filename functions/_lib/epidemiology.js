// Student-facing Epidemiology learning draft for Year I Block II.
// Course structure follows the MoHCC RGN Teaching Guide (October 2023), pp.139–141.
// EDLIZ 2025 is used for Zimbabwe-specific examples of notification, malaria distribution,
// TB and HIV context; treatment regimens and unverified outbreak protocols are excluded.
export default {
  courseId: 'epidemiology',
  title: 'Epidemiology',
  status: 'student-learning-draft-unverified',
  sourceBasis: [
    { title: 'MoHCC Registered General Nurse Teaching Guide, October 2023', pages: '139–141', role: 'Course description, ten objectives, topic sequence, teaching methods and 12-hour allocation' },
    { title: 'Dreyer M, et al. (2003), Fundamental Aspects in Community Health Nursing, Southern Book Publishers', pages: 'As cited in the Teaching Guide bibliography (p.141)', role: 'Recommended community-health nursing reading; the guide cites this source. Public bibliographic descriptions identify demography and epidemiology as tools for assessing community health needs; full text was not supplied for direct verification.' },
    { title: 'Stanhope M and Lancaster J (2004), Community and Public Health Nursing, 6th edition, Mosby', pages: 'As cited in the Teaching Guide bibliography (p.141)', role: 'Recommended community/public-health nursing reading. The sixth-edition contents identify epidemiology as a core community-health framework; full text was not supplied for direct verification.' },
    { title: 'EDLIZ 2025, 9th Edition', pages: '155–156, 220, 252–253, 255', role: 'Zimbabwe-specific HIV context, TB notification and contact screening, notifiable diseases and events, notification channels, and geographic variation in malaria. This draft does not reproduce treatment regimens.' },
    { title: 'WHO Global Health Observatory, Zimbabwe country profile', pages: 'Online indicator: new HIV infections per 1,000 uninfected population', role: 'Supplemental WHO update for the course topic on HIV statistics, distribution and disease burden; the displayed 2025 estimate is identified as an estimate, not a measured count.' }
  ],
  review: { academicReviewed: false, clinicalReviewed: false, protocolVerified: false, releaseApproved: false, studentFeedbackMode: 'tutor-mediated; in-app submission not yet implemented' },
  studentNotice: 'LEARNING DRAFT — NOT YET VERIFIED. Available during development for study, testing and student feedback. It is a revision aid, not a public-health directive, clinical instruction, outbreak-response plan or substitute for formal nursing education and supervised practice. Do not use it to make patient-care, notification or outbreak-control decisions. Follow current authorised Zimbabwean public-health guidance, the Public Health Act and current Ministry of Health and Child Care instructions. Do not enter identifiable patient information.',
  sections: [
    {
      id: 'epi-terms', title: '1. Definitions of key terms', guidePages: [139, 140], hours: 1,
      summary: 'The guide requires students to define epidemiology, mortality, morbidity, population, demography, endemic, pandemic, prevalence, rates, proportions, risks, statistics, epidemic, quarantine, determinants and incidence.',
      keyPoints: [
        'Epidemiology: the study of the distribution and determinants of health-related states or events in specified populations, and the application of that study to control health problems.',
        'Population: a defined group of people considered in a study or public-health activity. The group should be described clearly, for example by place, age range, time period or another relevant characteristic.',
        'Demography: the study of human populations, including their size, composition and changes such as births, deaths and movement. Population information helps describe who may be affected and supports interpretation of health measures.',
        'Morbidity: illness or disease in a population. Mortality: deaths in a population.',
        'Incidence: the occurrence of new cases in a population at risk during a specified period. State the time period and denominator when reporting it.',
        'Prevalence: the proportion of a defined population that has a condition at a specified point or over a specified period. It includes existing cases, not only new cases.',
        'Endemic: the usual or expected presence of a condition in a defined population or area. Epidemic: occurrence of cases above what is normally expected in a defined population, place and period. Pandemic: an epidemic that has spread across multiple countries or regions on a wide scale.',
        'Rate: a measure that relates the frequency of an event to a population and, where appropriate, time. A true rate includes a time component in its denominator.',
        'Proportion: a fraction in which the numerator is included in the denominator; it is often expressed as a percentage.',
        'Risk: the probability that an individual in a defined population will experience an outcome over a stated period.',
        'Statistics: methods for collecting, organising, summarising, analysing and interpreting data.',
        'Determinants: factors that influence health or the occurrence of disease. The course description gives particular emphasis to modifiable environmental factors.',
        'Quarantine: restriction of movement or separation of people who may have been exposed to an infectious disease for the period and under the conditions specified by the competent public-health authority. It is not the same as isolation of a person known to be infected.'
      ],
      caution: 'Terms such as rate, proportion, risk, incidence and prevalence are related but are not interchangeable. Use the numerator, denominator, population definition and time period to explain exactly what a reported measure represents.',
      source: 'MoHCC RGN Teaching Guide (2023), pp.139–140. Definitions are original explanatory study notes.'
    },
    {
      id: 'epi-history', title: '2. History of epidemiology', guidePages: [140], hours: 1,
      summary: 'The guide explicitly asks students to outline the history of epidemiology from biblical times and in Zimbabwe. The cited community-health texts also place epidemiology within the history and development of public and community health nursing.',
      keyPoints: [
        'Historical accounts in biblical texts describe practices such as separation of people with certain visible illnesses and attention to cleanliness. These are historical examples of observation and community protection; they should not be presented as modern scientific epidemiology.',
        'Over time, systematic observation of illness, recording of births and deaths, comparison of populations and investigation of disease patterns contributed to the development of epidemiological methods.',
        'Modern epidemiology uses defined populations, consistent case definitions, reliable data, comparisons and analysis to describe patterns and investigate possible determinants.',
        'For Zimbabwe, the course guide requires a local historical account but does not list named events, dates, institutions or milestones. Students should build this part from tutor-approved Zimbabwean public-health histories, Ministry of Health and Child Care publications, census and vital-registration sources, and archived national reports.',
        'The recommended Dreyer et al. text is described in bibliographic material as covering demography and epidemiology in relation to assessing community health needs. Stanhope and Lancaster (6th edition) includes history of public health nursing and epidemiology within community/public-health nursing. Consult the editions specified by the school for the full historical discussion.'
      ],
      caution: 'A detailed Zimbabwe timeline has not been invented because the supplied Teaching Guide and EDLIZ pages reviewed for this module do not provide one. The academic reviewer should add or approve local milestones and dates from authoritative historical sources.',
      source: 'MoHCC RGN Teaching Guide (2023), pp.140–141; references listed on p.141; bibliographic descriptions of the cited community-health texts.'
    },
    {
      id: 'epi-functions', title: '3. Functions of epidemiology', guidePages: [140], hours: 0.5,
      summary: 'The guide allocates 30 minutes to the functions of epidemiology and describes its purpose as explaining disease causation, prevention and health promotion.',
      keyPoints: [
        'Describe the amount and distribution of illness and other health-related events in a population.',
        'Identify groups, places and periods in which a health problem is more or less common.',
        'Investigate factors that may contribute to health outcomes, including modifiable environmental determinants.',
        'Provide evidence to plan, prioritise and evaluate prevention, health-promotion and healthcare services.',
        'Support early recognition of unusual patterns and inform public-health action through surveillance and investigation.',
        'Help assess whether health programmes and interventions are reaching the populations they are intended to serve.'
      ],
      source: 'MoHCC RGN Teaching Guide (2023), p.139; community-health nursing references listed on p.141.'
    },
    {
      id: 'epi-causation', title: '4. Epidemiological approach to disease causation', guidePages: [140], hours: 2,
      summary: 'The guide names the epidemiological triad and epidemiological dyad and emphasises disease causation, especially modifiable environmental factors.',
      keyPoints: [
        'The epidemiological triad considers the interaction of an agent, a host and the environment. The agent may be biological, chemical, physical or another factor capable of contributing to a health outcome; the host is the person or organism affected; the environment includes external conditions that influence exposure and susceptibility.',
        'A change in one part of the triad can alter the likelihood of disease. For example, environmental conditions may influence whether people encounter an infectious agent, while host characteristics may influence susceptibility or severity.',
        'The epidemiological dyad is commonly taught as the relationship between an agent and a host. The guide names the dyad but does not define its components; confirm the exact formulation used by the school and cited text.',
        'Disease causation is often multifactorial. An observed association between a factor and an outcome does not, by itself, prove that the factor caused the outcome.',
        'Consider modifiable environmental determinants such as water and sanitation, housing, ventilation, food safety, crowding and exposure conditions when relevant to the health problem under study.',
        'The same approach can be applied to communicable and non-communicable health outcomes; epidemiology is not limited to infectious disease.'
      ],
      caution: 'The triad and dyad are conceptual models for organising possible causal relationships. They do not replace disease-specific evidence, national case definitions or a clinician’s assessment.',
      source: 'MoHCC RGN Teaching Guide (2023), p.140; recommended epidemiology and community-health nursing readings cited on p.141.'
    },
    {
      id: 'epi-measures-prevention', title: '5. Major concepts: measures and levels of prevention', guidePages: [140], hours: 2,
      summary: 'The guide lists rates, proportions and risks; measures of incidence; prevalence proportions; attack rate; mortality rates; and primary, secondary and tertiary prevention.',
      keyPoints: [
        'Incidence proportion (risk over a specified period) = number of new cases during the period ÷ number of people at risk at the start of the period × 100. State the period and population.',
        'Incidence rate = number of new cases during a specified period ÷ total person-time at risk during that period. Use this form only when person-time data are available.',
        'Point prevalence proportion = all existing cases at a stated point in time ÷ total population at that point × 100. Period prevalence uses the defined period and the population specified for that measure.',
        'Attack rate is a form of cumulative incidence used in an outbreak investigation: new cases among the population at risk during the outbreak ÷ population at risk at the start of the outbreak × 100.',
        'Cause-specific mortality rate = deaths attributed to a specified cause during a stated period ÷ population at risk or population of interest during that period × a stated multiplier. The denominator and multiplier must be stated.',
        'Primary prevention acts before disease or injury occurs, aiming to prevent its occurrence. Examples include health education and appropriate environmental prevention measures.',
        'Secondary prevention aims at early detection and prompt action to limit progression, such as screening where an appropriate programme exists.',
        'Tertiary prevention aims to reduce complications, disability or impact after a condition has developed, and to support rehabilitation and quality of life.',
        'A proportion has no time dimension unless a period is explicitly defined. A rate describes occurrence in relation to a population and time. Always label the unit, such as percent, per 1,000 or per 100,000.'
      ],
      workedExamples: [
        { label: 'Incidence proportion (hypothetical)', calculation: '25 new cases ÷ 1,000 people at risk × 100 = 2.5% during the stated year.' },
        { label: 'Point prevalence (hypothetical)', calculation: '40 existing cases ÷ 2,000 people in the population × 100 = 2% at the stated date.' },
        { label: 'Attack rate (hypothetical)', calculation: '30 new cases ÷ 150 exposed people at risk × 100 = 20% during the outbreak.' },
        { label: 'Cause-specific mortality (hypothetical)', calculation: '5 deaths ÷ 10,000 people × 1,000 = 0.5 deaths per 1,000 people during the stated period.' }
      ],
      caution: 'All worked-example numbers are invented solely for arithmetic practice and are not Zimbabwean disease statistics. For official reporting, use the denominator, case definition, period and multiplier prescribed by the relevant surveillance system.',
      source: 'MoHCC RGN Teaching Guide (2023), p.140. Formula explanations are original study support aligned to the listed measures.'
    },
    {
      id: 'epi-data', title: '6. Collection, analysis and interpretation of epidemiological data', guidePages: [140, 141], hours: 2,
      summary: 'The guide lists census, vital statistics, epidemiological research and disease surveillance as existing data sources, plus informal investigation. It names questionnaires, analytic methods, group comparison, descriptive epidemiology and case-control studies.',
      keyPoints: [
        'Census data describe the population and provide denominators for some population measures. Check the census year and whether the population definition matches the question.',
        'Vital statistics include records of events such as births and deaths. Completeness, accuracy and timeliness affect how confidently the data can be interpreted.',
        'Epidemiological research produces data for describing health outcomes and investigating possible determinants.',
        'Disease surveillance involves ongoing collection, analysis, interpretation and communication of health information to support public-health action. Use the current authorised system and reporting definitions.',
        'Informal investigation may provide early contextual information, but observations should be documented carefully and not treated as verified population estimates.',
        'Questionnaires can collect structured information from participants. Questions should be clear, relevant, respectful and appropriate to the study purpose.',
        'Descriptive epidemiology organises information by person, place and time. It helps answer who is affected, where and when patterns occur.',
        'Analytic epidemiology compares groups or exposures to investigate possible explanations for observed patterns. Group comparisons must consider differences between the groups and other possible explanations.',
        'A case-control study begins by identifying people with an outcome (cases) and an appropriate comparison group without that outcome (controls), then compares previous exposures. Selection of cases and controls and accurate exposure measurement are important.',
        'Analysis tools may include tables, graphs, simple calculations and appropriate statistical methods. Select a tool that fits the type and quality of data.',
        'Interpretation considers the size and direction of a pattern, the population and period studied, data quality, missing information, possible bias and whether the result is consistent with other evidence.',
        'Promoting data use means communicating findings clearly to the people who can use them for planning, prevention, service improvement and evaluation.'
      ],
      source: 'MoHCC RGN Teaching Guide (2023), pp.140–141; Stanhope and Lancaster (2004) is listed as a recommended community/public-health nursing reference.'
    },
    {
      id: 'epi-healthcare-use', title: '7. Use of epidemiological findings in healthcare', guidePages: [141], hours: 0.5,
      summary: 'The guide allocates 30 minutes to applying epidemiological findings in the provision of health care.',
      keyPoints: [
        'Use population information to identify priority health needs and groups who may need additional services.',
        'Use patterns by person, place and time to guide further assessment, prevention planning and health education.',
        'Use reliable data to support resource planning, service organisation and monitoring of programme performance.',
        'Explain findings in accessible language and include uncertainty and data limitations so that decisions are not based on misleading precision.',
        'Protect confidentiality. Public-health analysis should use appropriately de-identified or aggregated information when individual identity is not required.'
      ],
      source: 'MoHCC RGN Teaching Guide (2023), p.141; community-health nursing references listed on p.141.'
    },
    {
      id: 'epi-epidemics', title: '8. Epidemics and their management', guidePages: [141], hours: 2,
      summary: 'The guide requires students to identify and manage an epidemic and allocates two hours to epidemic management. EDLIZ 2025 provides Zimbabwe-specific information about notifiable diseases and public-health events.',
      keyPoints: [
        'An epidemic is an occurrence of cases above the level normally expected in a defined population, place and period. Whether an event meets the operational threshold depends on the disease, setting and public-health authority’s definition.',
        'Recognition depends on noticing an unusual pattern, verifying the information and comparing the observed occurrence with what would normally be expected. A cluster may warrant investigation even before an event is formally declared an epidemic.',
        'The general learning sequence is to recognise and report a suspected unusual event; verify the diagnosis and available information; establish the applicable case definition with public-health authorities; describe cases by person, place and time; investigate possible sources and exposures; support authorised control measures; communicate findings; and continue monitoring.',
        'This sequence is a high-level learning framework only. The guide names “steps in managing an epidemic” but does not print a Zimbabwe outbreak-response algorithm or case thresholds in the course outline.',
        'EDLIZ 2025 states that specified infectious diseases and events of public-health importance are notifiable under the Public Health Act. Its examples include cholera, COVID-19, diphtheria, hepatitis, meningococcal meningitis, plague, rabies, typhoid and viral haemorrhagic fevers. TB and leprosy use their specified programme forms.',
        'EDLIZ 2025 (pp.252–253) states that suspected and laboratory-confirmed cases of the listed diseases should be notified immediately to the District Medical Officer or City Health Director by the fastest means available, followed by the relevant form. It describes T1/T2 forms for the listed diseases and separate TB and leprosy notification forms.',
        'EDLIZ 2025 identifies TB as a public-health problem requiring notification and highlights contact screening, notification, registration, record keeping and contact tracing as important programme activities (p.220).',
        'EDLIZ 2025 notes that malaria patterns vary geographically in Zimbabwe (p.255), illustrating why place and population context matter when interpreting disease occurrence.'
      ],
      caution: 'The EDLIZ notification instructions are reproduced as the 2025 source states them, not certified as the latest legal or operational version. Before acting, confirm the current Public Health Act requirements, Ministry of Health and Child Care circulars, district reporting channels, forms and case definitions. This module does not provide disease-specific thresholds, specimen instructions, isolation periods or treatment protocols.',
      source: 'MoHCC RGN Teaching Guide (2023), p.141; EDLIZ 2025, pp.220, 252–255.'
    },
    {
      id: 'epi-hiv', title: '9. Epidemiology in relation to HIV/AIDS', guidePages: [141], hours: 1,
      summary: 'The guide specifies HIV statistics, distribution, disease burden, WHO updates and community-specific reports. EDLIZ 2025 provides clinical context but does not serve as a complete source of current national HIV prevalence estimates.',
      keyPoints: [
        'Describe HIV patterns using a clearly defined population, age group, sex or other relevant characteristic, geographic area and reference year.',
        'Distinguish prevalence (people living with HIV in a population) from incidence (new infections over a stated period). Do not compare values that use different age groups, denominators, units or years as if they were equivalent.',
        'Disease burden may be described using new infections, people living with HIV, AIDS-related deaths, service coverage and other indicators. Each indicator answers a different question.',
        'EDLIZ 2025 (pp.155–156) notes that HIV infection can remain asymptomatic for many years in some people, while clinical presentation varies and children may progress more rapidly if treatment is delayed. It also emphasises HIV counselling and testing and prevention of further transmission.',
        'For a dated WHO example, the WHO Global Health Observatory country profile lists Zimbabwe’s 2025 estimate of new HIV infections as 0.89 per 1,000 uninfected population, with an uncertainty interval of 0.71–1.2. This is an estimate for that indicator and year, not an HIV prevalence percentage or a count of all new infections.',
        'The WHO country profile also presents cause-of-death estimates and notes limitations in Zimbabwe death-registration data; mortality estimates should therefore be interpreted with the stated caution and not treated as exact observed counts.',
        'Community-specific reports can show differences hidden by a national average. Check how each report defines the population, geographic area, year, indicator and uncertainty range.',
        'Use the most recent WHO, UNAIDS and Zimbabwe National AIDS Council reports available at the time of teaching. Record the publication date and data year; do not silently replace one source’s estimate with another.'
      ],
      caution: 'HIV estimates are revised as new information and methods become available. The WHO value above is a dated teaching example, not a permanent fact or a substitute for the latest Zimbabwe national HIV estimates. EDLIZ 2025 does not provide a complete set of national HIV prevalence, incidence and community-specific statistics in the pages used here.',
      source: 'MoHCC RGN Teaching Guide (2023), p.141; EDLIZ 2025, pp.155–156; WHO Global Health Observatory, Zimbabwe country profile (indicator year 2025, accessed 10 December 2026).'
    }
  ],
  studyPrompts: [
    'Define each key term listed on pages 139–140 of the Teaching Guide and give a suitable public-health example.',
    'Explain why demography is important when calculating and interpreting population health measures.',
    'Describe the history of epidemiology from biblical times and outline a Zimbabwean public-health timeline using tutor-approved historical sources.',
    'Explain the functions of epidemiology in prevention, health promotion, service planning and evaluation.',
    'Draw and explain the epidemiological triad. Describe the dyad using the terminology adopted by your school.',
    'Calculate incidence proportion, prevalence proportion, attack rate and mortality rate from a set of clearly defined hypothetical data.',
    'Distinguish descriptive epidemiology from analytic epidemiology and explain the purpose of a case-control study.',
    'List the data sources and collection methods specified in the Teaching Guide. Explain how poor data quality can affect interpretation.',
    'Using EDLIZ 2025, explain why prompt notification of notifiable diseases and events is important. Identify the source pages and confirm current procedures before operational use.',
    'Compare HIV incidence and prevalence and explain why HIV statistics must include a year, population and denominator.'
  ],
  teachingGuideHours: { total: 12, topics: [
    { topic: 'Definition of key terms', hours: 1 }, { topic: 'History of epidemiology', hours: 1 },
    { topic: 'Functions of epidemiology', hours: 0.5 }, { topic: 'Epidemiological approach to disease causation', hours: 2 },
    { topic: 'Major concepts of epidemiology', hours: 2 }, { topic: 'Collection, analysis and interpretation of data', hours: 2 },
    { topic: 'Use of epidemiological findings in healthcare', hours: 0.5 }, { topic: 'Epidemics and their management', hours: 2 },
    { topic: 'Epidemiology in relation to HIV/AIDS', hours: 1 }
  ] },
  written: [],
  papers: [],
  coverage: { sourceStatus: 'teaching-guide-and-selected-EDLIZ-mapped', reviewStatus: 'not-started', contentStatus: 'student-learning-draft-available-pending-human-review', note: 'Student-accessible unverified revision draft. No MCQs, essays, short notes, marking outlines or formal papers have been created. Academic review, clinical/public-health review, source-version verification and explicit release approval are required before formal assessment or operational use.' }
};
