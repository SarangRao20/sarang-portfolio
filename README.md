# Sarang Rao’s portfolio

A static portfolio with a project archive, an experience timeline, and interactive engineering case studies.

## Run locally

```sh
npm run dev
```

Open `http://localhost:8793`. The dev server uses Python 3. The public portfolio pages need no dependency install or build step.

- `index.html` holds the homepage, experience, and project archive.
- `work/` holds the standalone project pages. `article.css` and `article.js` provide their shared layout and walkthroughs.
- `editorial.css` and `site.js` provide the shared typography, layout, and homepage interactions.
- `sarang-os.html?os=1` opens the original desktop. Its classic view and terminal still use `style.css`, `script.js`, and `os.js`.
- Older `case.html?p=…` and `/?os=1` links resolve to the new locations.

The walkthroughs use sample data and run in the browser.
