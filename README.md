# MY BUSINESS MY FUTURE BOOK QUIZ – Learn • Play • Practise • Grow

An interactive, three-language (English / हिन्दी / ਪੰਜਾਬੀ) learning companion to the book *My Business, My Future*. It is a single-file web app (`index.html`) that works in the browser, can be installed on a phone, and works offline after the first online visit. No login, no server, no external libraries.

Developed by Anil Sharma, Former General Manager, Central Bank of India · anilrajhor@gmail.com

## What is new in 2.13.2

Complete audit of 2.13.1 (2 January 2027): the question bank, every screen and mode in English, Hindi and Punjabi, spoken answers, scoring, offline use and the phone layout. No feature is removed and saved progress is kept.

- **Punjabi practice questions:** the 19 number-practice question types (sales, margins, break-even, interest, DSCR and others) showed English text when Punjabi was chosen. They now show Punjabi questions, choices, workings and explanations, and Hindi workings.
- **Spoken answers in Punjabi:** the app now understands Punjabi words such as ਵਿਕਲਪ, ਪਹਿਲਾ, ਦੋ, ਸਹੀ and ਗਲਤ when you answer by voice.
- **Read aloud in Punjabi:** on phones with no Punjabi voice, the app now reads Punjabi with the Hindi voice and says so once, instead of staying silent.
- **Fairer questions:** in 83 more questions the right choice was much longer than the others, so it could be guessed. The wrong choices are rewritten as believable mistakes of similar length, in all three languages. Questions and right answers are unchanged.
- **Hindi spelling:** 34 words that were split in two in the Question Bank questions (such as काग़ज़, अकेले, स्वरोज़गार, मैन्युफैक्चरिंग) are joined.
- **Clearer questions:** five questions that leaned on a story the learner could not see (CH06-011, CH41-014, CH41-016, QB22-08, QB22-09) now say what they need; "1 year(s)" and "month(s)" now read "1 year", "2 years" and so on in 12 questions.
- **Financial Detective:** six new mistake-spotting questions (BM-301 to BM-306), so the challenge has 12 instead of 6. Now 1,576 questions.
- **Fixes:** the quiz no longer shows an error if it is finished twice or after you leave it; on iPhone the Next button, pop-ups, footer and messages stay clear of the home bar and the notch; the Final Assessment areas and chapter-quiz titles now show in Punjabi.
- **Book pages:** the page numbers added in 2.13.1 are kept. The Word file of Revision 2.3 still carries the Revision 2.2 page numbers, so they could not be checked against the 454-page book.
- Tested in a headless browser (jsdom) in all three languages, including 3,000 random taps per language. Not tested on a real iPhone or Android phone.

## What is new in 2.13.1

Aligned with the book's Revision 2.3 (454 pages): page numbers for the chapter questions, the Banker's Eye lines, and the new names Meghna (Chapter 35), Hansa (Chapter 38) and Ambika (Chapter 41). The business game is on pages 365–368.

## What is new in 2.13.0

Full audit of 2.12.0 against the book's Revision 2.2 (1 January 2027, 437 pages), in which repeated passages were removed. All features and saved progress are kept.

