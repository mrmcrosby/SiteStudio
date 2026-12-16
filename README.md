<p align="center">
  <img src="docs/site-studio-preview.png" alt="Site Studio Web editing a dark agency landing page" width="1200">
</p>

<h1 align="center">Site Studio Web</h1>

<p align="center">
  A visual website builder that runs entirely in your browser. Design a page, preview it, and export a static site you can host anywhere.
</p>

<p align="center">
  <img alt="Version 1.5.3" src="https://img.shields.io/badge/version-1.5.3-6366f1">
  <img alt="Runs in the browser" src="https://img.shields.io/badge/runs-in%20the%20browser-0ea5e9">
  <img alt="Static hosting" src="https://img.shields.io/badge/hosting-static-10b981">
</p>

---

## What is this?

This repository is the **web edition** of Site Studio: a complete static site with no server, database or install step. The same editor is also available as a portable Windows app.

- Pick a template or start blank.
- Drag in blocks for heroes, features, pricing, galleries, teams, FAQs, forms, ecommerce layouts and more.
- Edit text, colours, spacing, backgrounds, images and navigation visually.
- Upload images and fonts.
- Build multiple linked pages.
- Import a website folder or HTML file with its stylesheets, images and local JavaScript. Imported scripts are kept out of the editing canvas, run in an isolated Preview, and are included in exports.
- Preview at desktop, tablet and phone widths.
- Export a ready-to-host website as a ZIP, or a single HTML file.

The editor is built on [GrapesJS](https://grapesjs.com).

## Try it

If GitHub Pages is enabled for this repository, open the address shown under **Settings -> Pages**. The app uses relative paths, so it works at both `https://user.github.io/` and `https://user.github.io/repository/`.

To run it locally, serve this folder with any static server. For example:

```powershell
npx serve .
```

Then open the local address it prints. There is no build step for this repository.

## Quick start

1. Choose **Templates** or **New**.
2. Drag a block from the left panel onto the page.
3. Click any element to style it in the **Style** and **Settings** panels.
4. Use **Preview** to check desktop, tablet and phone layouts.
5. Use **Export -> Website ZIP** when you are ready to publish.

A few useful spots:

| Task | Where |
| --- | --- |
| Change the page size | The **Fill canvas** menu in the top bar |
| Edit nav links, colours or the logo | Select the nav, then **Settings -> Navigation** |
| Crop a wide banner image | Select the image, then **Settings -> Image crop** |
| Add a hover or click animation | Select an element, then **Settings -> Animations** |
| Place an element freely | Select it, click **Free position**, drag it or its blue handle |
| Edit the raw HTML/CSS | **Code** |
| Save a project file | **Save** (or `Ctrl+S`) |
| Import a saved project | **Open** (or `Ctrl+O`) |

Double-click text on the canvas to edit it in place. `Ctrl+Z` and `Ctrl+Shift+Z` undo and redo.

## AI editing

The web edition runs in a browser, so it cannot start the desktop app's bundled OpenCode helper. The **AI** panel connects to any OpenAI-compatible chat-completions service instead.

Enter:

- the endpoint, such as `https://api.openai.com/v1/chat/completions` or a same-site path like `/api/ai`
- the model ID
- an API key if the service needs one

The connection is stored only in that browser. The selected HTML and page CSS are sent straight from the browser to that service. Review AI output before keeping it.

For a shared connection without exposing a key, host a small serverless proxy and set it in `config.js`:

```js
window.SITE_STUDIO_WEB_CONFIG = {
  ai: { endpoint: "/api/ai", model: "your-model-id" }
};
```

Do not put an API key in `config.js`. It is public.

## Saving your work

- The current session autosaves in your browser using IndexedDB.
- Autosave is per browser and per device.
- Imports are snapshots, not live links to a folder. After changing files outside Site Studio, choose **Import -> Website folder** again. The new import replaces the old pages and image library and is saved straight away.
- Use **Save** to download a `.gjs` project, and **Open** to move it to another device.
- Images and uploaded fonts are stored inside the project file.
- Browser storage is larger than local storage but still finite. If it fills up, save a project file before closing the tab.

Imported desktop projects usually open fine. A project whose pages were imported from a local folder may still point at local image paths; re-import that folder or add those images again.

## Hosting on GitHub Pages

This repository is already the built app.

1. Push these files to the repository root.
2. Open **Settings -> Pages**.
3. Choose **Deploy from a branch**.
4. Select your main branch and the `/ (root)` folder.
5. Save and wait for GitHub to publish.

The `.nojekyll` file tells GitHub Pages to serve the files unchanged.

You can also upload the exported **Website ZIP** from the editor to any static host, including Netlify Drop, Cloudflare Pages, Firebase Hosting or ordinary web hosting.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App entry |
| `app.js` | Editor UI |
| `app.css` | Editor styles |
| `bridge.js` | Browser files, storage and AI |
| `config.js` | Optional site-wide AI endpoint and model |
| `icon.png` | Favicon and app icon |
| `HOSTING.txt` | Plain-text hosting instructions |
| `.nojekyll` | GitHub Pages configuration |
| `docs/site-studio-preview.png` | The preview image at the top of this README |

No user projects, images or fonts are uploaded to this repository. They stay in the visitor's browser unless the visitor exports or saves them.

## Troubleshooting

**The AI says it cannot reach the service.** Check the endpoint and key. The service must allow browser requests (CORS). A same-site `/api/ai` proxy avoids most CORS problems.

**Autosave says storage is full.** Download the project with **Save**, then remove large unused images before continuing.

**The page looks different after export.** Export the complete **Website ZIP** rather than the single HTML file if the site has several pages or local assets.

**You still see an older version after updating GitHub Pages.** GitHub Pages and browsers cache files for a few minutes. Hard-refresh once with `Ctrl+F5`; later updates use versioned file links so they load fresh after the page refreshes.

**Something breaks.** Click **Report a problem** in the bottom-right corner. It downloads a plain-text report with the version, browser, recent actions and errors. Page text, project files, images and AI keys are not included.

## Browser support

Use a current desktop browser in a window at least about 1024 pixels wide. The editor is not designed for phone screens. Chrome was used for the automated browser test suite; other modern browsers are expected to work but were not part of that run.

## Desktop edition

The Windows edition uses the same editor and adds:

- a portable single `.exe`, with no installation
- a native folder picker for importing whole sites
- a bundled OpenCode AI helper with free models
- local crash reports

Both editions share the same version and feature updates. The desktop build is distributed separately from this repository.

## Credits

- [GrapesJS](https://grapesjs.com) and its blocks, forms, flexbox, navbar, gradient and filter plugins.
- [fflate](https://github.com/101arrowz/fflate) for building website ZIP files in the browser.
- Google Fonts for the optional web font list.

Site Studio Web is version **1.5.3**.
