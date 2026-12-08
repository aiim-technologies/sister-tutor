# Sister Tutor v6: review notes

Reviewed against the MoHCC RGN Teaching Guide (Oct 2023) and EDLIZ 9th edition (2025).

## What the tool is now
33 topics, 347 MCQs, 12 written (short note / essay) items. Year I Block I only.
Every question and written item is still flagged `reviewed: false`.

## Changes made in v6
1. Answer options are shuffled every time. In v5, 205 of 300 correct answers sat in position B.
2. Written paper practice added (guide: end-of-block papers are essays, short notes and MCQs). Self-marked against an outline.
3. Weak spots mode; test and paper results now feed it.
4. New topics from the reference documents: Infection prevention (EDLIZ ch. 2, incl. PEP), Sterilisation and disinfection, ZEPI immunisation schedule (EDLIZ table 4.1), Intake and output with flow-rate calculations, Joints.
5. Cache name bumped to v7 so installed copies update.

## Gaps that remain (in priority order)
1. Papers III and IV are not covered: Biochemistry, Biophysics, Nutrition and Dietetics, Hygiene, Psychology, Sociology, First Aid, Emergency Preparedness.
2. Depth: most topics carry 4 to 6 key points and 10 to 11 questions against guide content that runs to many objectives. Oxygen therapy and enema have no numbers or traps. Cardiovascular omits blood groups, clotting, lymphatics, cardiac cycle, systemic circulation.
3. Question quality: almost all are single-fact recall. Only 21 of 300 original stems involve a patient or scenario, and in 172 of 300 the correct option is the longest. Add case-based items and balance option length.
4. "Administration of medicines" and "Pre and post-operative care" are not in the Year I Block I guide (they belong to later blocks: Pharmacology, Basic and Plastic Surgery). Keep, but label as "ahead of block".
5. Practical competencies (return demonstrations in bed bath, bed making, oral care, temperature, urinalysis, pulse, BP, respiration) are assessed on the ward. Add step-by-step procedure checklists and an order-of-steps question type.
6. Every item must be signed off by a registered nurse tutor before it is sold.

## Platform and licensing
- The content JSON is public at /content/year1-block1.json and cached by the service worker, so the licence gate only hides the interface.
- Licence expiry is checked on the device from localStorage and can be edited. The server returns a token that the app never verifies.
- Trial resets if storage is cleared.
- TOKEN_KEY falls back to the string 'unset' if the secret is missing.
- Progress lives only on the device. Consider optional sync keyed to the licence.
