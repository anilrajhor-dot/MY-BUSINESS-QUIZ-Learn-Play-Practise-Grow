# Question Bank Audit – MY BUSINESS QUIZ v2.7.10 (05 Dec 2026)

Developed by Anil Sharma, Former General Manager, Central Bank of India · anilrajhor@gmail.com

Each check is reported separately. A pass in one category does not imply a pass in another. **Nothing in this report claims that every question has been checked against the source book.** Only the checks named as book checks below did that, and only for the questions they cover.


## 0. Summary of this audit

| Item | Result |
|---|---|
| Practice question bank | **1,668** questions (1,102 earlier + 566 imported from the Question Bank PDF in v2.6.0) |
| Chapter-mapped questions | **1,235** (chapters 1–41): 669 page-and-keyword checked against the book + 566 imported from the PDF, **not** page-checked |
| Additional practice questions | **433** (1,102 − 669: maths 100, accounting 75, practical 75, cyber 40, SHG 40, case studies 20, earlier supplied 83) |
| Chapters | **41**, each with **at least 27** chapter-mapped questions (minimum 27, maximum 40); the original 669 alone gave at least 15 per chapter |
| Unique IDs | 1,718 IDs checked (bank + Final), **0 duplicates** |
| Structure | 1,668 validated, 0 removed: unique ID, subject, type, level, option count, valid answer index, English and Hindi text |
| Final Assessment | 50 fixed questions FA-001..FA-050, **separate** from the bank |
| Business Diagnosis | 15 original situations DG-01..DG-15, **separate** from the bank |
| Independent factual verification of every answer and page | **Not done. Pending.** See sections 8, 9 and 12 |

## 1. Counts

| Item | Count |
|---|---|
| **Total fixed questions in the general bank** | **1668** |
| Final Assessment (separate fixed paper, FA-001..FA-050; **not** in the 1668) | **50** |
| Business Diagnosis situations (separate module, DG-01..DG-15; **not** in the 1668) | **15** |
| Questions covered by the duplicate-ID check (bank + Final) | 1718 |

### By category (inside the 1668)
| Category | Planned | In the bank |
|---|---|---|
| Chapter questions (41 chapters, at least 15 each) | 615 | 669 |
| Business maths (BM-101..200) | 100 | 100 |
| Accounting / financial statements (AC-101..155, BS-001..020) | 75 | 75 |
| Practical business situations (BK-201..275) | 75 | 75 |
| Digital banking / cyber safety (CY-001..040) | 40 | 40 |
| SHG / group enterprise (GR-001..040) | 40 | 40 |
| **Sub-total against the 945 plan** | **945** | **999** |
| Case-study questions (CS-001..020, Part VII) | – | 20 |
| Earlier questions kept from versions 1 and 2 (BM-001..050 etc.) | – | 83 |
| Chapter Question Bank PDF import (QB01-01..QB41-15, added in v2.6.0; see section 18) | – | 566 |
| **Total** | – | **1668** |

### Reconciling the 945 plan with the 1668 bank
- The plan was 615 chapter + 330 other = 945. The bank holds 999 in those same categories, which is 54 more than planned. All of the surplus is in chapters: some chapters have 16–25 questions because the book gave more checkable material (section 2). The 330 non-chapter questions are exactly on plan.
- Beyond the 945 there are 20 case-study questions (Part VII, subject S20) and 83 earlier questions kept as instructed. 999 + 20 + 83 = 1102 (the v2.5.0 bank). In v2.6.0 the 566 PDF questions were added on top: 1102 + 566 = 1668.
- The Final Assessment (50) and Business Diagnosis (15) are **not** part of the 1668 and are never drawn into other quizzes.
- Nothing was removed to make the count match 945.

## 2. Chapter-wise counts (all 41 chapters playable)
| Chapter | Questions |
|---|---|
| 1 | 15 |
| 2 | 15 |
| 3 | 15 |
| 4 | 15 |
| 5 | 15 |
| 6 | 15 |
| 7 | 15 |
| 8 | 15 |
| 9 | 15 |
| 10 | 15 |
| 11 | 15 |
| 12 | 15 |
| 13 | 15 |
| 14 | 15 |
| 15 | 15 |
| 16 | 15 |
| 17 | 15 |
| 18 | 15 |
| 19 | 15 |
| 20 | 22 |
| 21 | 15 |
| 22 | 15 |
| 23 | 15 |
| 24 | 15 |
| 25 | 15 |
| 26 | 16 |
| 27 | 15 |
| 28 | 15 |
| 29 | 16 |
| 30 | 18 |
| 31 | 20 |
| 32 | 23 |
| 33 | 17 |
| 34 | 25 |
| 35 | 17 |
| 36 | 19 |
| 37 | 15 |
| 38 | 20 |
| 39 | 15 |
| 40 | 16 |
| 41 | 20 |

