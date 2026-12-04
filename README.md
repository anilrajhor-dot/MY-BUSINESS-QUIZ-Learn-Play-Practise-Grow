# MY BUSINESS QUIZ – Learn • Play • Practise • Grow

Single-file app (`index.html`). Optional companions: `manifest.json`, `sw.js`, `icon.svg`, `icon-192.png`, `icon-512.png` (install + offline).

## Host on GitHub Pages
1. Create a repository (e.g. `my-business-quiz`) and upload all files in this folder to the repository root.
2. Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / root → Save.
3. Open `https://<your-username>.github.io/my-business-quiz/`. The core quiz also works if only `index.html` is uploaded.
4. After editing `index.html`, change the version in `sw.js` (`mybusinessquiz-v1.0.0`) so phones pick up the new copy.

## Add questions
Open `index.html`, find `PART 3 – QUESTION BANK`, copy any `B({ ... })` block and edit it. Field list is documented at the top of the script. Use `L('English','हिन्दी')` for text, `OL([4 options],[4 options])` for options, `a:` = index of correct option (A=0). Chapters: add a code to `SECTIONS` and use it as `part`, with `chNo` for the book chapter. Subjects with questions appear automatically; the 20 book categories are already in `SUBJECTS`.

## Add a language
Add it to `LANGS`, copy `UI.en` to `UI.<code>` and translate, then add the same key (e.g. `pa:`) in `SUBJECTS`, `SECTIONS`, `FORMULAS`, `RULES`, `BADGES`, `CHALLENGES` and in each question. Missing keys fall back to English.

## Limits
Voice answering needs Chrome/Edge-type browsers and usually internet. Text-to-speech needs a voice for the language on the device (Hindi voice may need installing). Progress is stored per browser/device.
