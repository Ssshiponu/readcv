# Mohin Uddin Shipon — Read.cv-Inspired Portfolio + Sveltia CMS

A minimal, Read.cv-inspired personal CV & portfolio built with [Astro](https://astro.build/) and [Sveltia CMS](https://sveltiacms.app/), configured for **self-hosted Dokploy** (`https://mohin.tech`) as well as static Netlify hosting.

## Features

- **Minimal Read.cv layout**: Single-column (`600px`), two-column tabular timeline rows, monochrome light & dark themes following your system preference with an optional manual toggle, clickable project preview lightbox, and print-ready CV styles.
- **Git-backed CMS (`/admin/`)**: Powered by Sveltia CMS (no database needed). Edits commit directly to `src/data/*.json` and upload media to `public/uploads/`.
- **Production Docker + Nginx container**: Multi-stage `Dockerfile` + `nginx.conf` tuned for Dokploy/Traefik with `/health` check, compression, security headers, and smart cache headers.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` for the portfolio and `http://localhost:4321/admin/` for the CMS.

### Editing Content Locally

In `/admin/`, click **Work with Local Repository** (supported in Chromium-based browsers via the File System Access API) and select this project folder. Changes save straight to `src/data/*.json` with live reload.

## Deploying to Self-Hosted Dokploy (`mohin.tech`)

1. **Push your changes to GitHub**:
   Ensure the updated files (`Dockerfile`, `nginx.conf`, `.dockerignore`, `astro.config.mjs`, `public/admin/config.yml`, `public/robots.txt`) are committed and pushed to `Ssshiponu/readcv` (`main` branch).
2. **DNS**:
   Point an `A` record for `mohin.tech` (and optionally `www.mohin.tech`) to your Dokploy server's public IPv4 address.
3. **Create Application in Dokploy**:
   - **Source**: GitHub → `Ssshiponu/readcv`, branch `main`.
   - **Build Type**: **Dockerfile** (`Dockerfile` at repo root).
   - **Auto Deploy**: Enable **Auto Deploy** (so every CMS commit on GitHub automatically triggers a rebuild in Dokploy).
4. **Domain & HTTPS in Dokploy**:
   - Under **Domains**, add host `mohin.tech`, container port **`80`**, enable **HTTPS**, and select **Let's Encrypt** (`letsencrypt`).
   - Optionally add a redirect rule or second domain for `www.mohin.tech` → `mohin.tech`.
5. **Deploy**:
   Click **Deploy**. Once live, verify `https://mohin.tech/`, `https://mohin.tech/health`, and `https://mohin.tech/admin/`.

## Authenticating `/admin/` on `mohin.tech`

Because `mohin.tech` is self-hosted (outside Netlify's OAuth proxy), sign into `https://mohin.tech/admin/` using a GitHub **Personal Access Token (PAT)**:

1. On GitHub, go to **Settings → Developer settings → Personal access tokens → Fine-grained tokens**.
2. Create a token scoped only to `Ssshiponu/readcv` with **Repository permissions → Contents: Read and write**.
3. Open `https://mohin.tech/admin/`, click **Sign in with GitHub → Sign in with Token**, and paste your token.
4. Any edits you publish commit directly to `main` on GitHub and trigger an automatic Dokploy rebuild.
