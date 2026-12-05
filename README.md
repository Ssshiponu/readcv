# Mohin Uddin Shipon — Read.cv-Inspired Portfolio + Sveltia CMS

A minimal, Read.cv-inspired personal CV & portfolio built with [Astro](https://astro.build/) and [Sveltia CMS](https://sveltiacms.app/), ready for free static hosting on Netlify.

## Features

- **Minimal Read.cv layout**: Single-column (`600px`), two-column tabular timeline rows, monochrome light & dark themes following your system preference with an optional manual toggle, clickable project preview lightbox, and print-ready CV styles.
- **Git-backed CMS (`/admin/`)**: Powered by Sveltia CMS (no database, no deprecated Netlify Git Gateway required). Edits commit directly to `src/data/*.json` and upload media to `public/uploads/`.
- **Free Netlify hosting**: Static HTML/CSS output in `dist/` with automatic builds via `netlify.toml`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` for the portfolio and `http://localhost:4321/admin/` for the CMS.

### Editing Content Locally

In `/admin/`, click **Work with Local Repository** (supported in Chromium-based browsers via the File System Access API) and select this project folder. Changes save straight to `src/data/*.json` with live reload.

## Deploying to Netlify (Free)

1. Push this repository to GitHub (e.g., `ssshiponu/readcv`).
   - If you use a different GitHub repo name or branch, update `backend.repo` and `backend.branch` in `public/admin/config.yml`.
2. In Netlify, choose **Add new site → Import an existing project** and select your GitHub repository.
3. Netlify reads `netlify.toml` automatically (`npm run build`, publish directory `dist`) and deploys your site.

## Authenticating `/admin/` on Netlify

Sveltia CMS works with GitHub out of the box using either method below (both are free):

### Option A: GitHub Personal Access Token (Fastest, zero OAuth setup)

1. Visit `https://your-site.netlify.app/admin/`.
2. Click **Sign in with GitHub** → choose **Sign in with Token**.
3. Create a GitHub Fine-Grained Personal Access Token scoped to this repository with **Contents: Read and write** permission and paste it in.

### Option B: Netlify GitHub OAuth (One-click GitHub login)

1. In GitHub **Settings → Developer settings → OAuth Apps**, create a new OAuth App with Authorization callback URL:
   `https://api.netlify.com/auth/done`
2. In your Netlify dashboard under **Site configuration → Access & security → OAuth**, add the GitHub Client ID and Client Secret.
3. Visit `https://your-site.netlify.app/admin/` and sign in with GitHub directly.
