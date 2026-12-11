# Sister Tutor

Know it before Sister asks. The installable revision app for Zimbabwean
student nurses on the RGN curriculum.

## What is here

    public/              index.html, app.js, papers.js, styles.css, sw.js, manifest
    functions/api/       activate.js, checkin.js, content.js, progress.js, health.js, admin/licences.js, admin/progress.js
    functions/_lib/      signed-token helper and server-bundled study content
    schema.sql           licence, device, check-in and learner-progress tables

## Deploying

Cloudflare Pages watches this repo. Push to `main` and it rebuilds.
Framework preset **None**, build command **empty**, output directory **public**.

## Secrets to set in Pages

| Name | What it is |
|---|---|
| `TOKEN_KEY` | random string, `openssl rand -base64 48` |
| `ADMIN_KEY` | the key the admin screen asks for once |

The admin API is protected by `ADMIN_KEY`, not by Cloudflare Access, so an
Access login redirect cannot break it. Access can still guard `/admin` itself;
if it does, remove any Access application covering `/api/admin`.

## First run

1. Create the D1 database `sister-tutor-db`, run `schema.sql`.
2. Bind it as `DB` for Production and Preview.
3. Set `TOKEN_KEY` and `ADMIN_KEY`, redeploy.
4. Open `/api/health`, expect `"db": "connected"`.
5. Open `/admin`, enter the admin key once, issue the first licence.

## Themes

Two themes, Night shift (default) and Clinic light, switched from the header
or the Me tab. The choice is stored per device. `?theme=light` forces one.

## Content

`functions/_lib/year1-block1.js` bundles the Year I Block I study content for server-side delivery.
Every question carries a `source` and a `reviewed` flag; unreviewed items show
a visible flag and must stay out of paid papers until signed off.

## Engineering baseline and tests

The v19 baseline includes a Node.js test suite. Run it before and after changes:

```sh
npm test
npm run check
```

`npm test` exercises content structure, question identifiers, paper definitions, token signing/verification, and the licence check-in endpoint. `npm run check` performs JavaScript syntax checks for the browser app and Pages Functions.

Licence check-in now verifies the signed device-bound session token before querying or updating licence records. `TOKEN_KEY` must be configured as a secret of at least 32 characters; the endpoint fails closed if it is missing or too short. Activation and check-in share the same token-signing implementation.

The Year I Block I question bank is bundled server-side and delivered through the authenticated `/api/content` endpoint. The student app checks the licence before requesting it. Offline browser storage is a convenience, not DRM. Live Cloudflare deployment and browser/device acceptance testing are still required before paid launch.

### Authenticated content delivery (Stages 2A–2B)

The `GET /api/content` endpoint requires `Authorization: Bearer <licence-token>` and `X-Device-Id`. It validates the signed token, active licence, expiry and device association, then returns the server-bundled content. The full question bank is no longer stored under the public static asset directory. The student app calls this endpoint after activation. Previously downloaded content can remain in browser storage for offline revision until the licence expiry date; this is a usability measure, not DRM.

The student app now uses the authenticated endpoint; the old public JSON asset has been removed. The resettable browser-only trial was disabled pending a server-controlled trial design. Previously downloaded content may remain in browser storage until licence expiry; this is not copy protection.

### Exam content approval (Stage 3)

Formal timed papers include only questions and written items explicitly marked `reviewed: true`. Missing or false flags are excluded. A paper is unavailable until enough approved items exist. See `REVIEW.md` for the current inventory and reviewer workflow. Automated tests verify the approval gate; they do not approve academic or clinical content.


## Curriculum blocks

The curriculum registry is in `functions/_lib/curriculum.js`. Year I Block I remains the default delivery package. Year I Block II is registered as a student-draft package with all 19 course learning modules available to licensed students when the development visibility setting is enabled. All modules remain unverified; formal assessment generation is locked until human review and explicit approval. See `CURRICULUM_BLOCK2_INTAKE.md` and `REVIEW.md` for source and review requirements.

### Year I Block II status

The Year I Block II syllabus index and all 19 course learning drafts have been mapped from the MoHCC October 2023 RGN Teaching Guide. Stage 17 adds 57 draft MCQs (three per course) attached to representative learning sections. All remain unverified and are for revision/testing only; written items and formal Block II papers remain locked pending human academic/clinical review and explicit approval. See `CURRICULUM_BLOCK2_INTAKE.md` for source mapping, discrepancies and review rules.


## Student access to unverified Block II learning drafts

Licensed students can access all 19 Year I Block II revision drafts from the authenticated content response. Every such section is visibly labelled as an unverified learning draft and warns against using it as clinical instruction. This access is intentionally separate from approval for formal assessments: Block II questions and papers remain unavailable until the required academic review, clinical review, protocol verification and explicit assessment/release approvals are complete. Student comments are currently routed through the tutor/reviewer process; direct in-app feedback submission is not implemented in this build.

### Development visibility control
During development, open **Me → Development visibility** to show or hide unverified learning drafts on the current device. The default is **Shown**. This is a local display preference only; it does not approve content, alter reviewer flags, or permit unverified items into formal examinations. It is not a production security control.


### Stage 17 learner progress and Block II assessment drafts

- Block II sections now have internal group labels and globally unique app identifiers (`courseId--sectionId`), preventing cross-course section collisions. The Learn screen includes direct Block I/Block II navigation anchors.
- Added a D1 `learner_progress` table scoped by licence, authorised device and question ID. The API validates the signed licence token, active licence, expiry and device association. Per-device counters are retained separately so attempts on two authorised devices can be aggregated without overwriting each other.
- The app queues progress locally while offline, synchronises in batches when connected, and restores the latest studied topic across devices. The Me tab shows learner progress; `/admin` includes a licence-level progress summary.
- Progress contains question attempt/correct counts and the last studied topic only. It does not store patient details. Written-score sync and section-read completion are not yet included.
- The administrator key is now held in session storage rather than persistent local storage. It still requires careful handling; rotate the `ADMIN_KEY` secret if it has ever been used on a shared device.
- Generated 57 source-mapped Block II draft MCQs. Every item has a source reference, rationale and `reviewed: false`; the modules' academic/clinical review and release flags remain false. These are starter coverage items, not a completed examination bank.
- Before deploying, run the updated `schema.sql` against the Cloudflare D1 database. Existing databases need the new `learner_progress` table created before the progress endpoints can work.
- Verification: 73 automated tests pass and `npm run check` passes. Live Cloudflare D1, browser/device and production acceptance testing have not been performed.

## Reviewer workspace (Stage 30)

- Reviewer sign-in and question review: `/reviewer/`
- Administrator reviewer invitations/accounts: `/admin/reviewers.html`
- Apply `schema-reviewer.sql` to the existing D1 database before deploying Stage 30.
- Keep the existing `ADMIN_KEY` and `TOKEN_KEY` secrets configured; never commit or share them.
- Reviewers receive individual one-time invitations from the administrator. Roles are academic, clinical or review lead.
- Review decisions and comments are stored in D1 with an audit history. Download the administrator review manifest from the reviewer administration page.
- The dashboard does not automatically change `reviewed` flags or open formal assessments. See `REVIEW.md` and `REVIEWER_WORKSPACE_SETUP.md`.
