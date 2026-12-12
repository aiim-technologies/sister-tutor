# Stage 33 release notes

Interface work on the learner and reviewer sides, plus the admin licensing console.

## Learner

- **Search** across topics, notes and question stems, available on Learn, Notes and Test. Runs on the copy already on the device, so it works offline and returns instantly. Typing hides the tree; clearing the box brings it back.
- **Progress on every level of the tree.** Topic rows show "answered of total" with a thin bar, and course, category, block and year headers roll the same counts up. Completed topics are marked.
- **No topic is pushed at a new learner.** The landing screen on a fresh licence is the collapsed curriculum and nothing else. A single-line "Continue" strip appears only once the learner has actually started a topic.
- **Compact question card.** The question and its options now fit one phone screen (median 844px, previously 1169px). After answering, the verdict and explanation stay in view; "Why the others are wrong" and the source sit behind a "More on this question" disclosure (median 865px, previously 1888px). The next action sits in a sticky bar, and the tab bar is hidden during a session so the question owns the screen.
- **Unverified-draft banner** reduced from a full card on every question to a small "unverified draft" chip on the progress line.
- **Learners can correct their own name** in the Me tab. It is saved to the licence record, so the name in the administrator licensing portal updates with it.

## Admin

- **Back to licences** from the reviewer console, in the header, so the reviewer dashboard is no longer a dead end.
- **Compact licence list**: one line per licence showing code, name and status. Phone, expiry, device count and every action live inside the row, closed by default. A row is 53px.
- **Search** by licence code, learner name or phone, with a "n of m shown" count and an explicit no-match message.
- **Learner progress** is now a collapsed panel that loads only when opened, instead of adding roughly 1,800px to every visit.

## Reviewer

- **Section coverage** list collapsed behind "Show the section list", with a count of what the current filters match. This removes the 34,000px page the workspace previously produced.
- **Back to licences** link in the workspace header.

## Data and API

- New `POST /api/profile` lets a licence holder update the name on their licence. It requires the signed licence token and the linked device, rejects names under two characters, strips control characters and caps the value at 60 characters. `GET /api/profile` returns the current name, phone, stage and expiry.
- No schema change. No existing table altered.

## Verification

- 129 automated tests pass (`npm test`), including 11 new Stage 33 tests covering progress roll-up, collapsed defaults, search coverage, the question card, the admin list, the reviewer back link, and the profile endpoint against the real schema in SQLite.
- Browser tests on a 390x844 phone viewport: 16/16 checks for the learner side. Admin and reviewer checks on a 1280x900 viewport.
- `npm run check` passes.
- Service worker cache bumped to `sister-tutor-v24` so returning devices pick up the new assets.

## Not changed

- No question approval flags changed. All 2,246 MCQs and 75 written items remain unverified pending clinical sign-off.
- `functions/api/reviewer/auth.js` is unchanged, including the 100,000-iteration PBKDF2 setting chosen to stay inside the Cloudflare CPU limit.
