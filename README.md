# ENG 2003 Communication Portfolio

A responsive, black-and-white engineering communication portfolio for Noki Abdul Muiz Chowdhury. The site includes three ENG 2003 showcases, a flapping-airfoil CFD passion project with images and animations, and a two-part course reflection.

## Before publishing

Replace both `https://www.linkedin.com/` links in `app/page.tsx` with the exact public LinkedIn profile URL.

## Preview locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Publish with GitHub Pages

1. Create a new public GitHub repository, for example `eng2003-portfolio`.
2. Upload this project to the repository's `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Open the **Actions** tab and wait for `Deploy portfolio to GitHub Pages` to finish.

The address will follow this pattern:

```text
https://YOUR-USERNAME.github.io/eng2003-portfolio/
```

Keep the repository public and Pages enabled through September 30, 2026.

## Commands

- `npm run dev` — start the local preview
- `npm run build` — create the GitHub Pages-ready static site in `out/`
- `npm run build:local` — create a root-path static build for local inspection
