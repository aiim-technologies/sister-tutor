# Sister Tutor: review, fixes and test report

Stage 32 · 11 December 2026 · prepared for the Sister Tutor owner

This is the written review you asked for: accuracy, applicability, commercialisation prospects and UI
compactness, plus what was fixed and how it was tested from the student, reviewer and admin sides.
Every number below was measured or run, not estimated, except where it says otherwise.

---

## 1. What was reviewed

| Item | Detail |
|---|---|
| Build reviewed | `sister-tutor-stage31.zip` (Cloudflare Pages: static `public/` + Pages Functions + D1) |
| Source of truth for content | MoHCC Registered General Nurse Teaching Guide, October 2023 (Year I Block I pp.22-45, Block II pp.45-156) and EDLIZ 2025, 9th edition (pp.19-31, 273-287, 549-578) |
| Authority for A&P edits | The Anatomy and Physiology textbook the Teaching Guide prescribes: Waugh and Grant, **Ross and Wilson Anatomy and Physiology in Health and Illness** |
| Content size now | 26 courses, **252 topics**, **2,246 MCQs**, 59 written questions with marking outlines |
| Test suite | **118 automated tests** (unit + integration against the real schema), **20 student browser tests**, **9 admin/reviewer browser tests** |

Method: the app's real Pages Functions were run against a real SQLite database built from the app's own
schema files, and the real UI was driven in headless Chrome at a 390 x 844 phone viewport. Nothing was
judged from reading the code alone.

---

## 2. Accuracy

### 2.1 Reviewer licensing was genuinely broken (now fixed)

Your report was correct, and the cause was not your token. Eight separate defects:

1. **Invitation codes were case- and whitespace-sensitive with no trimming.** A code pasted from WhatsApp with a
   trailing space or newline failed with a bare "Invalid or expired invitation". Mobile keyboards also
   auto-capitalised the first letter, silently corrupting a case-sensitive code.
2. **Activation crashed when two invitations existed for one email.** The second invite produced a duplicate
   reviewer row and a `UNIQUE` failure on the licence insert, returning an opaque 500.
3. **Licence lookup had no tiebreak.** `ORDER BY issued_at DESC LIMIT 1` could return the *revoked* licence row
   when a re-licence happened in the same second, locking a correctly licensed reviewer out.
4. **Errors were indistinguishable.** Unknown code, used code, expired code and a missing migration all looked
   the same to the reviewer.
5. **Account state leaked before the password was proven.** "Account disabled" was returned for a wrong password.
6. **Revoking a licence left the password valid.** The reviewer could not get in but the credential stayed live.
7. **Enabling a reviewer silently restored an account with no valid licence**, so the reviewer saw a confusing
   refusal after the admin had just "fixed" it.
8. **A missing migration returned a bare 500**, so the admin panel simply appeared broken.

All eight are fixed and each now has a regression test. The full lifecycle (invite, activate, sign in, call the
API, revoke, re-invite, re-licence) passes end to end in a real browser, and the reviewer is now returned to
the sign-in screen with the actual reason ("Your reviewer licence was revoked...") instead of a silent failure.

### 2.2 Anatomy and Physiology was thin against Ross and Wilson (now improved)

An automated audit of the A&P course against the guide's own topic list and Ross and Wilson found a
**guide-term coverage of 54%**. The biggest holes:

- **Muscular system** named no muscles at all. The guide explicitly lists the facial muscles, mastication,
  neck, upper limb, back, respiratory, abdominal wall (with the inguinal canal), pelvic floor and lower limb.
- **Joints** never taught the movement vocabulary the guide requires: flexion, extension, abduction,
  adduction, circumduction, rotation, pronation, supination, inversion, eversion.
- **Skin** omitted healing by first and second intention and the local and systemic factors that delay healing.
- **Cardiovascular** had no conducting system, cardiac cycle or blood pressure control.
- **Respiratory** had no Boyle's, Dalton's or Henry's law, and no external vs internal respiration, although
  the guide names all three laws as objectives.
