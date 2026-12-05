# MY BUSINESS QUIZ – Learn • Play • Practise • Grow

An interactive, bilingual (English / हिन्दी) learning companion to the book *My Business, My Future*. It is a single-file web app (`index.html`) that works in the browser, can be installed on a phone, and works offline after the first online visit. No login, no server, no external libraries.

Developed by Anil Sharma · anilrajhor@gmail.com

## Main features
- 1,102 practice questions in 23 subjects: 669 chapter-mapped questions across all 41 book chapters (at least 15 each) and 433 additional practice questions (business mathematics, accounting, practical situations, digital safety, SHG enterprises and case studies). Quick, subject-wise, chapter-wise, daily, mistake-review and special-challenge quizzes; bookmarks and a revision list.
- **Final Assessment:** a fixed paper of 50 questions in eight areas with its own scorecard and best score; it does not change practice points or progress.
- **Business Diagnosis:** 15 original warning-sign situations (assumed figures, not from the book).
- **Business Simulation:** three months of running a snack-packet unit, with an optional protected cash reserve.
- Formula reference, explanations after every answer, scorecards, badges, Trainer Mode, printable and text reports.
- Read-aloud questions and spoken answers (see compatibility below).

## Files (exact names, keep them in one folder)
`index.html`, `sw.js`, `manifest.json`, `icon.svg`, `icon-192.png`, `icon-512.png`, `QUESTION_BANK_AUDIT.md`, `TEST_REPORT.md`, `README.md`. The app itself needs only the first six; the core quiz also works if only `index.html` is uploaded.

## Deploy on GitHub Pages
1. Create a repository (for example `my-business-quiz`) and upload all the files above to its root.
2. Settings → Pages → Source: “Deploy from a branch” → Branch: `main`, folder `/ (root)` → Save.
3. After a minute, open `https://<your-username>.github.io/my-business-quiz/`.
4. Keep `index.html` and `sw.js` in the same folder. GitHub Pages serves over HTTPS, which the service worker and installation need.

## Install on a phone
- **Android (Chrome):** open the live link, wait for it to load fully once, then menu (⋮) → “Install app” or “Add to Home screen”.
- **iPhone (Safari):** open the live link in Safari, tap Share → “Add to Home Screen” → Add. Use Safari for this step.
- Installation on real phones has **not been tested** by the developer; if the option does not appear, open the link once more online and try again.

## How offline mode works
On the first online visit the service worker saves `index.html`, the manifest and icons in a cache named `mybusinessquiz-v<version>`. After that the app opens without internet. When you are online again it checks for a newer copy and shows “A new version of the app is available – Update now”. The service worker touches only this app’s own files and caches; other apps on the same domain are left alone. Voice recognition still needs the internet (below).

## Where progress is stored
In the browser’s local storage on the same device, under the key `mybusinessquiz.v1` (points, answers, bookmarks, revision list, best scores, Diagnosis progress, language). It is not sent anywhere. Updating the app does not delete it; the cache and local storage are separate. It is lost if you clear the browser’s site data, use private mode, or change browser or device. Use Progress → Export to keep a backup file and Import to restore it.

## Browser compatibility
- Quizzes, simulation, scorecards, offline use: modern Chrome, Edge, Safari, Firefox. Tested only in desktop Chrome.
- **Spoken answers (voice recognition)** need a Chrome- or Edge-type browser and usually an internet connection; Safari on iPhone and Firefox have limited or no support. Tapping the answers always works.
- **Read-aloud** uses the device’s voices; a Hindi voice may need to be installed in the phone’s settings.

## Update the app and the service worker
1. Edit `index.html` (or any app file).
2. In `sw.js` change `const VERSION` (now `2.4.3`) to a new number, for example `2.4.4`.
3. Upload the changed files. Phones download the new copy, show the update bar, and the old cache of this app is deleted after the update. Without a new version number, phones may keep showing the old copy.

## Add questions or a language
Open `index.html`, find `PART 3 – QUESTION BANK`, copy a `B({ ... })` block and edit it (`L('English','हिन्दी')` for text, `OL([4 options],[4 options])` for options, `a:` is the index of the correct option). To add a language, add it to `LANGS`, copy `UI.en` to `UI.<code>`, translate, and add the same key in subjects, sections, formulas, rules, badges, challenges and each question.

## Verification status
See `QUESTION_BANK_AUDIT.md` (counts, checks, and what is still pending) and `TEST_REPORT.md` (tests actually run). Answer keys and page references have **not** been independently verified against the book by a person.

## What is new in version 2.4.3 (documentation and packaging corrections)
- Simulation: the personal/family option is now labelled “Personal / family payment (default assumption): cash only, not a business expense” (Hindi: “निजी / पारिवारिक भुगतान (मूल मान्यता): …”), because the book only says “a family illness or a repair” and does not prescribe either treatment. Calculations, default and the business-repair option are unchanged.
- README, audit and test report corrected and synchronised. Service worker raised to 2.4.3 only because this label changed in `index.html`.

## Version 2.4.2 (release-readiness corrections)
- Manifest icon `purpose` set to `any` (the combined “any maskable” setting can crop the icon on some Android launchers) and a manifest `id` added.
- Audit now lists question types and subject-wise counts; the test report lists every test requested, with untested items marked NOT TESTED.
- Documentation corrected: the simulation section now describes the ₹6,000 emergency payment as the application actually treats it (default personal/family payment, optional business repair).
- Icons checked (see audit section 16). Service worker v2.4.2 at that time.

