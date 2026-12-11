# Stage31 release notes

- Adds independent, time-limited reviewer licences.
- Adds configurable licence duration at reviewer invitation.
- Displays reviewer licence status and expiry in administrator management.
- Adds immediate licence revocation from the administrator interface.
- Revocation disables the account and invalidates existing sessions at their next API request; stored password hash is rotated.
- Supports re-licensing an existing reviewer through a fresh invitation and password activation.
- Preserves review decisions and audit history after revocation.
- Adds `schema-reviewer-licence.sql`; apply once after the Stage30 reviewer schema migration.
- No question approval flags changed; no production deployment.
