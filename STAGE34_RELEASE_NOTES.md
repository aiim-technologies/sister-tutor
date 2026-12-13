# Stage 34 release notes

Two changes, both requested after the Stage 33 review.

## 1. The five Block I courses that were still listed as "coming next" now exist

The learner app carried a "Coming next" panel naming the Block I courses that had no content:
Biochemistry, Biophysics, Psychology, Sociology, and the unfinished part of First Aid. That panel is
gone because the courses are written.

| Course | Topics | Questions |
|---|---|---|
| Biochemistry | 6 | 24 |
| Biophysics | 6 | 24 |
| Psychology | 6 | 24 |
| Sociology | 5 | 20 |
| First Aid (4 new topics on top of the 4 already there) | 8 total | 32 total |

Block I now holds 11 courses, 88 topics and 1,269 questions, up from 7 courses, 61 topics and 1,161
questions. Block I plus Block II is 280 topics.

Every new topic carries a summary, at least four key points, an answer frame, exam traps and a named
source, and every question carries a stem, four distinct options, the correct index, an explanation,
a source and `reviewed: false`. Nothing is marked as clinically approved. A human reviewer must sign
it off, exactly as with the rest of the bank.

Sources: the MoHCC RGN Teaching Guide 2023 for the four science courses, and the guide plus the EDLIZ
2025 first aid and HIV sections for the new First Aid topics. Where a page number could not be
verified from the material held in this repository, the source names the section rather than
inventing a page.

## 2. The invented section groupings are gone

Block II courses whose sections carried only boilerplate labels ("Core learning" and similar) were
being chopped into artificial groups labelled "Sections 1 to 5", "Sections 6 to 10" and so on. Those
labels came from a size limit in the tree code, not from the curriculum. They are removed.

- No course is split into parts any more. The chunking function is deleted, not disabled.
- A course with no real categories now shows its sections directly beneath it, in the guide's own
  order. Basic and Plastic Surgery shows its nine sections as nine rows under the course.
- A course that does have genuine category names keeps exactly those categories.
- If a course mixes real categories with unlabelled sections, the unlabelled ones go into a single
  "Other topics" bucket rather than a numbered part.

The only categories a learner now sees are ones that exist in the curriculum or are the course name
itself, which is how the small Block I courses already worked (Nutrition, Hygiene, First Aid).

## Verification

- 135 automated tests pass, including 6 new ones covering the added courses, id uniqueness across
  the whole Block I bank, four distinct options per question, spread of correct answers, and the
  removal of invented groupings.
- Browser checks at 390x844 on the built app: no "Coming next" panel, no "Still to be added"
  sentence, all four new courses present in the collapsed tree, First Aid at 8 topics, no
  "Sections a to b" or "Part n" labels anywhere, Plastic Surgery showing 9 sections directly under
  the course with zero invented categories, search finding the new Biochemistry topic, a new
  question loading in a session, and the new topic page rendering its notes.
- `npm run check` passes.

## Deploying

No schema change and no new tables. Upload the build as usual. The service worker cache is bumped to
v25 so returning devices pick up the new content files.

Because the content payload grew, first load is slightly larger. The per-course splitting proposed in
the Stage 33 review would remove that cost and is still worth doing.
