import test from 'node:test';
import assert from 'node:assert/strict';
import block2 from '../functions/_lib/year1-block2.js';
import basic from '../functions/_lib/basic-plastic-surgery.js';

test('Basic and Plastic Surgery draft follows guide scope and remains unapproved', () => {
  assert.equal(basic.courseId, 'basic-plastic-surgery');
  assert.equal(basic.status, 'draft-review-required');
  assert.equal(basic.review.reviewed, false);
  assert.equal(basic.review.releaseApproved, false);
  assert.deepEqual(basic.itemBank.mcqs, []);
  assert.deepEqual(basic.itemBank.shortNotes, []);
  assert.deepEqual(basic.itemBank.essays, []);
  assert.ok(basic.sections.length >= 8);
  assert.equal(block2.learningModules[0].courseId, basic.courseId);
  assert.equal(block2.status, 'student-draft-available; formal-assessment-locked');
});

test('burn protocol summary preserves EDLIZ 2025 figures and sequence', () => {
  const burns = basic.sections.find(s => s.id === 'burns');
  assert.deepEqual(burns.edlizPages, [479, 488]);
  const all = [...burns.protocol.firstAid, ...burns.protocol.assessmentAndReferral, ...burns.protocol.fluidResuscitation].join('\n');
  for (const value of ['25°C for 15–30 minutes', 'at least 20 minutes', '10 mL/kg/hour for 12 hours', '8 mL/kg/hour', '4 × weight in kg × area of burn %', '3.5 × weight in kg × area of burn %', '45% for adults and 35% for children']) assert.ok(all.includes(value), `missing source value: ${value}`);
  assert.ok(burns.protocol.authority.includes('EDLIZ 2025'));
  assert.ok(burns.clinicalCaution.includes('not a bedside chart'));
});

test('clinical protocols are not silently invented for shock or haemorrhage', () => {
  const shock = basic.sections.find(s => s.id === 'shock');
  const haemorrhage = basic.sections.find(s => s.id === 'haemorrhage');
  assert.ok(shock.safetyNote.includes('No drug, fluid or dose algorithm has been invented'));
  assert.ok(haemorrhage.safetyNote.includes('current authorised emergency protocol'));
});
