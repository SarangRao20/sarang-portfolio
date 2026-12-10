# Sarang Rao’s portfolio

A static portfolio with a three-dimensional hero, a scroll-controlled project reel, a résumé deck, and interactive engineering case studies.

## Run locally

```sh
npm run dev
```

Open `http://localhost:8793`. The dev server uses Python 3. The public portfolio pages need no dependency install or build step.

- `index.html` holds the homepage, experience, and project archive.
- `work/` holds the standalone project pages. `article.css` and `article.js` provide their shared layout and walkthroughs.
- `editorial.css`, `site.js`, and `hero-scene.mjs` provide the shared styling and motion. The browser loads local Motion 12.40.0 and a Three.js 0.177.0 bundle from `assets/vendor/`.
- `assets/resumes/` contains the four role-specific PDFs from the résumé master folder.
- `sarang-os.html?os=1` opens the original desktop. Its classic view and terminal still use `style.css`, `script.js`, and `os.js`.
- Older `case.html?p=…` and `/?os=1` links resolve to the new locations.

The walkthroughs use sample data and run in the browser.
