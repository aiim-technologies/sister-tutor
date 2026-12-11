# Stage 32 release notes

11 December 2026

## Headline

Collapsible curriculum tree across Learn, Notes and Test; eight reviewer-licensing defects fixed; A&P
content expanded against Ross and Wilson; EDLIZ asthma and envenomation content added. Full written review
in `REVIEW.md`.

## 1. Collapsible curriculum tree (your UI specification)

- New shared component `public/tree.js`: **Year I > Block > Course > Category > Topic**, used by Learn,
  Notes and Test so the three cannot drift apart.
- **Everything collapsed on every fresh sign-in.** Open state is `sessionStorage` only and is reset on
  activation. It is deliberately never written to `localStorage`.
- Block II's 191 sections carried generic labels ("Core learning", repeated 79 times), which would have
  produced one meaningless category per course. They are now grouped into **guide-numbered parts of at most
  five topics** ("Sections 1 to 5"), following the Teaching Guide's own numbering.
- Closing a parent collapses its children, so re-opening shows a tidy list.
- "Collapse all" and "Show blocks" controls above every tree.
- Topic rows reduced from 64 px to 44 px.

Measured at 390 x 844:

| Screen | Before | After | Reduction |
|---|---|---|---|
| Learn | 5,880 px, 18 rows visible | 931 px, 1 row | 84% |
| Notes | 23,129 px, 250 rows visible | 844 px, 0 rows | 96% |
| Test | 23,620 px, 254 rows visible | 881 px, 4 rows | 96% |

## 2. Reviewer licensing (your report was correct, and not a token problem)

Eight defects fixed, each with a regression test:

1. Invitation codes are trimmed and case-tolerant, and the field no longer auto-capitalises on mobile.
2. Two invitations for one email no longer crash activation (duplicate reviewer row, `UNIQUE` failure).
3. Licence lookup gained a `rowid` tiebreak so a same-second re-licence cannot select the revoked row.
4. Distinct error codes: `INVITE_MISSING`, `INVITE_UNKNOWN`, `INVITE_USED`, `INVITE_EXPIRED`,
   `PASSWORD_SHORT`, `NO_LICENCE`, `LICENCE_REVOKED`, `LICENCE_EXPIRED`, `ACCOUNT_DISABLED`,
   `MIGRATION_REQUIRED`.
5. Account state is only revealed after the password is proven.
6. Revoking a licence invalidates the password as well as the licence.
7. Enabling a reviewer with no valid licence now warns the administrator to re-invite.
8. A missing migration returns a clear JSON error instead of a bare 500.

Also: the reviewer UI shows licence expiry in the header and, when a call is refused mid-session, returns the
reviewer to sign-in with the actual reason instead of failing silently.

## 3. Content

- **Anatomy and Physiology guide-term coverage 54% to 99%** (76 of 77 audited terms), against the Teaching
  Guide's topic list and Ross and Wilson. Added: named muscles by region with the inguinal canal and pelvic
  floor, the full joint movement vocabulary, wound healing by first and second intention, the cardiac
  conducting system and cardiac cycle, Boyle's/Dalton's/Henry's laws and external vs internal respiration,
  mutation, bulk transport and the sodium-potassium pump ratio.
- **+51 MCQs in Block I** (44 A&P, 9 asthma, 7 envenomation), all `reviewed: false`, all sourced to a guide
  page and textbook, all answer-balanced (A/B/C/D spread 12/11/11/10).
- **New A&P topic "Asthma: what EDLIZ 2025 changed"**: no SABA monotherapy, extra ICS puff with each reliever,
  ASSESS-ADJUST-REVIEW, control classes, Asthma Action Plan and ACT, spacer for under-3s, no routine
  antibiotics for wheeze, exclude TB and PCP.
- **New First Aid topic "Snake bite, scorpion sting and mushrooms (EDLIZ)"**: polyvalent antivenom and the
  boomslang exception, early antivenom to prevent necrosis, the 20WBCT and why it needs a glass vessel,
  Parabuthus systemic signs, mushroom lavage and charcoal within 4 hours.
- All 21 clinical claims transcribed and verified against the supplied EDLIZ page text. One unsupported claim
  ("silent chest") was removed rather than kept.
- Three A&P weight corrections against the guide's allocations: chemical life 4 to 3 hours, blood 12 to 10
  (cardiovascular 22 hours is cardiovascular 12 plus blood 10).
- Removed one hard-coded total (2,270) from an existing test; it now derives from the data.

## 4. Tests

- **118 of 118 automated tests passing**, including 17 new: 7 tree tests and 10 reviewer-licensing tests that
  run the real schema in a real SQLite database via `node:sqlite` (`tests/_helpers/sqlite-d1.js`).
- **20 of 20 student browser tests** in headless Chrome at 390 x 844.
- **9 of 9 admin and reviewer browser tests**, including revoke and the reviewer being returned to sign-in
  with the correct reason.
- Bug found by these tests and fixed: closing a parent left children open in the DOM.

## 5. Known gaps (unchanged or deliberate)

- **0 of 2,246 questions carry `reviewed: true`.** Nothing is clinically signed off. This is the top blocker
  before charging money.
- EDLIZ items still absent: pneumonia first-line and penicillin-allergy alternative (p.273), surgical
  prophylaxis timing (p.31), VEN classification and A/B/C/S levels (p.19), first-line ART tenofovir with
  dolutegravir (p.23).
- A&P `hours` field (147) still disagrees with the sum of topic weights (now 150, was 153). Reconcile
  deliberately.
- No cohort or lecturer view, which institutions will ask for.

## 6. Deploying

1. Apply `schema-reviewer.sql` then `schema-reviewer-licence.sql` in the D1 console. The licence migration is
   re-runnable; if a statement reports `duplicate column name`, the column already exists and that statement
   can be skipped.
2. Set `ADMIN_KEY` and `TOKEN_KEY` as Pages secrets (unchanged from Stage 31).
3. Deploy. The service worker cache version is bumped, so returning users pick up the new shell.