## Version 2.4.1 (final pre-release corrections)
- **Business Diagnosis introduction:** the Hindi text no longer suggests the figures are verified; English and Hindi now say the same (original situations, based on assumptions, learning only, not from the book, not audited cases). The 15 situations and answer keys are unchanged.
- **Menu wording:** "More book subjects (questions to be added)" replaced by "Book chapters and learning topics – ready for practice". Three Special Challenges that showed "Coming soon" (Business Activity Expert, Know Your Business Constitution, Become an Entrepreneur) now use existing questions from the matching subjects. No question was added or removed.
- **Calculation review:** 476 numeric questions scanned; no wrong answer, index or explanation found. Two small Hindi wording gaps fixed (CH07-013, CS-019). Details in `QUESTION_BANK_AUDIT.md`.
- **Tests:** new scorecard test for the Final Assessment. Desktop Chrome only; real phones and other browsers are not tested (see `TEST_REPORT.md`).
- Service worker v2.4.1 at that time. Saved quiz progress is kept on update (it lives in the browser's local storage, not in the cache).

## What was new in version 2.4
- **Final Assessment:** a fixed paper of 50 questions (eight areas, explanations for every answer) with its own scorecard. It is separate from the practice bank and does not affect points, progress or the revision list.
- **Business Diagnosis:** a new module with 15 warning-sign situations (cause, record to examine, best action, consequence of ignoring).
- **Simulation:** the setup screen now says the cash reserve is a warning line, shows the emergency-payment assumption, and offers an optional setting to keep the reserve aside when working out the most initial stock you can buy. The default and the book's rules are unchanged.
- **Hindi:** unit words in options and the worked calculation steps now appear in Hindi; BM-031 to BM-033 checked.
- Outdated notes about "more chapters to be added" removed; all 41 chapters have at least 15 questions.
- Service worker v2.4.0 at that time. See `QUESTION_BANK_AUDIT.md` (counts and checks, each separate) and `TEST_REPORT.md` (tests actually run).

## What was new in version 2.3
- All 41 book chapters are playable (15–25 questions each, page and keyword checked against the book PDF).
- Bank expanded to 1,102 fixed questions: 669 chapter + 100 business maths + 75 accounting + 75 practical situations + 40 digital safety + 40 SHG, plus 20 Part VII case-study questions and the earlier ones. See `QUESTION_BANK_AUDIT.md` for each check reported separately and `TEST_REPORT.md` for tests run.
- All 23 subjects are active, including Case Studies (S20).
- Service worker v2.3.0.

## What was new in version 2.0
- Fixes: Clear Progress no longer resets the language; service worker rewritten (only this app's old caches are deleted, a missing optional file cannot stop installation, only page navigations fall back to the app, update notice with an "Update now" button).
- Points: awarded only the first time a question is answered correctly (fresh practice questions: once per question type). Quiz marks are separate and unchanged. The policy is shown in the app (Progress / Settings).
- Export / import of progress (JSON, validated; the file is checked before anything is replaced). Clear history only, or clear everything (language is kept). Damaged saved progress is set aside, not crashed on.
- Quiz length 5 / 10 / 15 / 20 / All; bookmarks and a Bookmarked Questions quiz; Exit to main menu; unanswered review; result shows unanswered count, topic performance, weak areas, revision suggestions, a downloadable text report and print.
- Trainer Mode: difficulty and topic selection, length, previous question, hide answer, bigger/smaller text, printable report with answers. It works on one device and does not collect results centrally.
- Business Simulation (3 months, snack packets) using the numbers in the upgrade brief. Assumptions that the brief does not state are listed inside the app and below.
- New subject "Accounting and Financial Statements" (17 questions on accounting treatment) and the 41 book chapter titles. A chapter becomes playable automatically when questions with `chNo` are added; (all 41 chapters now have questions).
- Question bank is validated when the page loads; a faulty question is removed from play, never shown.

## Simulation assumptions (not stated in the book; also shown inside the app and in audit section 11)
1. Cash sales are filled first up to the marketing demand; extra credit demand is filled by credit sales. 2. Materials are paid in cash in the month bought. 3. ₹333 monthly depreciation is used for either equipment (no other figure given). 4. The ₹6,000 emergency payment in Month 2 (the book says “a family illness or a repair” and does not decide which): by default it is treated as a **personal / family payment** – it reduces business cash but is **not** deducted from business profit. The learner can instead choose **business repair** – it then reduces both business cash and business profit. Both treatments are simulation assumptions; the setup screen states this and the default is the personal payment. (हिन्दी: ₹6,000 का आपातकालीन भुगतान मूल रूप से निजी/पारिवारिक भुगतान माना जाता है – यह व्यवसाय की नकद राशि घटाता है, पर व्यावसायिक लाभ से नहीं घटाया जाता। विद्यार्थी चाहे तो “व्यवसाय की मरम्मत” चुन सकता है – तब यह नकद और व्यावसायिक लाभ, दोनों घटाता है। पुस्तक इसका स्वरूप तय नहीं करती, इसलिए दोनों विकल्प सिमुलेशन की मान्यताएँ हैं।) 5. A cash shortfall is tested at month-end; the moneylender amount is the shortfall plus the ₹1,000 fee and stays outstanding (no repayment terms given). 6. The financed machine loan still has ₹12,150 outstanding after 3 × ₹950 principal; no interest after Month 3. 7. Spoilage is rounded to a whole packet.
