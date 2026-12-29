This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# studyfree

Use the top-left appearance control to select a theme or a local background. Backgrounds are resized and saved only in browser storage. The days link opens the countdown. Starting a study session replaces that link with the focus timer, and breaks stay visible even when focus time is hidden.

## Study by question

The home screen links to topic practice and the [past paper finder](http://localhost:3000/papers). The finder filters the Leaving Cert archive by subject, year, level and language, showing exam papers beside marking schemes. The copy icon writes the selected paper or marking-scheme page to the clipboard as PNG. Clipboard access requires HTTPS or localhost and a browser that permits image writes.

Open the **questions** tab or link directly to `/questions/mathematics/algebra`.
The timer stays mounted while you practise. Selecting an exam section loads just that subject’s questions and page references. Search also matches the original, more detailed topic tags.

The dev and build scripts run `node scripts/build-subjects.mjs` to generate the section index and per-subject JSON. Rerun it after editing data or section rules during development. Section names follow the [Studyclix Leaving Cert index](https://www.studyclix.ie/sitemap.xml) where available, with related choices grouped under their exam section. For subjects without a matching index, follow the structure of the paper.

- `python3 scripts/refresh_archive.py` refreshes the public [Exam Finder](https://examfinder.ie/) Leaving Cert PDF index. It does not rehost SEC files or create new worked questions.
- `app/questions/questions.json` contains selected, adapted practice questions, not an exhaustive transcription. Before adding an entry, check the subject, level, year, paper variant, question part and answer against the paper and marking scheme. Use one-based PDF pages (including covers), not printed page numbers. Use original explanations and identify sample responses for open-ended questions.
- `node --test scripts/questions.test.mjs` checks catalogue integrity, source references and required fields. It does not verify the content of external PDFs or the accuracy of solutions.

Source documents: State Examinations Commission, including copies in the [Irish State Exam Papers dataset](https://huggingface.co/datasets/ash12321/exam-papers) and the [2008 Technical Drawing paper](https://exam-papers.stikleaf.com/exampapers/2008/lc/28/LC028ALP100EV.pdf) and [marking scheme](https://exam-papers.stikleaf.com/markingschemes/2008/lc/28/LC028ALP000EV.pdf). The archive links to the SEC originals.

### Source screenshots

The browser uses static WebP images generated from the original exam and marking-scheme PDFs, not screenshots of the adapted text. Each cited page is stored once. Practice groups related parts and shows full pages so that tables and diagrams stay visible. `scripts/accounting-pages.json` lists complete question and scheme spans, including the independent Q1 options from 2021. Other papers use their cited pages, additional setup pages in `scripts/context-pages.json` and separate Spanish reading inserts in `scripts/spanish-inserts.json`. Some supplementary documents, listening recordings and excluded material are not available inline. Select the image to see the full-resolution source. Marking schemes may provide a rubric rather than a model answer.

To add questions, keep the source PDFs outside Git under `<archive>/{exampapers,markingschemes}/<year>/<filename>`. Run the following from the repository root with Python 3.12, PyMuPDF 2.3 and Pillow 13.0.0 in a virtual environment:

```sh
python scripts/render_pages.py <archive>
python scripts/page_regions.py <archive>
node --test scripts/questions.test.mjs
```

The renderer skips existing images. Remove an affected WebP before rebuilding if a source changes. Check the question and scheme pages visually, especially scans, tables and multi-page tasks. Commit the generated images and region index alongside the entries. No Python runtime or source PDFs are needed for deployment.

### Studyclix solutions

Expanded answers link directly to public [Studyclix Ireland](https://www.youtube.com/@studyclixireland) uploads when the title or official solution playlist identifies the Leaving Cert level, year, paper and question. `scripts/studyclix.json` maps main-sitting year, SEC filename and whole question number to YouTube video ID. Check the topic against the paper before adding a match; exclude mocks, ambiguous titles and general revision videos. Related parts share the numbered solution. Deferred papers never inherit main-sitting matches. Other answers offer a question-specific search across all of YouTube, not a promise that a video exists. Videos aren't embedded or downloaded.

### Revision notes

Open `/notes` to browse the indexed subjects or use **topic notes** in a practice topic. The short, unofficial revision points in `scripts/notes/` use the exact subject and section names from the practice catalogue. Each section has three points. The build writes one small notes file per subject, separate from the worked answers. Fuller headed notes in `notes/<subject>.json` (key terms in `**bold**`) replace the three points for any section they cover. When adding or renaming a section, update the corresponding notes and run `node --test scripts/*.test.mjs`.
