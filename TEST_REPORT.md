# Test Report – MY BUSINESS QUIZ v2.7.10 (05 Dec 2026)

Developed by Anil Sharma, Former General Manager, Central Bank of India · anilrajhor@gmail.com

Only tests actually run on the final package are listed. Browser tests were run in desktop Chrome (headless, Playwright) on a local test server; a narrow-screen run used Chrome's 390 × 844 phone emulation. **No real phone, no other browser and no live GitHub Pages site was used.** A pass means the stated check passed; it does not mean every answer has been compared with the book.

## Results

| Test | Result |
|---|---|
| HTML and JavaScript syntax | **Pass.** The inline script (about 1.2 MB) parses with `node --check` |
| Manifest JSON validation | **Pass.** Parses; name, short name, start URL `./index.html`, scope `./`, display `standalone`, theme `#0f766e`, background `#f1f5f7`; all 3 icon files exist with the stated sizes |
| Service worker syntax | **Pass.** `node --check sw.js` |
| Question bank structure | **Pass.** 1,668 validated, 0 removed (test-engine.js) |
| Duplicate question IDs | **Pass.** 1,718 IDs (bank + Final), 0 duplicates |
| Chapter-wise question coverage | **Pass.** All 41 chapters have questions (27 to 40 chapter-mapped questions each) and are playable; 1,235 chapter-mapped questions (669 book-page checked, 566 from the Question Bank PDF not page-checked) |
| Hindi translation completeness | **Pass for completeness.** Every question has Hindi text and options. The scan's 42 items are acronyms, names, addresses or a deliberate gloss. **Hindi quality: pending** (no human read of every question) |
| Final Assessment | **Pass.** 50 fixed questions, 8 areas (6/6/7/7/6/6/6/6), unique IDs, separate from the bank, English and Hindi, answers and explanations mapped (783 checks); can be retaken (two full runs in English and Hindi both scored 50/50 = 100%); points, progress and revision list unchanged |
| Business Diagnosis | **Pass.** 15 situations; all five fields; 4 options each, exactly one correct; Hindi introduction is the specified wording (380 checks) |
| Numerical calculations | **Pass for scripted checks; independent human verification pending.** 130 generated questions recomputed with 0 mismatches; 476 figure-based questions scanned, no calculation error found, 2 Hindi wording gaps fixed; the 3 simulation outcomes reproduced (60,337 checks). Not compared with the book by a person |
| Scorecard and scoring logic | **Pass.** 30 correct, 10 wrong, 10 unanswered gives total 50, attempted 40, correct 30, incorrect 10, marks 30/50, 60% and "Good", in English and Hindi |
| Local storage and progress | **Pass.** Saving, export/import sanitiser, Final and Diagnosis kept apart; a stored value survived a service-worker version update |
| PWA manifest and icons | **Pass in desktop Chrome.** Manifest and icons are served and cached, including offline. Installation prompt: see below |
| Service worker caching | **Pass.** Required files cached; a missing optional icon does not stop installation; only this app's older cache removed, another app's cache kept; update bar and "Update now" work |
| Offline operation | **Pass in desktop Chrome.** Quiz works with the network off after one online visit. **Real devices: NOT TESTED** |
| Icon package | **Pass.** 3 files exist; PNGs exactly 192 × 192 and 512 × 512; SVG parses and has a viewBox; names match in manifest, HTML and service worker; same design when viewed side by side (minor: SVG corners rounded, ₹ is font-dependent) |
| Simulation emergency payment (default and alternative) | **Pass.** Default personal/family payment: cash only, profit unchanged. Business repair: cash and profit both reduced. Cash identical either way (test-sim.js, 60,337 checks) |
| Voice features (page voice bar, App Guide, dialogs, quiz and Trainer explanations) | **Pass for what the app asks the browser to speak** (test-voice.py: every non-quiz screen in English and Hindi, 13 guide sections in both languages, the Formulas box, quiz and Trainer explanation buttons, correct speech language, no emoji or voice-bar text spoken, no page errors). Chrome's speech engine was replaced by a recorder, so **actual sound, voice quality and Hindi voices on real phones: NOT TESTED** |
| Android installation | **NOT TESTED** |
| iPhone installation | **NOT TESTED** |
| GitHub Pages deployment | **NOT TESTED** (served only from a local test server) |
| Mobile screen layout | **Partly tested.** No sideways overflow at 390 px wide on home, Diagnosis, simulation, progress, formulas, Final question and result, in English and Hindi. Real devices: NOT TESTED |
| Missing functions / undefined variables | **No error found at run time.** All suites ran with no page errors. No static lint was run |

## Suites that were run