Minimum 15, maximum 25; 41 of 41 chapters populated.

## 3. Final Assessment (kept separate)
50 fixed questions (FA-001..FA-050): all with four options; one correct answer each, an explanation for every question, English and Hindi. It has its own scorecard with a breakdown by area and its own best score. Taking it does not change points, progress, the revision list or the general best score.

| Area | Questions |
|---|---|
| Entrepreneurship | 6 |
| Business planning | 6 |
| Business finance and costing | 7 |
| Banking and credit | 7 |
| Accounting | 6 |
| Marketing | 6 |
| Digital safety | 6 |
| SHG enterprise | 6 |

Status: structure and the 10 numeric answers were verified by script (test-final.js). The questions are original; **they have not been checked against the book** and need editorial verification (section 8).

## 4. Business Diagnosis (separate module)
15 situations. The old bank contained **no ready-made set of 15 warning-sign situations**, so these were written new for this module. Each has a warning sign, possible cause, record to examine, best corrective action, consequence of ignoring it, and four situation-specific options (60 options, none repeated across situations; the correct option is spread over positions A–D as 4/4/3/4). Figures are assumed; the screen says they are neither book cases nor audited cases. They need editorial verification.

## 5. Checks, reported separately
| Check | Tool | Result |
|---|---|---|
| Duplicate IDs | audit2.js | 0 duplicates in 1718 questions |
| Structural validation | test-engine.js | 1668 validated, 0 removed (unique id, subject, section, type, level, option count, valid answer index, EN and HI text) |
| Final Assessment structure | test-final.js | 783 checks passed |
| Diagnosis structure | test-diag.js | 380 checks passed |
| Duplicate stems | test-engine.js, audit.js, test-final.js | 0 exact duplicates; no Final question repeats a bank stem. Textual only, not a check of meaning |
| Numeric answers, generated | nverify.js | 130 recomputed independently, 0 mismatches (plus 7,600 generated practice questions re-checked in test-engine) |
| Numeric answers, hand-written | script comparing last worked step with the correct option; separate recomputation for GR, FA and BM-001..027 | 191 worked calculations: 188 matched, 3 flagged and reviewed by hand (all correct); 11 GR, 10 FA and 25 BM-001..027 recomputed, 0 mismatches |
| Book source (page and keyword) | bookcheck.js | 669 book-page chapter questions: 669 keywords found on their cited printed pages; 0 problems. The 566 imported PDF questions are excluded from this check by design (they carry no page reference) |
| Hindi completeness | audit.js, audit2.js, hiscan.js | see section 6 |

## 6. Hindi completeness and quality
- **Completeness:** all 1718 questions (bank and Final) have a Devanagari question and explanation and four (or two) Hindi options. Matching questions have Hindi pairs. The scan (hiscan.js) lists 63 items (21 of them in the imported PDF questions). Every one is an acronym, scheme or app name, web address, an SMA stage label such as SMA-0/1/2, or a deliberate English gloss in brackets (CH06-001 “viable”); none is untranslated sentence text. **BM-031, BM-032 and BM-033:** the Hindi answer options are complete in the version supplied and display in the Hindi quiz (checked in the running app). One term in BM-031's explanation was made consistent with its option.
- **Fixed in this version:** options holding only a number and a unit word in English (for example “40 days”, “About ₹583”, “2 times”) now show Hindi words in Hindi mode; worked calculation steps (about 300 questions) are now translated and no longer show English words in Hindi mode; one distractor (“her caste”) was replaced by a neutral one.
- **Quality:** an automated scan checks for English words, spacing and punctuation faults, and a read of a random sample of 14 questions found the Hindi natural. **No complete human read-through of every Hindi question has been done.** A native Hindi reviewer should read the full bank before wide release.

## 7. Page-reference coverage
- 669 of 669 chapter questions carry a printed page and are verified (page and keyword) against the PDF.
- 20 case-study questions cite a Part VII page, and the keyword was confirmed on that page.
- 979 questions carry no book page: 413 original practice and earlier supplied questions, and the 566 imported PDF questions (their answers and explanations come from the PDF and were not page-checked against the book; see section 18). The Final Assessment also claims no page.

