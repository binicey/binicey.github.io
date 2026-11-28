# Personal homepage (Astro)

This directory contains the existing custom academic-portfolio-v2 homepage.
The original Jekyll source is retained in the repository for reference.

- Requires Node.js >= 22.12.0.
- Run `npm ci` and `npm run build` in this directory.
- Build output: `homepage/dist/` (not committed).
- `.github/workflows/deploy.yml` builds this source on pushes to `main` and publishes the output to the existing `gh-pages` branch.
- The existing Pages domain, `davidxie.site`, is preserved in CNAME, canonical URLs and sitemap configuration.

The homepage content, Logo and `SCROLL TO EXPLORE` label come from the existing v2 source.