- **Cells** had no mutation, bulk transport, or the sodium-potassium pump ratio.

**Coverage is now 76 of 77 audited guide terms (99%)**, with 44 new MCQs and 52 new note lines, all sourced to
the guide page and Ross and Wilson. Answer positions were rebalanced (new items spread A/B/C/D 12/11/11/10) so
students cannot exploit a letter pattern.

### 2.3 EDLIZ 2025 gaps (partly closed, some remain)

Audited against EDLIZ pages supplied with the review. **Asthma was completely absent**, which mattered because
EDLIZ 2025 lists the asthma changes among its headline changes for this edition.

Fixed: a new A&P topic *Asthma: what EDLIZ 2025 changed* (9 MCQs) covering no-SABA-monotherapy, the extra ICS
puff with each reliever, ASSESS-ADJUST-REVIEW, control classes, the Asthma Action Plan and ACT, spacer advice
for under-3s, no routine antibiotics for wheeze, and excluding TB and PCP. Also a new First Aid topic on snake
bite, scorpion sting and mushroom poisoning from EDLIZ p.566 (7 MCQs), including the 20WBCT and the boomslang
exception for polyvalent antivenom.

Every one of the 21 claims was transcribed against the supplied EDLIZ page text and marked VERIFIED. One
claim I had written from general knowledge ("silent chest") was **removed** because the supplied page did not
support it. Nothing was invented to fill a gap.

**Still missing** and worth adding in the next content pass: pneumonia antibiotic first-line and the
penicillin-allergy alternative (EDLIZ p.273); surgical prophylaxis timing, a single dose 10 to 15 minutes
before incision (p.31); the VEN classification and A/B/C/S availability levels (p.19); and first-line ART,
tenofovir with dolutegravir (p.23).

### 2.4 The single biggest accuracy risk: nothing is clinically signed off

**0 of 2,246 questions carry `reviewed: true`.** The app is honest about this (every Block II course is labelled
`student-learning-draft-unverified` and shows a student notice), and that honesty is a strength. But it also
means the content is currently a draft in front of real students. This is the one thing that must change before
you charge money, and it is also the strongest argument for the reviewer workspace you have already built.

Two specific accuracy hazards to keep in mind:

- **Clinical protocol content is the liability, not the anatomy.** Anatomy questions can be wrong and a student
  loses a mark. A wrong drug, dose, fluid rate or triage threshold can hurt a patient. Keep protocol content
  behind the reviewer gate, keep it principles-only (as the Stage 32 additions deliberately are), and never let
  a student-facing item become a treatment instruction.
- **Copyright.** Ross and Wilson is a commercial textbook. Paraphrased teaching notes with a citation are
  normal academic practice; copying its tables, figures or question banks is not. The current notes cite
  sources rather than reproducing them, which is the right side of the line. Keep it that way.

---

## 3. UI compactness (your main complaint, fixed and measured)

Your specification: Year I containing collapsible Block I and Block II, topics grouped under collapsible
categories, everything collapsed at log-in, and the same structure in Learn, Notes and Test.

Delivered as one shared component (`public/tree.js`) used by all three tabs, so they cannot drift apart:

```
Year I
  Block I        (7 courses)
    Anatomy and Physiology
      Foundations
      Support and movement
      Circulation and breathing
      ...
        The cell
        Tissues
  Block II       (19 courses)
    Trauma and Emergency Care and Toxicology
      Sections 1 to 5
      Sections 6 to 10
```

Block II needed one judgement call: its 191 sections all carry a generic "Core learning" style label, which
would have produced 19 courses each with one meaningless category. They are instead grouped into **guide-numbered
parts of at most five topics** ("Sections 1 to 5"), which matches how students actually revise.

**Measured on a 390 x 844 phone viewport, before and after:**

| Screen | Before (flat list) | After (collapsed tree) | Reduction |
|---|---|---|---|
| Learn | 5,880 px tall, 18 rows on the first screen | **931 px**, 1 row | **84% shorter** |
| Notes | 23,129 px tall, 250 rows visible | **844 px**, 0 rows visible | **96% shorter** |
| Test | 23,620 px tall, 254 rows visible | **881 px**, 4 rows | **96% shorter** |

