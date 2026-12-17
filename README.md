# Vu Duy Khanh — Portfolio

Personal portfolio built with **React** (Vite) and **Tailwind CSS v4 (CLI)**.

The **Projects** section shows my GitHub repositories ([@KhanhVu156](https://github.com/KhanhVu156)):
hand-written descriptions live in `src/data/projects.js`, and at runtime the site calls the GitHub API
to refresh stars / last-updated dates and to add any new public repo automatically.

## Features
- Dark / light mode (saved in `localStorage`)
- Project filter (Embedded · IoT · Web · Algorithms) and detail modal
- Links to source code and live demos
- Scroll animations (AOS)
- Contact form via Formspree

## Getting started

```bash
pnpm install
pnpm dev        # Tailwind CLI --watch + Vite dev server
pnpm build      # Tailwind CLI --minify, then vite build -> dist/
pnpm preview
```

Tailwind is compiled by the standalone CLI (`@tailwindcss/cli`):
`src/styles/input.css` → `src/styles/output.css` (generated, git-ignored).

## Project structure

```
src/
  components/   Header, Hero, About, Projects, ProjectModal, Contact, Footer
  data/         profile.js, projects.js, useGithubRepos.js
  styles/       input.css (Tailwind source)
public/         avatar.jpg
```

## Deploy

### Render (static site)
`render.yaml` is a Render Blueprint: Render dashboard → **New → Blueprint** → pick this repo → **Apply**.
Manual setup works too: **New → Static Site**, build command
`npx -y pnpm@10.12.1 install --frozen-lockfile && npx -y pnpm@10.12.1 run build`, publish directory `dist`.

### GitHub Pages
Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `dist/` to GitHub Pages
(Settings → Pages → Source: **GitHub Actions**).
