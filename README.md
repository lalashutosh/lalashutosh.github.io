# lalashutosh.github.io

Personal site built with [Astro](https://astro.build). Pushing to `main` publishes it through GitHub Actions
(repository Settings → Pages → Source must be **GitHub Actions**).

```bash
npm install
npm run dev
```

| To change | Edit |
|---|---|
| Blog posts | add a Markdown file in `src/content/writing/` |
| Projects and research | `src/content/projects/` |
| Home page | `src/pages/index.astro` |
| CV | `src/pages/cv.astro` and `public/Ashutosh_Lal_CV.pdf` |
| Colours and type | `src/styles/global.css` |

Footnotes (`[^1]`) in Markdown appear as notes in the margin. Posts with `draft: true` show only in `npm run dev`.