## 8. Questions requiring editorial verification
Not checked against the book and not read by a second person. Please review before treating them as verified:
- Final Assessment: 50 (all)
- Business Diagnosis: 15 situations (all)
- Practical business situations BK-201..275: 75 (all)
- Cyber safety CY-001..040: 40 (facts such as the 1930 helpline follow the book; confirm current official details)
- SHG / group enterprise GR-001..040: 40 (general SHG practice; confirm local rules)
- Accounting concept questions (AC-131..155, BS-001..020): 45
- Earlier questions (BM-001..050, BK-001..106, AC-001..017 and others from the supplied bank): 83; checked for structure and answer keys, not against the book
- Part VII case-study questions: 20 (keywords confirmed on the page; wording not independently reviewed)
- Scheme and regulation statements (PMFME, PMEGP, SMA stages, insurance schemes and similar) are phrased “according to the book”; confirm current terms with SRLM, the bank or the Ministry.

## 9. Questions requiring calculation verification
- Independently recomputed by script, 0 mismatches: 130 generated questions (BM-101..200, AC-101..130), BM-001..027, 10 Final questions, 11 GR questions.
- Chapter calculations with worked steps (166 questions): the answer was matched by script to the last worked step, and 3 flags were reviewed by hand. This is a consistency check between the worked steps and the answer. It is **not** an independent derivation, and the figures in each stem were not re-read from the book by the script. A person should still check these: CH01-008, CH01-010, CH03-009, CH04-013, CH05-012, CH05-015, CH06-007, CH06-009, CH06-010, CH06-011, CH06-015, CH07-013, CH08-008, CH09-005, CH09-008, CH09-011, CH09-012, CH09-015, CH10-004, CH10-005, CH10-006, CH10-008, CH10-009, CH10-010, CH10-011, CH10-013, CH10-014, CH10-015, CH11-010, CH11-012, CH12-009, CH12-010, CH12-013, CH12-014, CH13-003, CH13-006, CH13-009, CH13-011, CH13-012, CH13-014, CH13-015, CH14-002, CH14-009, CH14-010, CH14-011, CH14-012, CH15-011, CH16-012, CH16-013, CH17-008, CH17-009, CH17-013, CH18-009, CH19-014, CH20-006, CH20-007, CH20-009, CH20-013, CH20-014, CH20-016, CH20-018, CH20-019, CH20-020, CH20-022, CH21-012, CH22-006, CH23-005, CH23-008, CH23-009, CH23-012, CH23-015, CH24-004, CH24-005, CH24-008, CH24-009, CH24-011, CH24-012, CH24-015, CH25-007, CH25-008, CH25-015, CH26-006, CH26-007, CH26-008, CH26-009, CH26-011, CH26-012, CH26-013, CH26-016, CH27-004, CH27-005, CH27-007, CH27-008, CH27-010, CH27-012, CH27-014, CH28-008, CH28-009, CH28-010, CH28-014, CH30-008, CH30-009, CH30-011, CH30-014, CH30-015, CH30-018, CH31-007, CH31-008, CH31-009, CH31-010, CH31-011, CH31-013, CH31-014, CH31-019, CH32-007, CH32-010, CH32-011, CH32-012, CH32-013, CH32-014, CH32-015, CH32-016, CH32-020, CH32-023, CH33-012, CH33-014, CH34-005, CH34-006, CH34-009, CH34-010, CH34-013, CH34-018, CH34-019, CH34-020, CH34-023, CH34-025, CH35-008, CH35-012, CH35-013, CH35-016, CH36-009, CH36-010, CH36-018, CH37-009, CH37-010, CH37-011, CH37-015, CH38-009, CH38-013, CH38-016, CH38-018, CH38-020, CH39-010, CH39-011, CH39-015, CH40-008, CH40-009, CH40-010, CH40-012, CH40-014, CH40-015, CH41-013, CH41-014, CH41-015, CH41-016, CH41-017.

## 10. Limits
- Score bands are practice feedback, not certification. Points and badges are for motivation.
- No question was deleted. This audit claims no factual verification beyond what is stated above.

## 11. Simulation: assumptions and calculations

**Book-based rules** (compared by hand with the rules card and decision tables on printed pages 311–312 of the book in this round): selling price ₹20; material ₹12 per packet with basic tools and ₹11 with the machine; drawings ₹3,000 a month, not a business expense; depreciation ₹333 a month, a cost in profit but not paid in cash; spoilage of 10% of unsold packets at month-end, counted as a loss at material cost; a ₹6,000 emergency in month 2, with a ₹1,000 moneylender fee if cash is short; packets sold = the smallest of demand, capacity and stock; material equal to packets sold is bought for cash after each month's sales; home room (₹0, 500 packets) or shed (₹2,500, 1,000 packets); basic tools ₹8,000 or machine ₹20,000; optional ₹15,000 loan for the machine with ₹1,100 a month for three months (₹950 principal and ₹150 interest; interest is a cost, repayment is not); marketing none/low/high at ₹0/₹1,000/₹3,000 for 300/450/650 packets; credit adds 250 packets, paid after 60 days; opening cash ₹50,000.

