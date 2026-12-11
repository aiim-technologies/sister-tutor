# Stage 30 — Sister Tutor reviewer workspace

## Build summary

Stage30 adds a role-controlled in-app review workflow to the Stage29 consolidated question bank.

### Reviewable content indexed

- Year I Block I and Block II multiple-choice questions: 2,195
- Existing Year I Block I written questions (short notes and essays): 75
- **Total reviewable records: 2,270**
- All questions remain in their existing unverified/review status unless their source record already said otherwise. Stage30 did not edit content approval flags.

### Reviewer-facing features

- `/reviewer/` activation, sign-in and workspace.
- Search and filters for block, course, question ID, stem and section.
- Paginated question browser (20 records per page; API supports 50).
- MCQ answer key, explanations, distractors and source attribution.
- Written-question prompt, marks and suggested marking outline.
- Separate academic and clinical review decisions: approve, request revision, reject.
- Reviewer comments, current review status and section coverage.
- Section completion is shown only when every item has academic approval and any required clinical approval.

### Administrator features

- `/admin/reviewers.html` creates one-time reviewer invitations and enables/disables accounts.
- Roles: academic, clinical, lead.
- One-time invitations expire after seven days.
- Reviewer account passwords are PBKDF2-HMAC-SHA256 derived (210,000 iterations) with per-account salts.
- Reviewer session tokens use the existing `TOKEN_KEY`; accounts are checked on each API request, so disabling an account revokes access.
- Five failed password attempts trigger a 15-minute account lockout.
- Downloadable `/api/admin/review-export` includes question-level current decisions and the append-only review audit history, with reviewer attribution.

### Approval safeguards

- Review decisions are persisted in D1 tables added by `schema-reviewer.sql`.
- Decisions are separate for academic and clinical review.
- Multiple reviewers' current decisions are treated conservatively: a question is not considered approved for a review type if any recorded reviewer decision is revise or reject.
- The review export identifies candidate question-level flags, but it does not change `reviewed` in source files.
- No Block II module-level approval gates are changed. No timed-paper pools are unlocked. No production deployment occurred.
- The review workspace displays answer keys and source notes to authenticated reviewers. Keep invitations private and prohibit sharing screenshots or question-bank material outside the review team.
- Do not put patient-identifiable information in reviewer comments.

### Deployment requirement

**Apply `schema-reviewer.sql` to the existing Cloudflare D1 database before deploying the Stage30 project.** The migration adds reviewer tables and does not alter the existing licence, device or learner-progress tables. Keep `ADMIN_KEY` and `TOKEN_KEY` configured as Cloudflare secrets. No secrets are included in the archive.

### Known limitations

- Invitations must be sent manually by the administrator; no email delivery is integrated.
- No SSO, MFA, individual question assignment queue or offline review.
- Password reset is not self-service; administrator support is required if a reviewer loses access.
- The review export is a manifest. A content maintainer must inspect evidence and explicitly apply any approved source flags in a separate version-controlled content update.
- Block II course-level academic, clinical, protocol, assessment and release gates remain independent.

## Verification

- `npm run check`: passed.
- `npm test`: 98 passed, 0 failed.
- Inline JavaScript syntax checks for reviewer and administrator pages: passed.
- Reviewer D1 migration executed against an in-memory SQLite engine: passed.
- Reviewer API tests cover authentication, role restrictions, valid question IDs, reviewer invitations, paginated content and written-question review.

## Release status

Engineering package ready for deployment preparation. Not deployed. D1 migration required before deployment. Academic/clinical human review remains pending. Commercial rights clearance remains unresolved.
