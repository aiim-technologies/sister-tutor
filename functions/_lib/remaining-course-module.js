// Shared constructor for source-mapped Year I Block II learning drafts.
// It deliberately does not create assessment items or approve clinical content.
export function createRemainingCourse({ courseId, title, guidePages, hours, sourceRole, edliz = [], sections, scopeNote = '' }) {
  return {
    courseId, title, status: 'student-learning-draft-unverified',
    sourceBasis: [
      { title: 'MoHCC Registered General Nurse Teaching Guide, October 2023', pages: guidePages, role: sourceRole },
      ...edliz.map(item => ({ title: 'EDLIZ 2025, 9th Edition', ...item }))
    ],
    review: { academicReviewed: false, clinicalReviewed: false, protocolVerified: false, releaseApproved: false, studentFeedbackMode: 'tutor-mediated; in-app submission not yet implemented' },
    studentNotice: 'LEARNING DRAFT — NOT YET VERIFIED. Available during development for study, testing and student feedback. This is a supplementary revision aid, not a substitute for formal nursing education, current Zimbabwean policy, clinical supervision, approved protocols or competency assessment. It does not authorise diagnosis, prescribing, treatment, procedures or independent clinical decisions. Do not use it to assess or treat a patient. Do not enter identifiable patient information.',
    teachingGuideHours: { total: hours, note: 'Hours are transcribed from the course-specific section of the Teaching Guide. Where the block summary differs, the discrepancy is recorded in the curriculum map rather than silently reconciled.' },
    sections, scopeNote, written: [], papers: []
  };
}