**Additional assumptions** (not stated in the book; shown to the learner on the setup screen under "Assumptions" and in the README):
- The ₹6,000 emergency in month 2: the book describes it as “a family illness or a repair” and does not decide which. **Default (assumption): personal / family payment** – it reduces business cash and is not deducted from business profit. **Alternative (assumption): business repair** – it reduces both business cash and business profit. The learner chooses on the setup screen; the default is personal. Verified in code (`05-sim.js`: profit deducts the amount only when the business option is chosen) and by test-sim.js, which checks both treatments.
- The book does not say how the moneylender amount is repaid. Here the amount borrowed stays outstanding and the ₹1,000 fee is a cost in profit.
- A cash shortfall is tested at the end of the month, after all receipts and payments.
- Cash sales are filled first up to the marketing demand; extra credit demand is filled by credit sales to shops.
- Spoilage uses whole packets, rounded down.

**Cash reserve.** The reserve is a **warning line, not a lock**: if closing cash falls below it, the month is flagged, but the owner can still spend it. By default the reserve does not change the maximum initial stock, so the book's rules are unchanged. An **optional "keep this reserve aside" checkbox**, off by default, holds the reserve back when the maximum initial stock is calculated. Example: with tools, ₹8,000 reserved, the maximum falls from 3,500 to 2,833 packets, and starting cash stays at or above the reserve.

**Checks run:** test-sim.js (60,337 checks) reproduces the three book outcomes A, B and C exactly, plus hand-worked financed, moneylender and capacity scenarios, 3,000 random plays and the reserve option. The three outcomes come from the brief supplied for this app; **they have not been re-derived from the book's worked answers by an independent reviewer. Pending.**

## 12. Accounting and business-calculation review (this round)

A scripted scan (`review-num.js`) selected the 476 questions whose stem contains figures (₹, %, or numbers of two or more digits, or a worked-calculation field) and checked, for each: valid answer index, equal option counts in English and Hindi, no duplicate options, the same numerals in English and Hindi (stem, options, explanation), and that the correct figure appears in the worked steps. Keyword matches by topic (overlapping, a question can count in several): gross profit/margin 23; mark-up/margin 24; contribution and break-even 34; working capital and current ratio 23; cash flow and cash book 10; stock and cost of goods sold 57; debtors and creditors 30; loan, interest, EMI, principal and DSCR 128; depreciation 19; drawings and capital 64; personal versus business spending 12; repayment capacity 8.

**Result:** 10 items were flagged. Nine were false alarms (Indian digit grouping such as ₹1,00,000, a repeated number written as "10-10" in Hindi, or a unit word). **One was a real, small Hindi inconsistency, now corrected:**

| ID | Issue | Correction |
|---|---|---|
| CH07-013 | The English stem says the school canteen "pays after 30 days"; the Hindi stem omitted it | Hindi stem now includes "30 दिन बाद भुगतान करती है". The answer (5 times), options, index and explanation are unchanged |

No genuine error was found in any calculation, answer option, answer index or explanation, and no answer key was changed. Independent recomputation behind this: 130 generated questions (nverify.js), BM-001..027, 11 GR and 10 Final answers, plus the worked-step consistency check described in section 9.

**What this review is not.** It is a script plus hand review of the flagged items. It did not re-derive every one of the 476 questions by hand, and it did not check the figures in each stem against the book. CH36-014 ("When does the 90-day plan say to apply for a loan?") has an explanation that does not directly state why the answer is correct; the answer was left unchanged and is listed for editorial review.

## 13. Structural validation versus factual verification

- **Structural validation (done, by script):** IDs, options, answer indices, English and Hindi presence, duplicate stems and options, bank/Final separation, Diagnosis fields.
- **Arithmetic validation (done, by script, for the groups named above):** a figure recomputed independently of the question text.
- **Book keyword check (done for 669 chapter and 20 case questions):** the question's keyword was found on its cited printed page. This shows the page is relevant. It is **not** proof that the stated answer is correct.
- **Factual verification of answer keys and page references by a person against the book: not done. Pending.**
- **Items still needing manual verification:** everything listed in sections 8 and 9, the Hindi wording of the whole bank (section 6), the three simulation outcomes (section 11), and current official details of schemes, regulations and helplines.

## 14. Changes in v2.4.1

