import block1 from './year1-block1.js';
import block2 from './year1-block2.js';

// Central registry for the supported curriculum packages. A block becomes
// selectable only when its content is populated, tested and human-approved.
export const curriculum = Object.freeze({
  'year1-block1': Object.freeze({ id: 'year1-block1', year: 1, block: 1, status: 'available', content: block1 }),
  'year1-block2': Object.freeze({ id: 'year1-block2', year: 1, block: 2, status: 'available', content: block2 })
});

export const defaultCurriculumId = 'year1-block1';
export function getCurriculum(id = defaultCurriculumId) {
  return Object.prototype.hasOwnProperty.call(curriculum, id) ? curriculum[id] : null;
}
