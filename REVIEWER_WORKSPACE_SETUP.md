# Sister Tutor Reviewer Workspace — Stage30

## What it provides

- `/reviewer/`: reviewer invitation activation, sign-in, question browser, academic/clinical review decisions, comments and section progress.
- `/admin/reviewers.html`: administrator-only reviewer invitations and account enable/disable.
- `/api/admin/review-export`: administrator-only downloadable review manifest and decision history.
- Separate reviewer roles: `academic`, `clinical`, `lead` (lead may submit both review types).
- Individual question decisions: `approve`, `revise`, `reject`; later decisions by the same reviewer update the current decision while an append-only audit row is retained.

## Required deployment migration

Before deploying this build to the production Pages project, apply `schema-reviewer.sql` and then `schema-reviewer-licence.sql` to the same Cloudflare D1 database already used by Sister Tutor. This migration only adds reviewer-specific tables; it does not alter licences, devices or learner progress.

Keep existing `ADMIN_KEY` and `TOKEN_KEY` Cloudflare Pages secrets configured. Do not place either secret in the repository or send them to reviewers.

## Invite reviewers

1. Deploy the application and apply the D1 migration.
2. Sign in at `/admin/` with the existing administrator key.
3. Open **Manage question reviewers**.
4. Create an invitation with the reviewer's name, email and role.
5. Send the one-time invitation code privately. It expires after seven days and is displayed only once.
6. The reviewer visits `/reviewer/`, activates the account with the code and creates a password of at least 12 characters.
7. The reviewer signs in. Each invitation specifies a reviewer-licence duration (7–365 days; default 30), which starts when the reviewer activates the account. Sessions last up to seven days, but every API request rechecks the licence status and expiry. Disabling the account blocks access; revoking the licence immediately invalidates existing sessions, disables the account and rotates the password hash. To grant access again, issue a fresh invitation to the same email; activation creates a new licence and password.

## Review process

- Academic reviewers can submit academic decisions only.
- Clinical reviewers can submit clinical decisions only.
- Review leads can submit both.
- For each item, reviewers inspect the stem, four options, keyed answer, explanation and source attribution; they choose Approve, Request revision or Reject and add comments.
- Section coverage reports the number of questions with academic and clinical approvals. It is a progress indicator, not course release approval.
- The administrator can download `/api/admin/review-export` using the `x-admin-key` header. It includes current decisions and audit history.

## Approval safeguards and limitations

- Review decisions are stored in D1 and do not silently modify bundled source files.
- The export identifies candidates for a `reviewed: true` flag only when the academic decision is approved and, for risk-tagged questions, clinical review is also approved. A content maintainer must inspect the evidence and explicitly apply flags in a reviewed source update.
- Licence revocation blocks server access; it cannot erase content a reviewer has already viewed, downloaded or photographed. Treat question-bank access as confidential. The dashboard does not grant formal assessment or production release. Block II course-level gates (`academicReviewed`, `clinicalReviewed`, `protocolVerified`, `assessmentReviewed`, `releaseApproved`) remain separate and must be completed through the established controlled release process.
- Reviewer licences are separate from student licences. They are time-limited and independently revocable. Do not issue administrator credentials to reviewers.
- The current dashboard displays the bundled question-bank answer key to reviewers. Treat access as confidential; reviewers should not use personal screenshots or share question-bank content outside the review team.
- This is an initial reviewer workspace. It does not yet provide SSO, MFA, automated email delivery, reviewer assignment queues, or offline review.

## Security and privacy

Reviewer passwords are salted and derived with PBKDF2-HMAC-SHA256 (210,000 iterations). Reviewer sessions are HMAC-signed with the existing `TOKEN_KEY`. Invite codes are stored as SHA-256 hashes. API responses are `no-store`. Reviewer data contains reviewer identity, decisions and comments only; do not enter patient-identifiable information in comments.