Notes and Test previously required scrolling through roughly 250 items before you could find anything. They now
open as a single "Year I" bar, one tap from the two blocks.

Also fixed in this pass: the topic row was 64 px tall and is now 44 px, so an opened category shows about a
third more content on one screen.

Two behaviours worth knowing:

- **All collapsed on every fresh sign-in**, as you specified. Open state is kept in `sessionStorage` only, so it
  survives opening a topic and coming back, but is forgotten when the app is closed. It is deliberately never
  written to `localStorage`, which would have remembered state across sign-ins.
- **Collapse all / Show blocks** buttons sit above every tree, and closing a parent also collapses its children
  so re-opening it shows a tidy list rather than a wall of previously opened sections.

---

## 4. Applicability

Strong, and better than most edtech because it is built around the actual documents the course is examined on.

- **Curriculum alignment is real, not approximate.** The tree follows the guide's own course and topic sequence
  and its hour allocations, so a student revising "what Sister will teach this week" lands in the right place.
- **It works on the phones students actually own.** Offline shell via a service worker, installable to the home
  screen, no app store, tiny payload. This matters for Zimbabwean bandwidth and data cost.
- **The three-mode design (Learn, Notes, Test) matches how students revise**: read, drill, then sit a timed paper.
  The written-practice mode with marking outlines is the part that maps most directly onto the RGN exams.
- **The reviewer workspace is a genuine differentiator**, not a bolt-on: 2,270 mapped items with answer keys
  gated behind an active licence, per-item decisions, and an export. That is the machinery a nursing school
  needs to put its name to the content.
- **Weak spot:** no lecturer or tutor view of a *cohort*. A school cannot currently see "my 40 students, their
  weak topics, who has not logged in". That is the single most requested feature in institutional sales.

---

## 5. Commercialisation prospects

Honest assessment: the product is well positioned and the timing is good, but it is not yet sellable to
institutions until content is clinically signed off.

**Market evidence.** Government has reportedly raised nurse training intakes from 400 to over 600 per session,
with a stated target of training 7,000 health workers. Even discounting that heavily, the addressable base is
several thousand students in training at any time, concentrated in a known list of nursing schools, all sitting
the same exams, all reachable through the same WhatsApp groups. That is an unusually clean market: one
curriculum, one language, one exam, high fear of failure, low-cost distribution.

**Unit economics are excellent.** Cloudflare Pages and D1 on the free or near-free tier means marginal cost per
student is close to zero. The real cost is content and clinical review, which is a one-off per topic, not
per student. This is a high-gross-margin product.

**Pricing.** Deliberately not prescribing numbers, but the structure that fits this market:

- A **short free sample** (one course, or 20 questions) as the funnel, since trust is the barrier.
- A **termly or per-block student licence** rather than an annual one, matching how students actually have money.
- A **school licence** priced per cohort, which is where the revenue is, because a school pays from a budget and
  wants the reviewer and reporting features you already have.
- Keep the code-based activation you have: it works over WhatsApp and USSD-style payment channels without
  requiring a card, which is essential in this market.

**Risks, in order of severity:**

1. **Clinical liability.** Unreviewed protocol content in front of students. Mitigate with the reviewer gate,
   principles-only protocol content, and a visible "reviewed on <date> by <reviewer>" badge per topic.
2. **Question leakage.** Once 2,246 questions are in students' hands, screenshots circulate. Accept it, and plan
   for a rotating bank and per-cohort question variants rather than trying to prevent it.
3. **Institutional sales cycle.** Schools move slowly and want a named clinical reviewer and a data-protection
   answer. Prepare a one-page reviewer sign-off and a simple privacy statement before the first meeting.
4. **Payment collection.** Card penetration is low; mobile money is the route, and reconciling manual payments
   into licence codes is exactly what your admin panel already does. Keep it manual until volume justifies
   automation.