- **Repeated questions removed:** 229 questions asked the same thing as another question, with the same figures and the same answer. They are removed and the fuller question stays. A saved list or a challenge link that names a removed question now opens the one that stays. Now 1,570 questions; the 50-question Final Assessment is unchanged.
- **Page numbers:** every chapter question now gives its Revision 2.2 page. Case studies move back 4 pages, and the business game is on pages 348–351. Where a question pointed to a passage that was a repeat, it now points to the copy that stays in the book.
- **Corrections:** a question on Tara's day that did not match the book is removed; the flour question (Chapter 24), the overhead explanation (Chapter 10) and the explanations of the TReDS, IELA and online-order questions now match the book; page references in Chapters 13, 14, 17 and 24; "his" for Mohan, Naresh and Harpreet; expense labels that match the figures; ₹1,67,500 grouping; minus signs written as −₹1,000; seven ratio questions had an impossible choice such as 80000.00, now replaced by a believable wrong ratio; "payment request" in place of "collect request", as in the book; Kamala in place of Meena in Chapter 35.
- **Fairer questions:** in 148 questions the right choice was several times longer than the others, so it could be guessed. The wrong choices are rewritten as believable mistakes of similar length, in English, Hindi and Punjabi. 16 chapter True/False questions are rewritten as true statements, so "False" is no longer right in almost every case (now 22 True, 25 False).
- **Chapter 20:** the woman in the banker's-questions example is now Suman, because the book's Sarla (Sarla's Business Journey) is a different woman.

## What is new in 2.12.0

Aligned with the book's Revision 2.0 (1 January 2027, 441 pages), which adds five boxes to every chapter. Builds on 2.11.0 (audit of 28 December), which also goes live with this version.

- **131 new chapter questions** from the new boxes, in English, Hindi and Punjabi: one on The Banker’s Eye, one on the Practical Problem and one on The Chapter at a Glance or Do This Today for every chapter, plus one on The Business Owner’s Decision Point in Chapters 6, 10, 14, 24, 27, 32, 34 and 36. Every figure checked; the right answers are spread over A to D.
- **Page numbers:** every chapter and case-study question now gives the Revision 2.0 page. The business game is on pages 352–355.
- **Names:** the book now gives each invented woman her own name, and the questions follow it: Ch 4 Sujata, Ch 8 Reena, Ch 13 Neena, Ch 20 Sarala, Ch 27 Deena, Ch 29 Sudha.
- Now 1,799 questions; the 50-question Final Assessment is unchanged; Ask the Book stays off.

## What is new in 2.11.0

Full audit of the live 2.10.1 app (28 December 2026): every screen and mode tested in English, Hindi and Punjabi, the question bank checked, and offline use, phone layout and accessibility reviewed. All features and saved progress are kept.

- **Final Assessment:** in 35 of the 50 questions the right answer was clearly the longest option, so it could be guessed without knowing the answer. The wrong options are rewritten as believable mistakes of similar length, in all three languages. Questions, right answers and explanations are unchanged.
- **Punjabi workings:** 242 calculation questions showed no Punjabi working line; it is now filled in.
- **Read aloud:** Pause and Resume now work on Android phones too, and long passages are read sentence by sentence, so the voice no longer stops half-way on some browsers.
- **Screen readers and keyboards:** after Next, Previous or an answer, focus moves to the new question or to the feedback, so the change is announced.
- **Narrow phones:** long Hindi and Punjabi words wrap instead of pushing tables and options off the screen.
- **Faster start:** the 2.10.1 corrections were being applied once for every question at start-up; they now run once.
- **Offline page:** the message shown before the app is saved on a phone now includes Punjabi (`sw.js`).
- Still 1,668 questions and the 50-question Final Assessment; Ask the Book stays off.

## What is new in 2.10.1

Second check against the book's Word file (My_Business_My_Future_Final_Edition.docx, 28 December 2026). The live site was running 2.10.0.

- **QB38-12:** the question made Chanda the applicant; in the book she is the Vitta Sakhi and ₹30,000 is Reshma's monthly sales. Rewritten in English, Hindi and Punjabi; answer: "Help Reshma keep a record and write the real figure".
- **QB38-04:** explanation now says what Chanda does in the book (two weeks of records, then the real figure).
- **Formula card, DSCR:** now uses the book's exact wording (page 147): (Profit after Tax + Depreciation + Interest on term loans) ÷ (Principal + Interest due in the year).
- No other question changed. Still 1,668 questions and the 50-question Final Assessment; Ask the Book stays off.

## What is new in 2.10.0

Checked question by question against the corrected Final Edition of the book (My_Business_My_Future_Final_Edition.pdf, 27 December 2026). Still 1,668 questions and the 50-question Final Assessment; all features kept; Ask the Book stays switched off.

- **Book page references:** 654 of the 669 chapter questions pointed to pages of an earlier edition. All now point to the Final Edition page. The 20 case-study questions now point to pages 295–298, and the business game note now says pages 307–310 (English, Hindi, Punjabi).
- **Pooja's PMEGP EMI:** ₹8,265 corrected to ₹8,262, and ₹2,175 per lakh to ₹2,174, as in the book (CH16-014, QB16-13, QB17-09, QB17-10).
- **Gopal's flour discount:** interest corrected from ₹1,110 to ₹810 and the net benefit from ₹1,890 to ₹2,190, as in the book (CH26-008, CH26-009, QB26-14).
- **Chanda and Reshma (QB38-04):** garbled question rewritten: "Why should Chanda not write a made-up sales figure such as ₹30,000?"; answer: "The figure must come from Reshma’s own records".
- **EPF question (CH26-014):** the explanation talked about ESI; it now explains EPF (20 or more employees, ₹25,000 wage ceiling from 17 September 2026).
- **Interest subvention (CH41-008):** explanation now says 7% applies on credit up to ₹3 lakh, and above ₹3 lakh up to ₹5 lakh the rate is the lower of MCLR and 10%.
- **Punjabi:** a stray " |" at the end of 1,411 Punjabi explanations is removed; the app name in Punjabi now reads MY BUSINESS MY FUTURE BOOK QUIZ, as in English and Hindi.
- "Scheme figures last updated" now shows 27 December 2026.
- Tested in a headless browser (jsdom): three languages, a 10-question quiz, scoring, saving and reloading progress, read-aloud calls. Not tested on real phones.

## What is new in 2.9.1

- The app is now named **MY BUSINESS MY FUTURE BOOK QUIZ** (title, header, home screen name, certificate, share text, saved-file name). Nothing else changed.

## What is new in 2.9.0

Features brought over from the "If a Banker Becomes a Doctor" quiz. No question, option, answer or explanation was changed (1,668 questions as before).

- **Certificate:** after a quiz with 5 or more answers, tap "Certificate". Type your name (kept only on the phone), then download a PNG, print or save as PDF, or share the picture. Achievement certificate at 60% or more, otherwise Participation. It shows score, grade, quiz name, date, a certificate ID, a QR code to the live quiz, and the line that it is a free learning quiz and not a professional qualification. English, Hindi and Punjabi.
- **My Certificates:** a list on the home screen of certificates made on this device (details only; the picture is redrawn when opened).
- **50:50 lifeline:** once per quiz, removes two wrong options. Not available in the Final Assessment, True/False or matching questions.
- **Optional timer:** off, 30, 60 or 90 seconds per question (Settings and Quiz Modes). It only shows time; it never stops the quiz or removes marks.
- **Large-text mode:** bigger letters and buttons on every screen.
- **Score graph** in My Progress (last 15 quizzes with 5 or more answers; dashed line at 60%).
- **Chapter Journey:** a badge for each of the 41 chapters (at least 5 different questions tried and 80% accuracy).
- **Practise weak areas:** a 10-question quiz from topics below 60% (needs 5 answers in the topic).
- **Challenge a friend:** shares the same book questions as a link with your score to beat. No name is sent.
- Confetti now also appears at 80% and above (it was 90%).
- Fix: choosing "All levels" is now remembered after the app is reopened (it used to return to Beginner).
- Not copied from the other app, because they need material that is not available here: "From the book" chapter summaries, book cover and order button, launch video, ECG and prescription-stamp theme.
- The Punjabi text of the new features is unreviewed. Tested only in desktop Chrome at phone size; not tested on real phones.

## What is new in 2.8.0

- True/False: no tick or cross before answering; ✅/❌ appear only after the answer.
- Counts: home, My Progress, subject cards and chapter lists now agree (1,668 unique questions; 1,235 chapter-linked, part of the same total; 50-question Final Assessment is separate; fresh practice sums are not counted). The "questions are being added" text shows only if a chapter is empty.
- Government scheme questions show "As per current guidelines – please verify locally." and the home page shows "Scheme figures last updated" (edit `SCHEME_DATE` in the PART 9 block).
- Beginner is the default for Quick Quiz, Random Challenge and the Daily Challenge. The Daily Challenge counts only when all questions are answered.
- Previous button in quizzes; Home button asks the same confirmation as Exit.
- Marks vs points line on the quiz screen; "1 mark" grammar; Final Assessment says repeats earn no points.
- Simulation: setup shows how starting cash is worked out; intro states the price is fixed at ₹20.
- Name is optional and is not included in shared text.
- Eleven explanations rewritten (`FIX_E`), and every explanation now starts with the marked correct answer.

## Main features
- 1,576 practice questions in 23 subjects: 1,177 chapter-mapped questions across all 41 book chapters (785 chapter questions with a book page, plus 392 from the Question Bank PDF that are **not** page-checked) and 399 additional practice questions (business mathematics, accounting, practical situations, digital safety, SHG enterprises and case studies). Quick, subject-wise, chapter-wise, daily, mistake-review and special-challenge quizzes; bookmarks and a revision list.
- **Final Assessment:** a fixed paper of 50 questions in eight areas with its own scorecard and best score; it does not change practice points or progress.
- **Business Diagnosis:** 15 original warning-sign situations (assumed figures, not from the book).
- **Business Simulation:** three months of running a snack-packet unit, with an optional protected cash reserve.
- Formula reference, explanations after every answer, scorecards, badges, Trainer Mode, printable and text reports.
- **Ask the Book (new in 2.7.6, SWITCHED OFF in 2.7.10 – no longer in the app):** a home-screen tile where a learner types a question in English, Hindi or Punjabi and gets the closest answers from the material already inside the app, which they can listen to. See “What is new in version 2.7.6” for what it is and is not.
- **Voice on every screen:** a “Listen to this page” button (with Pause and Stop) at the top of every screen reads the menu and its contents aloud in the chosen language; the Formulas box has its own Listen button; quizzes read the question and options, and read the explanation after you answer; you can also speak your answer.
- **App Guide – Listen & Learn:** a separate menu on the home screen with a 13-section, step-by-step guide in English, Hindi and Punjabi. Each section has its own Listen button, and “Listen to this page” reads the whole guide.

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
2. In `sw.js` change `const VERSION` (now `2.13.2`) to a new number, for example `2.13.3`.
3. Upload the changed files. Phones download the new copy, show the update bar, and the old cache of this app is deleted after the update. Without a new version number, phones may keep showing the old copy.

## Add questions or a language
Open `index.html`, find `PART 3 – QUESTION BANK`, copy a `B({ ... })` block and edit it (`L('English','हिन्दी')` for text, `OL([4 options],[4 options])` for options, `a:` is the index of the correct option). To add a language, add it to `LANGS`, copy `UI.en` to `UI.<code>`, translate, and add the same key in subjects, sections, formulas, rules, badges, challenges and each question.

## Verification status
See `QUESTION_BANK_AUDIT.md` (counts, checks, and what is still pending) and `TEST_REPORT.md` (tests actually run). Answer keys and page references have **not** been independently verified against the book by a person.

## What is new in version 2.7.10 (Ask the Book switched off)
- Ask the Book has been removed from the home screen and cannot be opened. Its answers were not reliable enough (the app holds quiz questions, formulas and rules, not the book’s text, so “what is…” questions could return loosely related items). The code stays inside the file, unused, so it can be rebuilt properly later from verified definitions. Nothing else changed: all 1,668 questions, the Final Assessment, Diagnosis and simulation are as before. Service worker v2.7.10.

## What is new in version 2.7.9
- Ask the Book: yes/no questions are no longer shown as answers to “what is…” questions, and weak matches now give “could not find” (for example “what is fixed asset” used to show a question about a personal house). Service worker v2.7.9.

## What is new in version 2.7.8
- Ask the Book: “what is…” questions no longer show worked-figure problems as answers (for example “what is variable expenses” used to show “₹25”). Where the app has only worked examples and no definition, it says it could not find an answer. The example question “What is flat interest?” was replaced by “What is NPA?”. Service worker v2.7.8.

## What is new in version 2.7.7 (Ask the Book answers are more careful)
- Ask the Book now shows an answer only when the words of your question appear together in the material, treats “expense” and “cost” alike, and says “could not find” when the app has nothing suitable. The app holds questions, formulas and rules, not the book’s full text, so some “what is…” questions will get the closest related item or no answer. Service worker v2.7.7. No question, answer, calculation, design or icon changed.

## What is new in version 2.7.6 (Ask the Book)
- **Ask the Book:** a new tile on the home screen. The learner types a question (English, Hindi or Punjabi; the answer is shown in the language chosen in the app). The app shows up to three closest matches, each with the answer, the explanation and where it came from (chapter and question ID, a formula, a rule or the App Guide). Each answer has a **Listen** button, and there is a **Listen to all answers** button and the usual Pause/Stop. Speech uses the device voice (Punjabi: `pa-IN`).
- **What it is:** an offline search over the app's own content: the 1,668 questions with their correct answers and explanations, the formulas, the rules and the App Guide. It works with no internet and costs nothing. **It is not a generative AI and does not write new answers.** If nothing matches well it says so instead of guessing. The book's full text is not inside the app, so it can only answer from what the questions and notes already say; a definition may come back as the explanation of a related question. Answers from the extra practice questions are labelled as not page-checked against the book.
- A real chatbot would need internet and a paid key, which does not fit this app's offline, no-server design; that was your choice when we discussed it.
- The Hindi and Punjabi screen text for this feature is my own and is not reviewed by a native reader. Service worker v2.7.6, because `index.html` changed. No question, answer, calculation, design or icon changed.

## What is new in version 2.7.5 (two question corrections)
- **QB02-10 (Chapter 2)** replaced: “Which of the following is one of the nine boxes on the one-page business sheet?” Correct answer C, Main risks (the old question had no valid answer).
- **QB33-05 (Chapter 33)** revised: the correct option now lists all three out-of-order conditions for CC/OD accounts (balance above limit or drawing power for more than 90 days; no credits for 90 days; credits not covering the interest charged). They are written as alternatives, because the book text I have joins them with “or”.
- Both are updated in English, Hindi and Punjabi with the same correct letter. The count stays 566 imported (1,668 in all); IDs, chapters and everything else are unchanged. Service worker v2.7.5, because `index.html` changed.
- **Not done:** the full question-by-question check of all 566 against “My Business, My Future – Final Edition (8)”. That file was not available in the session, so the other 564 questions are **not** verified. See `QUESTION_BANK_AUDIT.md`, section 24.

## What is new in version 2.7.4 (Trainer how-to button and credit line)
- **Trainer Mode:** besides the “How a trainer uses this” box on the Trainer setup screen (added in 2.7.3), the question screen of a running Trainer session now has an **ℹ How to use** button that opens the same seven steps in a pop-up (English, Hindi, Punjabi; Listen and Close buttons).
- **Credit line:** the footer, the text report and the documents now read “Developed by Anil Sharma, Former General Manager, Central Bank of India · anilrajhor@gmail.com” (Hindi and Punjabi versions in the app). The Hindi and Punjabi wording of the new title and button is my own and is not reviewed by a native reader.
- Service worker v2.7.4, because `index.html` changed. No question, answer, calculation, design or icon changed.

## What is new in version 2.7.3 (wrong-answer pop-up and Trainer how-to)
- **Wrong-answer pop-up:** when a learner picks a wrong answer, a pop-up now opens at once showing what they chose, the **correct answer** (with its letter, or the correct pairs for matching questions) and the explanation. It has a Listen button and a Close button, and also closes when you tap outside it. It works in English, Hindi and Punjabi, and in the Final Assessment. Marks, points, the revision list and scorecards are unchanged: a wrong answer still scores 0. After closing, the red result box and the “View Correct Answer” button are still on the screen as before.
- **Trainer Mode instructions:** the Trainer Mode setup screen now has a “How a trainer uses this” box with seven steps (choose topics, enter participants, show the question, let people answer, Show Answer, enter how many were right, print the group summary), in English, Hindi and Punjabi. The Hindi and Punjabi wording is my own and is not reviewed by a native reader.
- Service worker v2.7.3, because `index.html` changed. No question, answer, calculation, design or icon changed.

## What is new in version 2.7.2 (manifest description)
- `manifest.json` description now says “three-language (English, Hindi and Punjabi)”, matching the page description. Service worker v2.7.2, because `manifest.json` is a cached file. `index.html`, the questions, translations, design and icons are unchanged from v2.7.1.

## What is new in version 2.7.1 (description and version correction)
- The page's meta description now says “three-language (English, Hindi and Punjabi)” instead of “bilingual”. The App Guide line above was corrected the same way.
- Nothing else in the application changed: no question, answer, calculation, design, icon or feature. Service worker v2.7.1 at that time, because `index.html` changed.

## What is new in version 2.7.0 (Punjabi added)
- **Punjabi (ਪੰਜਾਬੀ) is a third language** beside English and Hindi: all 1,668 questions with options and explanations, the Final Assessment, Business Diagnosis, Simulation, App Guide, formulas, badges, challenges, level names and all screens.
- **Status of the Punjabi:** it is Claude's own translation. **No Punjabi reader has reviewed it.** Please have a native reader check it, especially numbers, business terms and the book's names, before relying on it. An in-app note says this on the question-bank screen when Punjabi is selected. Any text without Punjabi falls back to English.
- **Voice:** Punjabi uses the device voice (language `pa-IN`). If the phone has no Punjabi voice, the app shows its usual note, as it does for Hindi.
- **Fix to the Business Diagnosis screen:** version 2.6.0 could show blank text on the Diagnosis screen. This package corrects it.
- Service worker v2.7.0 at that time, because `index.html` changed.

## What is new in version 2.6.0 (Question Bank PDF imported)
- **566 new chapter-wise questions** (English and Hindi, with explanations; Punjabi added in 2.7.0) from the Complete Question Bank PDF, in a new section called “Chapter Question Bank (extra practice)”. They also appear in chapter-wise quizzes, so every chapter now has 27–40 questions.
- 49 PDF questions that were almost identical to questions already in the app were not added again. The existing 1,102 questions, the Final Assessment, the Diagnosis and the Simulation are unchanged.
- **Status of the new questions:** answer keys and explanations are as written in the PDF. They have **not** been checked against the book's pages or any outside source, and the Hindi has been tidied by script (broken letter spacing repaired) but **not** read by a native Hindi reader. Please review before wide release. See `QUESTION_BANK_AUDIT.md`, section 18.
- Service worker v2.6.0, because `index.html` changed.

## What is new in version 2.5.0 (voice everywhere and App Guide)
- New **App Guide – Listen & Learn** menu (home screen): 13 sections covering getting started, choosing a quiz, answering, listening and speaking, marks and badges, revision and bookmarks, Final Assessment, Business Diagnosis, Business Simulation, Trainer Mode, Formulas, settings/backup/offline, and what to do if voice does not work. English and Hindi; a Listen button for each section.
- **Listen to this page** on every screen except the quiz and Trainer question screens (they already have their own Listen controls). It reads the visible text of the screen, skipping icons and the voice bar itself, and follows the language you chose. Pause and Stop work as in quizzes.
- Listen button in the Formulas box and in confirmation dialogs; **Listen to explanation** after answering in a quiz and after “Show Answer” in Trainer Mode.
- No existing feature, question, calculation or saved progress was changed. Service worker v2.5.0, because `index.html` changed.
- Voice uses the device’s own text-to-speech, so it works only where the phone or browser provides a voice for the language (see Browser compatibility).

## Version 2.4.3 (documentation and packaging corrections)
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
