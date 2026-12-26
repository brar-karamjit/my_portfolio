# Karamjit Brar — Portfolio

[![Deploy Portfolio](https://github.com/brar-karamjit/my_portfolio/actions/workflows/deploy-portfolio.yml/badge.svg)](https://github.com/brar-karamjit/my_portfolio/actions/workflows/deploy-portfolio.yml)

Zero-dependency static HTML, CSS, and vanilla JS portfolio (`https://karamjitbrar.com`) featuring backlit paper-cut diorama artwork, subtle parallax depth, and a `Hold X` Matrix X-Ray easter egg.

## Structure

```text
src/
├── index.html          # Home — Hero, Featured Projects, Technical Toolkit, Certifications, Connect
├── about.html          # About — Bio, Graduation Photo, Hobbies, Experience Timeline
├── projects.html       # Projects — Filterable project archive
├── 404.html            # Custom 404 page (also redirects legacy /project -> /projects.html)
├── styles.css          # Paper-cut shadowbox design system and responsive layout
├── app.js              # Navbar drawer, typewriter, project filters, diorama parallax, Hold-X Matrix mode
├── favicon.svg         # Minimal K monogram favicon
├── CNAME               # Custom domain (karamjitbrar.com)
└── assets/             # Diorama artwork, photos, project previews, tech icons
```

## Local Preview

Open `src/index.html` directly in your browser, or run a local static server:

```bash
python3 -m http.server 8080 --directory src
# Open http://localhost:8080
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy-portfolio.yml`, which publishes `src/` directly to GitHub Pages with no build step required.