| Suite | Result |
|---|---|
| test-engine.js | ALL PASSED (1,668 validated) |
| nverify.js | 130 checked, 0 mismatches |
| review-num.js | 707 numeric questions scanned; 11 flagged. The earlier items were reviewed previously (CH07-013 fixed); the two new ones (QB15-13, QB32-14) were read and are harmless (a repeated amount and a month label in the Hindi wording) |
| bookcheck.js | 669/669 keywords found on the cited page (a relevance check, not proof of answer correctness). The 566 imported PDF questions are excluded by design: they have no page reference |
| test-final.js | 783 checks passed |
| test-diag.js | 380 checks passed |
| test-sim.js | 60,337 checks passed |
| test-ui.py, test-ui2.py, test-ui3.py | ALL PASSED |
| test-scorecard.py | ALL PASSED |
| test-voice.py (new in v2.5.0) | ALL PASSED (speech requests recorded with a stand-in speech engine; no audio was produced or heard) |
| test-mobile.py (new) | ALL PASSED (narrow-screen overflow; Final retake in English and Hindi) |
| test-sw.py | ALL PASSED (also checks saved data survives an update; re-run on v2.7.10) |
| test-offline.py | Passed |

## Release-readiness summary for v2.7.10 (final package)

**What changed in v2.7.10:** “Ask the Book” switched off (tile removed, action disabled) in `index.html`, and `sw.js` `VERSION` 2.7.10. Three earlier search fixes (v2.7.7–v2.7.9) did not make its answers reliable. A learner asked “what is fixed expenses” and was shown an unrelated drawings answer; that is fixed (see below). Every suite was re-run on this package and passed (test-engine 1,668 validated; final 783; diag 380; sim 60,337; pa; popup; UI 1–3; scorecard; mobile; voice; sw; offline; nverify; bookcheck).
**New test-ask.py (passed):** with the network switched off, 12 example questions (4 each in English, Hindi, Punjabi) each return at least one answer; the cash-credit answer mentions 90 days and names its source ID; Listen speaks in the chosen language (Punjabi `pa-IN`, Gurmukhi text); an English question on the Hindi screen is answered in Hindi; two out-of-scope questions return “could not find” with no invented answer; an empty question does nothing; imported questions are labelled not page-checked; the page voice bar is present; no sideways overflow at 390 px in all three languages; no page errors. One screenshot of the Punjabi screen was viewed.
**Limits of Ask the Book (not tested or not claimed):** answer relevance was spot-checked on about 20 sample questions only. Short definitional questions can return a related question's explanation instead of a clean definition, and some wording variants return nothing. There is no measure of overall accuracy. It is a search, not a generative AI. Real-phone use, real voices and the quality of the new Hindi and Punjabi screen text are NOT TESTED / unreviewed.

**What changed in v2.7.5:** two imported questions (QB02-10, QB33-05) corrected in English, Hindi and Punjabi inside `index.html`; `sw.js` `VERSION` 2.7.5. Everything else is as in v2.7.4. Every suite was re-run on this package (results below). A check inside the running app confirmed both questions have 4 options in all three languages, the right letters (C and D), 566 imported / 1,668 total and 0 duplicate IDs. **Automated tests show structure, not factual correctness; the 564 other imported questions were not verified against the Final Edition (8), which was unavailable.**

**What changed since v2.7.2:** `index.html` (wrong-answer pop-up in 2.7.3; Trainer how-to box in 2.7.3 and “How to use” button on the running Trainer screen in 2.7.4; new UI text in three languages; credit line now names Anil Sharma as Former General Manager, Central Bank of India) and `sw.js` (`VERSION` 2.7.4). `manifest.json` and the icons are unchanged. Because `index.html` changed, **every suite below was re-run on this final package.**

**A. Executed and passed (desktop Chrome headless via Playwright, or Node):**
- Syntax of `sw.js`; manifest JSON; icon files exist at 192 × 192 and 512 × 512.
- test-engine (1,668 validated, 0 removed; Hindi key parity covers the new keys), test-final (783), test-diag (380), test-sim (60,337).
- test-pa (1,668 of 1,668 Punjabi; static text; `pa-IN` requested).
- **test-popup (new):** in English, Hindi and Punjabi a wrong answer opens the pop-up showing the correct letter and text, what was selected and the explanation; Close and tapping outside close it; a right answer opens no pop-up; a wrong answer still scores 0; matching questions list the correct pairs; no sideways overflow at 390 px with the pop-up open; the Trainer how-to box shows its heading and 7 steps in all three languages without overflow; the running Trainer screen has an “ℹ How to use” button that opens the 7 steps in all three languages. The footer credit line was read in all three languages with no sideways overflow at 390 px.
- test-ui, ui2, ui3, scorecard, mobile (390 px), voice, sw (cache v2.7.10, update to v2.7.11 simulated), offline; nverify (130, 0 mismatches); bookcheck (669/669).
- Two assertions in test-ui were edited because they looked at the whole page: they now look only at the answer area (`#fb`), since the explanation is now deliberately in the pop-up. The other UI tests use a small helper (`popfix.py`) that closes the pop-up before the next click. No check was loosened beyond that.
- One screenshot of the Punjabi pop-up at 390 px was viewed: Gurmukhi and layout looked correct.

