# Olivier Leduc — Gestalt website showcase

A public, anonymized demonstration of an AI-assisted website redesign delivered by Ouma Leduc for a Gestalt therapy practice in Belle-Île-en-Mer.

[Live client website](https://olivierleduc-gestalt.fr/) · [Portfolio case study](https://ouma-portfolio.pages.dev/projects/olivier-gestalt/index.html)

## The project

The client needed a clearer, more accessible web presence, with a coherent visual identity, readable service pages and a straightforward appointment journey. The original Wix site was redesigned as a lightweight static site with editable JSON content.

**My contribution:** client needs analysis, UX and information architecture, art direction, AI-assisted implementation and iteration, responsive testing, domain and production deployment configuration, and technical SEO migration planning.

## Technical architecture

| Layer | Implementation |
| --- | --- |
| Frontend | Semantic HTML, responsive CSS, vanilla JavaScript |
| Static generation | Node.js, reusable templates, editable JSON content; no framework or runtime dependencies |
| Navigation | Responsive menu and submenus, keyboard dismissal, internal linking |
| Production delivery | GitHub private repository, Cloudflare Pages, custom domain |
| Production SEO | Page metadata, canonical URLs, sitemap, structured data and migration mapping |
| Production booking | External booking link; not included in the demo |

The showcase retains the original responsive stylesheet and navigation script, with a simplified static generator and fictional content. Production-only settings, images, legal pages, client details, live booking endpoints and migration files are excluded. The fictional demo is deliberately non-indexable and cannot collect data or book appointments.

## Run locally

Requires Node.js 18+ and, for the example local server, Python 3.

```bash
npm run build
npm test
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. Edit `content/pages.json`, then rebuild to update the seven demonstration pages. No dependency installation is required.

## Repository structure

```text
assets/            Responsive CSS and navigation JavaScript
content/pages.json Fictional content for the demo
build.mjs          Static page generator
tests/verify.mjs   Build-output and privacy checks
dist/              Generated HTML (not versioned)
```

## Scope and credits

Created by Ouma Leduc with AI assistance. This portfolio repository is separate from the private production source. It documents the approach rather than releasing the complete client site, assets or deployment configuration. Local build and automated link checks are included; the original production website is the live reference for the full design.
