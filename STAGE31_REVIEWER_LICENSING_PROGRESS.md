# Stage31 — Reviewer licensing and revocation

## Outcome
Stage31 extends the Stage30 reviewer workspace with a time-limited reviewer licence. Reviewer licences are independent of student licences and have a separately recorded issue date, expiry and revocation status.

## Licence lifecycle
- Administrator chooses 7, 14, 30, 60, 90, 180 or 365 days at invitation; default is 30 days.
- The licence period begins when the reviewer activates the invitation and creates their password.
- Administrator can disable/enable the reviewer account or revoke the licence immediately.
- Revocation sets the licence to `revoked`, disables the reviewer account, rotates the stored password hash and clears failed-login lock state.
- Every reviewer API request checks the account and latest licence row. A previously issued signed session therefore stops working on its next API request after revocation.
- To restore access, administrator sends a new invitation to the same email. Activation resets the password and creates a fresh licence, while prior licence and review history records remain available.

## Retained records
Review decisions and append-only audit history are not deleted when a reviewer licence is revoked. This preserves the academic audit trail.

## Security boundary
Revocation prevents future access to the server-side reviewer workspace. It cannot recall content already viewed, copied, photographed or downloaded. The question bank should still be treated as confidential, and reviewer terms should cover confidentiality and permitted use.

## Deployment
1. Confirm Stage30's `schema-reviewer.sql` migration has already been applied to the existing Sister Tutor D1 database.
2. Apply `schema-reviewer-licence.sql` once to that same D1 database. It adds `reviewer_id` and `licence_days` to reviewer invitations and creates `reviewer_licenses`. It does not alter student licence tables or learner progress.
3. Deploy the Stage31 project to a Cloudflare Pages Preview first.
4. Keep the existing `ADMIN_KEY` and `TOKEN_KEY` secrets configured. Never commit or share them.
5. Test invitation, activation, login, expiry, revocation and re-licensing before wider reviewer onboarding.

## Verification
- 101 automated tests passed; zero failed.
- `npm run check` passed.
- Stage30 reviewer schema plus Stage31 licence migration validated together in SQLite.
- No question approval flags were changed.
- No production migration or deployment was performed.
