# Sister Tutor v7: notes for the maintainer

## Status
Year I Block I: 49 topics, 651 multiple-choice questions, 61 written (short note / essay) items, 3 timed papers.
Everything new is flagged `reviewed: false`. A registered nurse tutor must sign it off before it is sold.

## What changed from v6
- Full timed papers (public/papers.js): Paper I Anatomy and Physiology (3 h), Paper II Nursing Science and Arts with Nursing Foundation I (3 h), Paper III Microbiology (1 h). Sections A (MCQ), B (short notes), C (essays, best N count). Countdown survives a reload. Written answers are self-marked against an outline. Result shows section scores, topics to revise first, and missed points.
- Content aligned to the teaching guide: topics regrouped into Anatomy and Physiology, Nursing Science and Arts, Nursing Foundation I and Microbiology; weights follow guide hours; medicines and perioperative care are marked "ahead of Block I" and excluded from papers.
- New topics: chemistry of life, blood and lymphatics, baby bath, positioning and lifting, last offices, oral care and feeding, bedpans/suppositories/damp dusting, history of nursing, ethics, roles of the nurse, nursing bodies/PHC/health system, micro basics, bacteria/viruses/fungi/protozoa, laboratory diagnosis, immunity, antimicrobial resistance.
- Every earlier topic enriched with more key points, numbers, mnemonics, HIV links, exam traps and scenario questions. Option positions are shuffled at run time and balanced in the file.
- Learn screen grouped by subject (collapsible), with an "Areas to revise" card (topics under 75% after at least 5 answers) and an accuracy list on the Me tab. Result pages list the topics to revise.
- Mobile and tablet: larger tap targets, 16px inputs (no iOS zoom), safe-area padding, tablet layout, manifest allows landscape.
- Service worker is now network-first, so new content reaches learners without bumping the cache name. Cache name is v8.

## Known gaps
- Biochemistry, Biophysics, Nutrition, Hygiene, Psychology, Sociology, First Aid and Emergency Preparedness are not yet written (Papers III and IV).
- Zimbabwe-specific nursing history dates and the exact Client's Charter wording are not in the guide text and need tutor input.
- Paul's tubing and similar procedures listed in the guide were left out until a tutor confirms the local method.
- 75% as the distinction target is our own study target, not an official cut-off.
- Licence gate is client-side and the content JSON is public; see v6 notes.