1. Hindi Business Diagnosis introduction replaced with the supplied wording; the English text now says the same (original situations, based on assumptions, for learning only, not from the book, not audited cases). The 15 situations and answer keys are untouched.
2. Menu wording: "More book subjects (questions to be added)" is now "Book chapters and learning topics – ready for practice" (Hindi: "पुस्तक के अध्याय और सीखने के विषय – अभ्यास के लिए तैयार"). That list only appears if a subject has no questions; all 41 chapters and every listed subject have questions.
3. The Special Challenges "Business Activity Expert", "Know Your Business Constitution" and "Become an Entrepreneur" showed "Coming soon" because no question carried their tags. They now draw on the existing questions of subjects S02+S10, S09 and S01. No question was added, removed or changed for this. The "Coming soon" label stays only as the fallback for a challenge with fewer than 3 questions.
4. CH07-013 Hindi stem corrected (section 12).
5. CS-019 Hindi stem now says “भाग VII” instead of “Part VII”.
6. Service worker version 2.4.1 at that time, because index.html changed. New test: test-scorecard.py.

## 14b. Changes in v2.4.2
1. `manifest.json`: icon purpose `any`, `id` added; service worker raised to 2.4.2 for that reason.
2. README: the Simulation assumption about the ₹6,000 emergency was wrong (it said business expense). Corrected to the real logic: default personal/family payment (cash only), optional business repair (cash and profit); both are simulation assumptions. `index.html` and `sw.js` were not changed for this, so the version stays 2.4.2.
3. Documentation cross-checked (section 17).

## 14c. Changes in v2.4.3
1. In-app wording: the personal/family emergency option now reads “Personal / family payment (default assumption): cash only, not a business expense” (Hindi: “निजी / पारिवारिक भुगतान (मूल मान्यता): केवल नकद, व्यावसायिक खर्च नहीं”). It no longer says “as in the book”. No calculation, default or other option changed.
2. Service worker 2.4.3, because `index.html` (a cached file) changed.
3. README corrected (section 14b item 2) and all three documents re-synchronised.

## 14d. Changes in v2.5.0
1. New **App Guide** screen (13 sections, English and Hindi) and a “Listen to this page” voice bar on every screen except the quiz and Trainer question screens; Listen buttons in the Formulas and confirmation dialogs; “Listen to explanation” in quizzes and Trainer Mode. Service worker 2.5.0.
2. **Nature of the new text:** the guide is operating instructions written for this app. It contains no quiz questions, no book facts and no figures other than the app's own settings, so it needs no book verification. Its **Hindi has not been read by a native reviewer** (pending, like the rest of the Hindi). The guide's description of the Business Simulation and Diagnosis repeats the existing in-app wording (default personal/family emergency assumption; Diagnosis situations are original, assumption-based, not from the book).
3. The question bank (1,102), Final Assessment (50), Diagnosis (15), simulation calculations and saved progress are untouched; all earlier suites still pass.

## 14e. Changes in v2.6.0
1. **Question Bank PDF imported** (section 18): 566 new chapter-mapped questions (IDs QB01-01..QB41-15), English and Hindi, in a new section “Chapter Question Bank (extra practice)”. The existing 1,102 questions, the Final Assessment (50), the Diagnosis (15) and the simulation are untouched.
2. In-app bank note updated to say these extra questions are not page-checked against the book.
3. Service worker 2.6.0, because `index.html` (a cached file) changed. Test scripts updated only where they hard-coded the old counts (1,102; 15 per chapter) or required a book page for every chapter-mapped question; the page-and-keyword check still covers all 669 original chapter questions.

## 15. Question types and subject-wise distribution (inside the 1,668)

| Type | Questions |
|---|---|
| Multiple choice (mcq) | 1,040 |
| Calculation (calc) | 332 |
| What would you do (wwyd) | 219 |
| True / false (tf) | 68 |
| Spot the mistake (mistake) | 6 |
| Matching (match) | 3 |
| **Total** | **1,668** |

| Subject | Questions |
|---|---|
| BM Business Mathematics & Financial Statements | 150 |
| BK Business Knowledge & Smart Decisions | 91 |
| AC Accounting and Financial Statements | 72 |
| S01 Becoming an Entrepreneur | 87 |
| S02 Business Ideas and Opportunity Identification | 84 |
| S03 Business Planning | 58 |
| S04 Market Survey and Customer Understanding | 56 |
| S05 Project Report Preparation | 29 |
| S06 Banking and Financial Literacy | 57 |
| S07 Business Loans and Credit Appraisal | 127 |
| S08 Government Schemes and Institutional Support | 86 |
| S09 Business Establishment and Legal Formalities | 58 |
| S10 Business Operations and Management | 114 |
| S11 Marketing and Sales | 59 |
| S12 Business Accounting | 30 |
| S13 Profit and Loss Account | 32 |
| S14 Balance Sheet | 20 |
| S15 Cash Flow and Working Capital | 35 |
| S16 Pricing and Costing | 27 |
| S17 Business Growth and Expansion | 40 |
| S18 SHG-Based Enterprises | 265 |
| S19 Digital Payments and Cyber Safety | 71 |
| S20 Case Studies | 20 |
| **Total** | **1,668** |

