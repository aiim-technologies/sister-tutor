import test from 'node:test';
import assert from 'node:assert/strict';
import epidemiology from '../functions/_lib/epidemiology.js';
import block2 from '../functions/_lib/year1-block2.js';

test('Epidemiology is registered as a visible unverified Year I Block II learning draft', () => {
  assert.equal(epidemiology.courseId, 'epidemiology');
  assert.equal(epidemiology.status, 'student-learning-draft-unverified');
  assert.equal(epidemiology.review.academicReviewed, false);
  assert.equal(epidemiology.review.clinicalReviewed, false);
  assert.equal(epidemiology.review.protocolVerified, false);
  assert.equal(epidemiology.review.releaseApproved, false);
  assert.ok(block2.learningModules.some(m => m.courseId === epidemiology.courseId));
});

test('Epidemiology follows the Teaching Guide objectives, pages and exact 12-hour allocation', () => {
  assert.equal(epidemiology.sourceBasis[0].pages, '139–141');
  assert.equal(epidemiology.teachingGuideHours.total, 12);
  assert.equal(epidemiology.teachingGuideHours.topics.reduce((n, x) => n + x.hours, 0), 12);
  const all = JSON.stringify(epidemiology.sections).toLowerCase();
  for (const term of [
    'mortality', 'morbidity', 'population', 'demography', 'endemic', 'pandemic',
    'prevalence', 'rates', 'proportions', 'risks', 'statistics', 'epidemic',
    'quarantine', 'determinants', 'incidence', 'biblical', 'zimbabwe',
    'epidemiological triad', 'epidemiological dyad', 'attack rate',
    'primary prevention', 'secondary prevention', 'tertiary prevention',
    'census', 'vital statistics', 'disease surveillance', 'questionnaires',
    'case-control', 'hiv', 'community-specific'
  ]) assert.ok(all.includes(term), term);
});

test('EDLIZ examples are attributed and current clinical/protocol gaps are not invented', () => {
  const edliz = epidemiology.sourceBasis.find(s => s.title.startsWith('EDLIZ'));
  assert.ok(edliz);
  assert.equal(edliz.pages, '155–156, 220, 252–253, 255');
  const all = JSON.stringify(epidemiology.sections);
  assert.match(all, /District Medical Officer/);
  assert.match(all, /City Health Director/);
  assert.match(all, /T1\/T2/);
  assert.match(all, /contact screening/);
  assert.match(all, /malaria patterns vary geographically/);
  assert.match(all, /does not serve as a complete source of current national HIV prevalence estimates/);
  assert.match(all, /WHO Global Health Observatory/);
  assert.match(epidemiology.studentNotice, /Do not use it to make patient-care, notification or outbreak-control decisions/);
});

test('Epidemiology draft contains no exam items and labels practice numbers as hypothetical', () => {
  assert.deepEqual(epidemiology.written, []);
  assert.deepEqual(epidemiology.papers, []);
  assert.match(epidemiology.studentNotice, /NOT YET VERIFIED/);
  const examples = JSON.stringify(epidemiology.sections.find(s => s.id === 'epi-measures-prevention').workedExamples);
  assert.match(examples, /hypothetical/);
  assert.match(epidemiology.sections.find(s => s.id === 'epi-measures-prevention').caution, /not Zimbabwean disease statistics/);
});
