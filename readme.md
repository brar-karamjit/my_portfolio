# Karamjit Brar — Portfolio

[![Deploy Portfolio](https://github.com/brar-karamjit/my_portfolio/actions/workflows/deploy-portfolio.yml/badge.svg)](https://github.com/brar-karamjit/my_portfolio/actions/workflows/deploy-portfolio.yml)

Zero-dependency static HTML, CSS, and vanilla JS portfolio styled as an **Engineer's Field Sketchbook** (`https://karamjitbrar.com`), featuring custom hand-drawn crayon illustrations, animated SVG doodles, and a `Hold X` Matrix X-Ray easter egg.

## Structure

```text
src/
├── index.html          # Home — Hero, Featured Projects, Technical Toolkit, Certifications, Connect
├── about.html          # About — Bio, Graduation Polaroid, Animated Hobbies, Experience Timeline
├── projects.html       # Projects — Filterable project archive
├── resume.html         # Resume — Experience snapshot, Highlights, embedded PDF viewer
├── 404.html            # Custom 404 page (also redirects legacy /project -> /projects.html)
├── styles.css          # Sketchbook design system, pastel tokens, pure CSS SVG animations
├── app.js              # Navbar drawer, typewriter, project filters, scroll reveal, Hold-X Matrix mode
├── favicon.svg         # Hand-drawn monogram favicon
├── CNAME               # Custom domain (karamjitbrar.com)
└── assets/             # Illustrations, photos, résumé PDF, project previews, tech icons
```

## Local Preview

Open `src/index.html` directly in your browser, or run a local static server:

```bash
python3 -m http.server 8080 --directory src
# Open http://localhost:8080
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy-portfolio.yml`, which publishes `src/` directly to GitHub Pages with no build step required.