## 16. PWA package check (v2.7.10)
- `manifest.json` parses; it has name, short name, start URL `./index.html`, scope `./`, display `standalone`, theme `#0f766e`, background `#f1f5f7`, and three icons that all exist (192 and 512 PNG, SVG). Icon purpose is `any`.
- `index.html` links `manifest.json`, `icon.svg` and `icon-192.png` (apple-touch icon); the theme colour matches the manifest. `sw.js` caches `./`, `index.html` as required, and the manifest and four icons as optional. All names exist in the folder. No external URL is loaded by the app.
- Not checked against the book or a real device: see section 13 and `TEST_REPORT.md`.

### Icon package (checked in the final documentation pass)
- `icon.svg` parses as XML, has `viewBox="0 0 512 512"` and no fixed width or height, so it scales; `icon-192.png` is exactly 192 × 192 and `icon-512.png` exactly 512 × 512; all three exist and are real PNG/SVG files.
- Names match exactly in `manifest.json` (all three), `index.html` (`icon.svg`, `icon-192.png`) and `sw.js` (all three). No obsolete name remains.
- Same design in all three (teal background, white two-panel card with a divider, ₹ on the left, amber tick badge on the right), confirmed by viewing the SVG rendered beside both PNGs. Two minor differences, left unchanged: the SVG has rounded corners while the PNGs are full-square (launchers apply their own mask), and the ₹ in the SVG is a text glyph, so its shape depends on the device font. No icon was created or changed.

## 17. Cross-document consistency (README, this audit, TEST_REPORT)
Checked: name and version 2.7.10 (service worker `2.7.10`); 1,668 questions; 1,235 chapter-mapped across 41 chapters (669 page-checked + 566 PDF-imported); 433 additional; 23 subjects; Final Assessment 50 separate; Diagnosis 15 separate; the ₹6,000 emergency treatment (README, this audit and the in-app text now describe the same logic); icon filenames; browser, offline and mobile testing status (desktop Chrome only, real devices not tested); pending human verification. The only discrepancy found was the README's emergency-payment line, now corrected. The in-app option label, which used to say “as in the book”, was reworded in v2.4.3 to “default assumption”; the book (p. 311) says only “a family illness or a repair”, and its sample outcomes and score sheet treat the amount as cash only, which is why it is the default. Older "What was new" notes keep their own version numbers on purpose.

## 18. Question Bank PDF import (v2.6.0)
Source: `My_Business_My_Future_Complete_Question_Bank.pdf` (429 pages; 41 chapters × 15 = **615** questions, each with English and Hindi, four options, a key and an explanation).

