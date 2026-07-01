# OASIS Lab — website

Static website for the **OASIS Lab** (Occupant-centric Air quality and Sustainable Indoor Systems), Department of the Built Environment, National University of Singapore.

> *Creating oases of health and comfort in tropical cities.*

## What this is

A zero-dependency static site — plain HTML, CSS, and a little JavaScript. No build step, no framework. Edit the files and the site updates. This makes it trivial to host on **GitHub Pages**.

```
site/
├── index.html        # all page content (single page, anchor navigation)
├── css/style.css     # styling (the "oasis" green + sand theme)
├── js/main.js        # mobile menu + footer year
└── .nojekyll         # tells GitHub Pages to serve files as-is
```

## Editing content

All text lives in `index.html`, organized into clearly commented sections:
`HERO`, `ABOUT`, `RESEARCH`, `TEAM`, `PUBLICATIONS`, `JOIN US`, `CONTACT`.

Search the file for `TODO` to find the placeholders that still need real content:

- **PI headshot** — replace the `JL` placeholder block with `<img src="img/jiayu-li.jpg" ...>` (create an `img/` folder).
- **Team members** — a commented `<div class="member">` template is in the TEAM section.
- **Publications** — a commented `<article class="pub">` template is in the PUBLICATIONS section.
- **Contact** — room number / building address and an optional map embed or lab photo.
- **Favicon / social preview image** — `og:image` and favicon are placeholders in `<head>`.
- **Social links** — LinkedIn / ORCID can be added next to Email + Google Scholar in the TEAM section.

## Preview locally

Any static file server works. For example:

```bash
cd site
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

You have two common options. **Project site** is the simplest.

### Option A — project site (`username.github.io/oasis-lab`)

1. Create a new GitHub repo, e.g. `oasis-lab`.
2. Put the contents of this `site/` folder at the **repo root** (so `index.html` is at the top level).
3. Push to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial OASIS Lab site"
   git branch -M main
   git remote add origin https://github.com/<username>/oasis-lab.git
   git push -u origin main
   ```
4. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, choose `main` / `/ (root)`, save.
5. The site goes live at `https://<username>.github.io/oasis-lab/` within a minute or two.

### Option B — user/organization site (`username.github.io`)

Same as above, but name the repo exactly `<username>.github.io` and the site serves at `https://<username>.github.io/`.

> **Note:** the `.nojekyll` file is included so GitHub Pages serves the `css/` and `js/` folders without running Jekyll. Keep it.

## Custom domain (optional, later)

To use a domain like `oasislab.sg`, add a `CNAME` file containing the domain at the repo root and configure DNS with your registrar. Configure this under **Settings → Pages → Custom domain**.

---

*Content draft and lab positioning live in the parent folder (`../website_copy_draft.md`, `../lab_positioning.md`).*
