# Devansh Durgapal — Resume Site

A single-page React resume built with Vite. Content lives in `src/App.jsx`; all styling is in `src/App.css`.

## Run it locally

You'll need [Node.js](https://nodejs.org) (18+) installed.

```bash
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`).

## Put it online (free options)

**Vercel** (easiest)
1. Push this folder to a GitHub repo.
2. Go to vercel.com → "Add New Project" → import the repo.
3. Framework preset: Vite. Click Deploy. Done — you get a live URL.

**Netlify**
1. Run `npm run build` locally — this creates a `dist/` folder.
2. Go to netlify.com → drag and drop the `dist/` folder onto the dashboard.

**GitHub Pages**
1. `npm install --save-dev gh-pages`
2. Add to `package.json`: `"homepage": "https://<you>.github.io/<repo>"` and a script `"deploy": "gh-pages -d dist"`.
3. `npm run build && npm run deploy`

## Editing content

Everything you'd want to change — name, contact info, projects, skills, education, achievements — is in plain arrays near the top of `src/App.jsx` (`METRICS`, `PROJECTS`, `SKILLS`, `EDUCATION`, `ACHIEVEMENTS`). Edit those and the page updates automatically.

One thing to fix: your LinkedIn URL wasn't in the source resume, so it currently shows as plain text instead of a link — add the real URL in the `hero__contact` list in `App.jsx` once you have it.
