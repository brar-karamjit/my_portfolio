# Portfolio Design System & Engineering Instructions (`my_portfolio`)

This repository is a zero-dependency static HTML, CSS, and vanilla JS portfolio (`https://karamjitbrar.com`) deployed directly from `src/` to GitHub Pages via `.github/workflows/deploy-portfolio.yml`.

Always follow these visual, art-direction, accessibility, and deployment rules when adding pages, sections, projects, or artwork.

---

## 1. Visual Theme: Illuminated Paper-Cut Shadowbox Theater

The site is styled like a **backlit multi-layer handmade cotton-paper shadowbox diorama at night** — tactile, atmospheric, dark, and museum-crafted. Avoid generic neon-AI dark-mode gradients, purple-indigo SaaS templates, or harsh bright white backgrounds.

### Color Palette & Semantic Tokens (`src/styles.css`)

| Role | Token | Hex / Value | Usage |
|---|---|---|---|
| Theater Wall | `--theater-wall` | `#0b111c` | Outer page backdrop, deepest shadows |
| Paper Layer 1 (Back) | `--paper-layer-1` | `#111b2b` | Recessed shadowbox panels, alternating bands |
| Paper Layer 2 (Mid) | `--paper-layer-2` | `#172539` | Primary cards, nav pills, highlight notes |
| Paper Layer 3 (Front) | `--paper-layer-3` | `#1e314b` | Secondary buttons, raised sticker tiles |
| Paper Layer 4 (Hover) | `--paper-layer-4` | `#263d5c` | Button hovers, medallion outer borders |
| Backlit Lantern Gold | `--lantern-gold` | `#f5cf86` | Primary CTAs (`#0e1624` text), eyebrows, active nav/filter, focus rings |
| Terracotta Paper | `--paper-coral` | `#e58468` | Accent borders, role tags, warm highlights |
| Misty Sage Paper | `--paper-sage` | `#93ceb0` | Operational status dot/pill, infrastructure accents |
| Moonlight Sky Paper | `--paper-sky` | `#99c4e8` | Kubernetes / cloud accents, K8 Lab pill |
| Cream Sticker Paper | `--paper-cream` | `#f4eee2` | Backing tiles for dark-ink tech SVG logos, cert badges, company logos |
| Primary Ink | `--ink-primary` | `#f3ede2` | Headings, primary copy (`13.25:1` on Layer 2) |
| Secondary Ink | `--ink-secondary` | `#d4dbe6` | Body paragraphs, descriptions (`11.08:1` on Layer 2) |
| Muted Ink | `--ink-muted` | `#b0bccd` | Subtitles, metadata (`8.03:1` on Layer 2) |

### Typography
- **Display / Headings:** `Fraunces` (serif, weights 600–800, tight display tracking `-0.025em` to `-0.03em`)
- **Body / UI:** `Plus Jakarta Sans` (weights 400–700)
- **Editorial Margin Captions:** `Caveat` (handwritten accent notes only — keep body text crisp)
- **Labels / Tags / Code:** `JetBrains Mono` (weights 500–600)

### Signature Structural & Tactile Craft
- **Layered paper depth:** Cards use a top highlight bevel (`inset 0 1px 0 rgba(255, 245, 224, 0.14)`), dimensional cutout shadows (`--shadow-cutout-md`), and a recessed paper sheet behind featured cards (`.papercut-card::before`).
- **Scalloped horizon dividers:** Transition between alternating dark bands (`--theater-wall` ↔ `--paper-layer-1`) using `.papercut-divider` curved paper-ridge SVGs rather than flat rules.
- **Paper-backed logos:** Always place colorful/dark-ink tech SVGs, certification badges, and company logos inside `--paper-cream` (`#f4eee2`) backing tiles/medallions so they stay crisp against dark cardstock.
- **Top-left brand:** Keep the navbar brand clean and theme-agnostic — blue Kubernetes helm mark (`src/favicon.svg`) + **Karamjit Brar** only (no theme subtitles).
- **No `opacity: 0` scroll hiding:** Never hide main sections at `opacity: 0` by default waiting on scroll observers; content must be immediately visible.

---

## 2. Artwork & Thumbnail Generation Guide

All hero dioramas, spot illustrations, and project thumbnails should share the exact same handmade art direction:

- **Medium:** Full-bleed edge-to-edge **5-layer backlit matte heavyweight cotton-paper shadowbox diorama (kirigami / cut-paper lightbox)** with realistic soft cast shadows between stacked paper layers.
- **Palette:** Midnight Prussian indigo sky (`#121E33`), layered dusty-slate & teal cardstock (`#1A2F4A`, `#253B57`), warm cream paper (`#DDD4C4`), warm golden-ivory backlighting (`#F5CF86`), accented selectively with misty sage (`#93CEB0`), moonlight sky (`#99C4E8`), and coral terracotta (`#E58468`).
- **Hard rules:** **Zero text, zero letters, zero neon cyber lasers, zero glossy 3D plastic.** Use landscape `16:9` aspect ratio (`object-fit: cover` in `16:10` card frames).
- **Existing artworks:**
  - `src/assets/hero-viaduct-express.svg` — Grand Kubernetes Viaduct & DevOps Express hero illustration (interactive pointer parallax stage)
  - `src/assets/sketch-connect.jpg` — Framed paper airplane & coral envelope shadowbox
  - `src/assets/Projects/k8s-platform.jpg` — Kubernetes GitOps Platform shadowbox
  - `src/assets/Projects/momo-diorama.jpg` — MomentInMotion shadowbox
  - `src/assets/Projects/orion.jpg` — Orion AI Ops Agent shadowbox (Orion constellation + owl + 3 hex nodes)
  - `src/assets/hobby-gaming.svg`, `src/assets/hobby-cooking.svg`, `src/assets/hobby-travel.svg` — Multi-layer backlit SVG paper-cut hobby shadowbox dioramas on `about.html`

---

## 3. Architecture, Accessibility & GitHub Pages Rules

- **Zero-dependency static site:** Keep `src/` pure HTML, CSS, and vanilla JS. Do not introduce React, npm build steps, or heavy frameworks.
- **Active pages:** `src/index.html`, `src/about.html`, `src/projects.html`, `src/404.html` (no Resume page).
- **WCAG 2.2 AA:**
  - Maintain `>= 4.5:1` contrast for all normal text and `>= 3:1` for UI controls.
  - Keep the skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `footer`), single `<h1>` per page, no skipped heading levels, `aria-pressed` on filter pills, `aria-expanded` on mobile menu, and `prefers-reduced-motion` support (disables parallax and CSS animations).
  - Never nest interactive elements (`<button>` inside `<a>`).
- **macOS → Linux (GitHub Pages) case sensitivity:** Always keep filenames and HTML references strictly lowercase (`src/assets/`, `src/app.js`, etc.) and verify new or renamed files against `git ls-files src/` so nothing 404s on case-sensitive Linux GitHub Pages.
- **Local preview:** `python3 -m http.server 8080 --directory src`
