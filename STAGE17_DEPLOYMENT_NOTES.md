# Stage 17 deployment notes — do not launch yet

## What changed
- Block II has course-specific section groups and globally unique learner-app IDs.
- 57 Block II MCQ revision drafts are included (three per course). All remain unverified and excluded from formal Block II papers; no Block II written items or papers exist.
- Learner question progress and last-studied topic can sync across the two authorised devices for a licence.
- `/admin` now has a learner-progress summary.

## D1 preparation
1. Back up the existing `sister-tutor-db` database before changing its schema.
2. Run the updated `schema.sql` against the existing D1 database. The `learner_progress` table and indexes are created with `IF NOT EXISTS`; existing licence/device/check-in tables are retained.
3. Confirm the Pages project still has the `DB` binding to `sister-tutor-db`, plus `TOKEN_KEY` and `ADMIN_KEY` secrets.
4. Deploy to a Preview environment first. Do not point paying learners to it until the acceptance checks below pass.

## Preview acceptance checks
- Activate a test licence on device A and answer questions from both blocks.
- Open the same licence on authorised device B and confirm question attempt counts and last studied topic appear after sync.
- Answer questions on both devices, reconnect them in turn, and confirm attempts are aggregated rather than overwritten.
- Disconnect one device, answer questions offline, reconnect and confirm the queued records sync.
- Open `/admin`, enter the admin key, and confirm the learner-progress summary loads.
- Confirm unauthenticated `/api/progress` requests return 401 and inactive/expired/unlinked devices are refused.
- Confirm Block II questions visibly show their unverified warning and do not appear in formal timed papers.

## Security and release limitations
- Progress stores only question attempt/correct counters and last studied topic. Do not add patient-identifiable information.
- The browser still receives the licensed question payload and answer keys for practice/offline convenience. This is not DRM and cannot prevent a determined licensed user from extracting content.
- The admin key is now session-scoped in the browser. Rotate `ADMIN_KEY` if it was previously used on a shared device; old persistent browser copies are cleared when the updated admin page is opened.
- No live Cloudflare deployment, D1 migration, browser/device acceptance, penetration test, payment gateway or merchant onboarding was performed as part of this package.
- Human academic/clinical review remains mandatory. Engineering tests do not approve questions or protocols.
