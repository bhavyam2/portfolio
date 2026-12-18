# Bhavya Mehrotra

Personal portfolio with project write-ups, experience, a downloadable résumé, and a memory game. The site uses HTML, CSS, and JavaScript with locally hosted fonts.

## Preview and deploy

Open `dist/index.html` in a browser, or run `python3 -m http.server 8000 --directory dist` and visit http://localhost:8000.

Import this repository into Vercel using its default root directory. The included `vercel.json` serves `dist` directly. There are no build dependencies or environment variables.

## Edit content

- **Bio and experience** — edit `dist/index.html`.
- **Projects** — update `dist/content.js`. The first four projects appear on the homepage and the rest appear under More projects. Leave the repo field empty for unpublished code.
- **Photos** — add files to `dist/photos/` and add entries to the photos array in `dist/content.js`. Each entry needs a relative src and descriptive alt text. The gallery stays hidden when empty.
- **Résumé** — replace `dist/Bhavya-Mehrotra-Resume.pdf`.
- **Appearance** — edit `dist/styles.css`. Font licenses are in `dist/fonts/`.
- **Interactions** — edit `dist/main.js` for navigation, project dialogs, theme, and game behavior.

## Checks

Run `node --test` from the repository root using Node 20 or newer. These checks cover local assets, navigation anchors, project data, and deployment paths.