**B. Executed and failed:** none in the final run. During development the old UI tests failed because the new pop-up covered the page; they were adapted as described above and then passed.

**C. Not performed:** static lint; any browser other than desktop Chrome; a live GitHub Pages check; checking that Listen in the pop-up produces real sound.

**D. Needs real devices (NOT TESTED):** Android and iPhone installation and offline use; real Hindi and Punjabi voices; voice recognition; real-phone layout and how the pop-up feels on a phone.

**E. Needs human verification (pending):** answer keys, explanations and page references against the book; the 166 worked calculations and the three simulation outcomes; the 566 PDF-import questions; the Hindi read-through; **the Punjabi translation and the new Trainer instructions in Hindi and Punjabi, which no native reader has reviewed.**

**Changes by version:** v2.7.1 page meta description; v2.7.2 manifest description; v2.7.3 pop-up and Trainer how-to box; v2.7.4 Trainer “How to use” button and credit line; v2.7.5 two question corrections; v2.7.6 Ask the Book; v2.7.7 Ask the Book relevance fix; v2.7.8 second relevance fix; v2.7.9 third relevance fix; v2.7.10 Ask the Book switched off.

## Changes made in v2.7.10 (Ask the Book switched off)
- Reported fault: “What is fixed expense” returned “Fixed costs are shared among more units”, which is not a definition. Decision (with the app’s owner): disable the feature rather than keep patching it.
- Home tile removed; `ACT.ask` does nothing; the code remains in the file, unused. `test-ask.py` now checks that the tile is gone in all three languages and that the old action does not open the screen (passed). The test-ask results quoted for v2.7.6–v2.7.9 no longer apply.
- Re-run and passed: test-engine, final 783, diag 380, sim 60,337, nverify (130), bookcheck, pa, popup, UI 1–3, scorecard, mobile, voice, sw, offline. Real-device and live-site tests: NOT done. No question, answer or design changed.

## Changes made in v2.7.9 (Ask the Book, third fix)
- Reported fault: “What is fixed asset” returned a yes/no question about a personally owned house (BK-004). Fix: for “what is…” questions yes/no and true/false questions are no longer used as answers, and a match found only in explanation text must be strong or the app says it could not find an answer.
- Result, stated plainly: “What is fixed asset” and “what is fixed expenses” now say “could not find”, because the app has no written definition of either. Terms with a formula or a clear question (working capital, DSCR, NPA, contribution, gross profit, break-even, current asset, variable cost) still answer.
- Executed: test-ask.py (new cases for fixed asset) and all other suites re-run and passed. Checked on about 40 sample questions in three languages, not every possible question. Real-device and live-site tests: NOT done; Hindi/Punjabi results not native-reviewed.

## Changes made in v2.7.8 (Ask the Book, second fix)
- Reported fault: “What is variable expenses” returned a worked problem (“Answer: ₹25”). Fix: for “what is…” questions, problems containing figures are now almost never shown, and weak extra results are dropped. The question now returns the Contribution formula (Selling price − Variable cost) and related items.
- Side effect, stated plainly: “What is flat interest?” now returns “could not find”, because the app explains flat interest only inside worked problems. The home-screen example question was changed to “What is NPA?” (and its Hindi/Punjabi forms). 
- Executed: test-ask.py (new cases for variable expenses/cost) and all other suites re-run and passed. Hindi/Punjabi wording of the new example questions is my own, not native-reviewed. Real-device and live-site tests: NOT done.

