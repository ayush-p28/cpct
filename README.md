# CPCT quiz and mock test

## Run and deploy
- Local: `python3 -m http.server`, then open http://localhost:8000 (opening index.html directly will not work).
- GitHub Pages: push this folder's contents to a repository, then Settings → Pages → Deploy from a branch → main, /(root).

## Add questions
Append objects to the `questions` array of the matching file in `data/` (shape: `data/template.json`).
- `id`: unique within the file. `sub`: a subcategory id from `data/categories.json`.
- `answer`: 0–3 (A–D). `source`: Previous Year, Practice or Predicted. `difficulty`: Easy, Medium or Hard.
- Question and all four options are required in both languages; invalid or duplicate entries are skipped.

Final paper: `data/final-expected-jan-2027.json` (first 197 valid entries are used).
Exam duration and marking: `exam` in `data/categories.json`.
Run `node tests/test.mjs` after editing.
