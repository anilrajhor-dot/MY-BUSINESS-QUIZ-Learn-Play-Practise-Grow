# MY BUSINESS QUIZ – Learn • Play • Practise • Grow

Single-file app (`index.html`). Optional companions: `manifest.json`, `sw.js`, `icon.svg`, `icon-192.png`, `icon-512.png` (install + offline).

## Host on GitHub Pages
1. Create a repository (e.g. `my-business-quiz`) and upload all files in this folder to the repository root.
2. Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / root → Save.
3. Open `https://<your-username>.github.io/my-business-quiz/`. The core quiz also works if only `index.html` is uploaded.
4. **Every time** you change `index.html` (or any other file), change `const VERSION` in `sw.js` (now `2.0.0`). Phones then download the new copy and show "A new version of the app is available – Update now". Without a new version number, phones may keep showing the old copy.

## What is new in version 2.0
- Fixes: Clear Progress no longer resets the language; service worker rewritten (only this app's old caches are deleted, a missing optional file cannot stop installation, only page navigations fall back to the app, update notice with an "Update now" button).
- Points: awarded only the first time a question is answered correctly (fresh practice questions: once per question type). Quiz marks are separate and unchanged. The policy is shown in the app (Progress / Settings).
- Export / import of progress (JSON, validated; the file is checked before anything is replaced). Clear history only, or clear everything (language is kept). Damaged saved progress is set aside, not crashed on.
- Quiz length 5 / 10 / 15 / 20 / All; bookmarks and a Bookmarked Questions quiz; Exit to main menu; unanswered review; result shows unanswered count, topic performance, weak areas, revision suggestions, a downloadable text report and print.
- Trainer Mode: difficulty and topic selection, length, previous question, hide answer, bigger/smaller text, printable report with answers. It works on one device and does not collect results centrally.
- Business Simulation (3 months, snack packets) using the numbers in the upgrade brief. Assumptions that the brief does not state are listed inside the app and below.
- New subject "Accounting and Financial Statements" (17 questions on accounting treatment) and the 41 book chapter titles. A chapter becomes playable automatically when questions with `chNo` are added; until then it is shown but disabled.
- Question bank is validated when the page loads; a faulty question is removed from play, never shown.

## Simulation assumptions (not stated in the brief – please check against the book)
1. Cash sales are filled first up to the marketing demand; extra credit demand is filled by credit sales. 2. Materials are paid in cash in the month bought. 3. ₹333 monthly depreciation is used for either equipment (no other figure given). 4. The ₹6,000 emergency payment is treated as a business expense. 5. A cash shortfall is tested at month-end; the moneylender amount is the shortfall plus the ₹1,000 fee and stays outstanding (no repayment terms given). 6. The financed machine loan still has ₹12,150 outstanding after 3 × ₹950 principal; no interest after Month 3. 7. Spoilage is rounded to a whole packet.

## Add questions
Open `index.html`, find `PART 3 – QUESTION BANK`, copy any `B({ ... })` block and edit it. Field list is documented at the top of the script. Use `L('English','हिन्दी')` for text, `OL([4 options],[4 options])` for options, `a:` = index of correct option (A=0). Chapters: add a code to `SECTIONS` and use it as `part`, with `chNo` for the book chapter. Subjects with questions appear automatically; the 20 book categories are already in `SUBJECTS`.

## Add a language
Add it to `LANGS`, copy `UI.en` to `UI.<code>` and translate, then add the same key (e.g. `pa:`) in `SUBJECTS`, `SECTIONS`, `FORMULAS`, `RULES`, `BADGES`, `CHALLENGES` and in each question. Missing keys fall back to English.

## Limits
Voice answering needs Chrome/Edge-type browsers and usually internet. Text-to-speech needs a voice for the language on the device (Hindi voice may need installing). Progress is stored per browser/device.