## Changes made in v2.7.7 (Ask the Book relevance fix)
- Reported fault: “what is fixed expenses” returned “Pay them from a fixed monthly drawing…” (BK-250). Cause: any question words could match anywhere in a question or explanation, “expenses” was not linked to “cost”, and worked-figure problems ranked as if they were definitions.
- Fix: the question words must now appear close together; “expense/expenditure/spending” count as “cost”; for “what is…/क्या है/ਕੀ ਹੈ” questions the question text, formulas and rules are preferred and worked-figure problems are down-weighted; a definition question needs a strong match or the app answers “could not find”; for Hindi/Punjabi a trailing verb such as “कैसे निकालते हैं” is dropped if nothing matches. No question, answer or design changed.
- Executed: `test-ask.py` extended (the reported question must not return BK-250/AC-008; out-of-scope questions return nothing; expense = cost) and passed; every other suite was re-run and passed (test-engine, final 783, diag 380, sim 60,337, nverify, bookcheck, pa, popup, UI 1–3, scorecard, mobile, voice, sw, offline).
- **Limit, stated plainly:** the app holds the book’s quiz questions, formulas and rules, not the book’s text. It has no written definition of “fixed expenses”; it now shows the closest fixed-cost material (for example the contribution and cost-per-unit questions) or says it could not find an answer. Other terms that are only mentioned in worked problems may behave the same way. Search quality was checked on about 30 sample questions in three languages, not on every possible question. Hindi and Punjabi results were not reviewed by a native reader.

## Changes made in v2.7.0 (Punjabi)
- Added Punjabi for all 1,668 questions and all fixed text. Not reviewed by a native Punjabi reader; not checked by anyone other than the automated structural tests below.
- New `test-pa.py` (all passed): 1,668 of 1,668 questions have Punjabi, option and pair counts match English, no question removed by validation, three languages present, static-text report all "ok" (SUBJECTS 26, SECTIONS 13, FORMULAS 38, RULES 10, BADGES 7, CHALLENGES 18, CHAPTERS 41, GUIDE 59, FINAL_Q 306, DIAG 150), Gurmukhi shown on screen, English fallback works, page voice asked for `pa-IN`, no page errors.
- Re-run after the change and all passed: test-engine (the language-parity check now covers `paNote`), test-final (783), test-diag (380), test-sim (60,337), test-ui, ui2, ui3, scorecard, mobile (390 px), voice, sw and offline (at the time of v2.7.0).
- Fixed the blank Business Diagnosis text found in v2.6.0.
- Screen check: one screenshot of the Punjabi home screen at 390 px showed Gurmukhi rendering and the three-language switcher correctly. Not tested on a real phone, and no real Punjabi voice was tested (the voice test uses a recorder, so it only shows that `pa-IN` is requested).

## Changes made in v2.6.0
- 566 questions imported from the Complete Question Bank PDF (see `QUESTION_BANK_AUDIT.md`, section 18). Service worker 2.6.0.
- Tests edited only where they hard-coded the old counts: test-ui2.py (chapter 1 quiz now holds every chapter-1 question, 28, instead of exactly 15), test-ui3.py (bank 1,668), test-sw.py (version strings), test-engine.js and bookcheck.js (PDF-imported questions are required to have no page reference and a “Question Bank PDF” source note instead of a page and keyword), audit2.js (new category). No check was loosened for the earlier questions.
- **What these tests do and do not show for the new questions:** they show that all 566 are structurally valid, have English and Hindi text, four options, a valid answer index and unique IDs, appear in the right chapter and play in the app. They do **not** show that the PDF's answers are correct, that the facts match the book, or that the Hindi reads naturally. Numeric answers of the imported questions were not recomputed by script.
- Not run again in this version: real-phone, iPhone and live GitHub Pages tests (still **NOT TESTED**).

## Changes made in v2.5.0
- App Guide menu, page voice bar on every screen, dialog and explanation voice (see README). Service worker 2.5.0. The guide screen was also viewed at 390 px wide in Hindi: no sideways overflow.

## Changes made in v2.4.3
- In-app emergency option label reworded to “default assumption” (English and Hindi); service worker raised to 2.4.3 because `index.html` changed. Nothing else in the application changed.
- README, audit and this report synchronised; the ZIP was rebuilt and compared file by file with the project folder.

## Changes made in v2.4.2 (documentation pass)
- README simulation section corrected: the ₹6,000 emergency is by default a personal/family payment (not a business expense); business repair is the alternative. No code changed; (v2.4.2 at that time; the label change above followed.)
- Audit and README cross-checked (audit section 17); icon package verified (audit section 16).

## Earlier changes in v2.4.2
- Manifest icon purpose changed from "any maskable" to "any"; manifest `id` added. Service worker version 2.4.2.
- Everything else from the previous round is retained: Hindi Diagnosis wording, menu wording, three challenges that said "Coming soon" now start, CH07-013 and CS-019 Hindi fixes.

## Release assessment
The package is **ready for GitHub Pages upload and field testing**. Voice has been tested only as speech requests, not as sound; please listen on a real phone in English and Hindi. It should **not** yet be called fully release-verified, because these are still pending or not tested: real Android and iPhone installation and offline use, other browsers, a live GitHub Pages check, a person's check of answer keys and page references against the book, and a full Hindi read-through. Please do the four phone checks in the README after publishing.