| Step | Result |
|---|---|
| Questions parsed from the PDF | 615 (all with four options, a key letter and an explanation in English and Hindi) |
| Skipped as near-identical to an existing question | **49** (47 with stem similarity ≥ 0.9 and 2 whose stems are identical to an existing question's while the options differ: PDF 6.6 ≈ CH05-003 and 31.1 ≈ BM-029). The full list is at the end of this section |
| Imported | **566** (IDs QBcc-nn: cc = chapter, nn = PDF question number) |
| Added per chapter | 12 to 15 (chapter totals are now 27 to 40) |
| Types | 447 multiple choice and 119 situation-based (“What would you do”); level from the PDF tag (Easy 1, Medium 2, Hard 3) |
| Original wording | The existing 1,102 questions were not changed, including the roughly 75 that are reworded versions of PDF questions; both versions are kept |

**Checks done (by script):**
- Every question's **answer key letter** was matched against the key block: the key's English answer text equals the text of that option for all 615 (one wrapped line in 23.14 needed a manual fix), so the answer index is aligned with the PDF's key.
- Every Hindi explanation begins with the Hindi text of the keyed option for 614 of 615 (one fixed by hand).
- Numbers and ₹ amounts in English and Hindi were compared question by question (stem, options, explanation) as a multiset; the 11 differences found were fixed by hand or confirmed harmless (a bare number written with ₹ in only one language).
- The engine's checks (unique IDs, subject, type, level, four options, valid answer index, EN/HI present, no duplicate stems, 41 chapters) pass on all 1,668 questions.

**Hindi repairs made to the PDF text:** the PDF's Hindi text has broken conjuncts when extracted (for example “कु छ”, “ख़ रीद”, “के वल”, “कै से”) and misplaced ₹ signs. These were repaired by rule and by hand (a fixed word list, a nukta/conjunct joining rule, ₹ restored from the English). Thirteen question stems whose Hindi could not be repaired reliably were rewritten by hand to match the English. **This is an automated repair, not a human read-through.**

**Not done / limits (honest status):**
- The PDF's **answer keys, explanations and facts were not independently verified** against the book or any outside source. They carry **no page reference or keyword**, and the book page check (bookcheck.js) skips them by design. Questions that use a rate, a limit or a scheme rule (for example SMA stages or subsidy percentages) are reproduced from the PDF as written; several PDF explanations themselves tell the learner to confirm current terms with the lender or agency.
- **Hindi has not been read by a native reader.** Machine scans found no leftover garbled spacing in the common patterns, but rarer ones may remain.
- Numeric answers in the imported questions were **not** recomputed by script (nverify.js covers the earlier 130 calc questions only). The review-num scan compared numerals between English and Hindi and flagged two harmless items (QB15-13, QB32-14).
- Source marking in the app: the section is labelled “Chapter Question Bank (extra practice)” and the bank note says the answers are not page-checked.

**Skipped PDF questions (49): PDF number → existing app question it duplicates (stem similarity)**

2.11 → CH02-012 (0.91); 3.1 → CH03-003 (1.00); 3.7 → CH03-009 (1.00); 4.1 → CH04-014 (1.00); 4.7 → CH04-004 (0.90); 5.1 → CH05-014 (1.00); 5.2 → CH05-001 (1.00); 6.4 → CH06-013 (0.93); 6.6 → CH05-003 (0.50); 7.1 → CH07-014 (1.00); 7.6 → CH07-009 (1.00); 8.1 → CH08-014 (1.00); 8.2 → CH08-001 (1.00); 9.1 → CH09-014 (1.00); 9.9 → CH09-005 (0.94); 10.1 → CH10-004 (0.97); 10.7 → CH10-013 (0.93); 10.8 → CH10-009 (0.94); 12.10 → CH12-013 (1.00); 13.2 → CH13-002 (0.97); 13.4 → CH13-004 (1.00); 14.2 → CH14-004 (0.97); 16.14 → CH16-010 (0.95); 18.1 → CH18-013 (1.00); 18.6 → CH18-005 (0.92); 18.7 → CH18-009 (0.90); 20.7 → CH20-013 (0.91); 22.2 → CH22-009 (1.00); 22.7 → CH22-006 (0.93); 23.7 → CH23-015 (0.94); 24.1 → CH24-014 (1.00); 24.8 → CH24-015 (0.97); 25.3 → CH25-002 (1.00); 25.6 → CH25-012 (0.93); 26.2 → CH26-004 (1.00); 26.3 → CH26-002 (1.00); 28.1 → CH28-015 (1.00); 30.1 → CH30-016 (1.00); 30.7 → CH30-018 (1.00); 30.13 → CH30-006 (1.00); 31.1 → BM-029 (0.39); 31.8 → CH31-008 (0.90); 31.12 → CH31-017 (0.96); 32.6 → CH32-005 (1.00); 32.9 → CH32-023 (0.94); 32.11 → CH32-021 (0.98); 33.7 → CH33-012 (0.91); 37.7 → CH37-009 (0.94); 41.9 → CH41-015 (0.91)

## 19. Punjabi translation (v2.7.0)
- Coverage: all 1,668 questions (1,102 original plus 566 PDF-import) have Punjabi question text, options and explanations; the Final Assessment (50 questions), Diagnosis, Simulation and fixed screens are also in Punjabi. Structural checks: option and match-pair counts equal the English; no question removed.
- Status: Claude's own translation, **not reviewed by a native Punjabi reader**. Answer keys are unchanged from English and were not re-verified. Numbers and acronyms (EMI, GST, UPI, DSCR and similar) are kept as in English.
- Pending: native Punjabi review; testing with a real `pa-IN` device voice; testing on real phones.
- The v2.6.0 Diagnosis blank-text bug is fixed in this package.

## 20. Changes in v2.7.1
Only the page's meta description (now three-language) and the service worker version changed. The question bank, answers, explanations, calculations and Punjabi text are identical to v2.7.0. No error was found, so nothing else was altered.

## 21. Changes in v2.7.2
Only the `manifest.json` description (now three-language) and the service worker version (2.7.2) changed. `index.html`, the question bank, answers, calculations, translations and icons are byte-identical to v2.7.1 (compared file by file).

## 22. Changes in v2.7.3
Two interface additions only: a pop-up that shows the correct answer after a wrong answer, and a seven-step “How a trainer uses this” box on the Trainer setup screen (English, Hindi, Punjabi). The question bank, answers, explanations, calculations and existing translations are unchanged. The new Hindi and Punjabi instruction text is not reviewed by a native reader.

## 23. Changes in v2.7.4
Interface text only: an “ℹ How to use” button on the running Trainer screen, and the credit line now naming Anil Sharma as Former General Manager, Central Bank of India (English, Hindi, Punjabi). The question bank, answers, explanations, calculations and existing translations are unchanged.

## 24. Verification of the 566 imported questions against the Final Edition (v2.7.5)

**What was and was not possible.** You asked for every one of the 566 questions to be checked against “My Business, My Future – Final Edition (8)”. **That file was not in the session** (only the earlier “Soft Copy” PDF and the Question Bank PDF were). Its page numbers differ from the Soft Copy (for example the nine-box passage is printed page 8 in the Soft Copy, not page 19). So **the question-wise verification against the Final Edition was NOT performed**, and no question is reported as “verified against the latest book”.

**Done**
| Item | Result |
|---|---|
| Correction 1, QB02-10 (Chapter 2) | Replaced as instructed, English, Hindi, Punjabi; correct letter C in all three; level changed from Hard to Medium (it is now a direct recognition question) |
| Correction 2, QB33-05 (Chapter 33) | Option D now lists all three conditions; the other options are unchanged; correct letter D in all three. **Interpretation to confirm:** the Soft Copy text joins the three conditions with “or”, so they are written as “if any one of these happens”. If the Final Edition requires all three together, the wording must change |
| Count and IDs | 566 imported, 1,668 in all, 0 duplicate IDs, no ID or chapter changed |
| Numerical recomputation (independent, by script, not from the answer keys) of 15 figure answers in imported questions: QB03-14, QB04-09, QB06-15, QB07-15, QB13-09 (three figures), QB13-13, QB14-15 (three figures), QB15-06, QB20-08, QB32-15, QB38-10 | All matched the stated answers (rounded as stated). This covers only those items; the other imported numeric questions were not recomputed in this round |
| Rules cross-read against the **Soft Copy** (an earlier edition): SMA-0 1–30, SMA-1 31–60, SMA-2 61–90 days; term-loan NPA after 90 days; agricultural loans by crop season (two seasons short-duration, one long-duration); CC/OD out-of-order conditions | The Soft Copy text agrees with QB33-02, QB33-03, QB33-08, QB33-15 and QB33-05. This is **not** verification against the Final Edition |

**Your categories 1–8**
1. Verified correct against the Final Edition: **none could be reported** (file unavailable).
2. Incorrect answer keys found: QB02-10 (defective question, replaced). No other found, but not checked against the Final Edition.
3. Incorrect explanations: QB33-05 (incomplete, revised).
4. More than one possible correct answer: none found beyond the two above, not checked against the Final Edition.
5. Numerical errors: none found in the 15 recomputed items above.
6. Wording improvement: QB02-10 and QB33-05 only.
7. Needs external regulatory verification (flagged, not changed): QB17-11 (MSME size limits), QB17-13 (FSSAI threshold from 1 April 2026), QB17-14 (PM SVANidhi loan steps), QB19-14 (RBI Ombudsman scope), QB33-03 and QB33-15 (NPA norms and crop-season declaration), QB17-05 (PMEGP finance). The questions themselves say to confirm current terms.
8. Hindi or Punjabi correction: QB02-10 and QB33-05 only (written new in both). The rest of the Hindi and Punjabi is unreviewed by a native reader.

**To complete the job** please upload “My_Business_My_Future_Final_Edition(8).pdf”. I will then check all 566 against it page by page and report each finding in the categories above.

## 25. Changes in v2.7.6
New feature “Ask the Book” (offline search and read-aloud over the app's own questions, explanations, formulas, rules and guide). It reads the question bank but changes no question, answer, explanation or calculation; counts are unchanged (1,668; 566 imported with QB02-10 and QB33-05 corrected in v2.7.5). Answers it shows are exactly the stored texts, so they are only as verified as those texts (see sections 8, 9, 13 and 24).

## 26. Changes in v2.7.7
Ask the Book search made stricter after a learner’s report (“what is fixed expenses” returned an unrelated drawings answer). No question or answer text changed; the 1,668 questions are as in v2.7.6. The app has no written definition of “fixed expenses”, so it shows related fixed-cost items or “could not find”. See TEST_REPORT.md for tests run and limits.

## 27. Changes in v2.7.8
Ask the Book: definition questions no longer return worked-figure problems. No question or answer text changed; 1,668 questions as before.

## 28. Changes in v2.7.9
Ask the Book: yes/no questions excluded from definition answers; weak matches give “could not find”. No question or answer text changed; 1,668 questions as before.

## 29. Changes in v2.7.10
Ask the Book switched off. No question or answer text changed; 1,668 questions as before.