5. **Competition.** Mostly WhatsApp PDFs and photocopied past papers, which are cheap and trusted. Your edge is
   structure, immediate feedback and reviewer credibility. Lead with the reviewer story, not the question count.

**What to fix before charging:** clinical sign-off on Block I; the missing EDLIZ items in section 2.3; a cohort
view for schools; and a visible review-status badge so a student can see which topics are verified.

---

## 6. Test results

**Automated suite: 118 of 118 passing**, including 17 new tests written for this stage:

- 7 for the curriculum tree (nesting, no topic lost, category sizing, fully-collapsed default, HTML escaping,
  and a guard that the open state can never reach `localStorage`).
- 10 for reviewer licensing, run against the **real schema in a real SQLite database**: full lifecycle, messy
  pasted codes, each distinct error code, duplicate invitations, disabled/revoked/expired login, the
  re-licence warning, lockout after five failures, student tokens rejected, missing-migration handling, and the
  same-second re-licence ordering bug.

**Student side (real Chrome, 390 x 844): 20 of 20 passing.** Activation, one Year node, two Block nodes, 26
courses, everything collapsed at sign-in with zero topic rows visible, every one of 252 topics still reachable,
tap-to-open, state preserved when returning from a topic, Collapse all, parent-close behaviour, Notes and Test
both fully collapsed, and a fresh session starting collapsed again.

**Admin and reviewer side (real Chrome): 9 of 9 passing.** Admin panel unlock, invitation issue, reviewer
activation from a messy pasted code, generic message on a wrong password, successful sign-in, licence expiry in
the header, 2,270 mapped items visible, admin revoke, and the reviewer being returned to sign-in with the
correct reason.

One bug was found by these tests and fixed during the run: closing a parent left its children open in the DOM,
so re-opening it showed a wall of expanded sections. Regression test added.

---

## 7. Prioritised next steps

1. Get Block I clinically reviewed and flip `reviewed: true`. Nothing else matters as much.
2. Add the four remaining EDLIZ items listed in 2.3.
3. Add a cohort view for schools (students, weak topics, last login).
4. Add a per-topic "reviewed by / reviewed on" badge in the student UI.
5. Run a pilot with one school's Block I cohort and measure weekly active use before setting a price.
6. Only then: payment automation and a public pricing page.

---

## 8. Files changed in this stage

| File | Change |
|---|---|
| `public/tree.js` | **New.** Shared Year > Block > Course > Category > Topic tree with chunked Block II parts |
| `public/app.js` | Learn, Notes and Test render the shared tree; session-scoped open state; tree controls; reset at sign-in |
| `public/styles.css` | Tree styling at four depths, compact 44 px topic rows |
| `public/index.html`, `public/sw.js` | Load and cache `tree.js`; cache version bumped |
| `functions/_lib/reviewer-auth.js` | Licence ordering tiebreak, distinct codes, revoked-before-disabled ordering, migration-safe |
| `functions/api/reviewer/auth.js` | Trimmed codes, precise error codes, revoked-before-disabled |
| `functions/api/admin/reviewers.js` | Duplicate-invite fix, JSON migration errors, re-licence warning on enable |
| `public/reviewer/index.html` | Mobile-safe code entry, licence expiry badge, auth failure handling |
| `public/admin/reviewers.html` | Copy-ready invitation message, enable warning |
| `functions/_lib/year1-block1.js` | 51 new MCQs, new asthma and envenomation topics, A&P weight corrections |
| `schema-reviewer-licence.sql` | Documented as re-runnable, with the duplicate-column note |
| `tests/stage32-tree.test.js`, `tests/stage32-reviewer-licensing.test.js`, `tests/_helpers/sqlite-d1.js` | **New.** 17 regression tests against the real schema |
| `authoring/stage32_*.mjs` | **New.** Reproducible, idempotent content patches |

One pre-existing inconsistency left as found: the A&P `hours` field says 147 while topic weights summed to 153.
Three weight corrections against the guide's own allocations bring the sum to 150, closer to the field, but the
two numbers should be reconciled deliberately rather than by guesswork.
