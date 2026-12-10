# Sarang Rao’s portfolio

A static portfolio with a Three.js student workbench, four project previews, a résumé deck, and engineering case studies.

## Run locally

```sh
npm run dev
```

Open `http://localhost:8793`. The dev server uses Python 3. The public portfolio pages need no dependency install or build step.

- `index.html` holds the homepage, experience, and project archive.
- `work/` holds the standalone project pages. `article.css` and `article.mjs` handle article presentation, and `labs.mjs` mounts the same walkthroughs on the articles and workbench.
- `workbench.mjs` loads the previews and the room. `room-model.mjs` builds the geometry and live screens, and `room-scene.mjs` handles rendering and camera moves. The room uses Motion 12.40.0 and Three.js 0.177.0 from `assets/vendor/`.
- `assets/room/after-hours.webp` is the generated room plate based on the prototype’s camera view. It is both the static fallback and the texture projected onto the room geometry.
- `assets/resumes/` contains the four role-specific PDFs from the résumé master folder.
- `sarang-os.html?os=1` opens the original desktop. Its classic view and terminal still use `style.css`, `script.js`, and `os.js`.
- Older `case.html?p=…` and `/?os=1` links resolve to the new locations.

The walkthroughs use sample data and run in the browser.
