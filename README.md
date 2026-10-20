# NUS TRACE Lab website

**Multiscale Airflow, Exposure and Environmental Quality**

*Tracing air, heat and contaminants across scales.*

Static academic website for Jiayu Li's research group in the Department of the Built Environment, National University of Singapore. TRACE is the adopted lab identity as of 8 September 2026. Where a full expansion is required, use **Tropical Research on Airflow, Climate and Exposure**.

## Source and structure

The published site uses plain HTML, CSS and a small JavaScript file, with no dependencies or build step. The release in `docs/` is based on the selected `06-nus-simple` design.

```text
site/
├── docs/                    # GitHub Pages publishing folder
│   ├── index.html           # About, Research, People, Publications, Join us
│   ├── style.css
│   ├── main.js              # mobile navigation and footer year
│   ├── connected-scales.svg # conceptual hero illustration
│   ├── favicon.svg
│   ├── assets/              # portrait, logo, fonts and their licences
│   └── .nojekyll
├── index.html               # earlier homepage, outside the publishing folder
├── css/
└── js/
```

Keep the four research themes, the name, descriptor, tagline and contact details in sync. Local editorial sources are `../website_copy_draft.md` and `../lab_positioning.md`; the OASIS positioning file is a historical archive. Design candidates are maintained locally under `designs/` and are not part of this release.

## Preview locally

From this directory:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/docs/` in a browser. Stop the server when finished.

## Repository and publishing status

This folder is an existing Git repository. On 20 October 2026 the GitHub repository was renamed from `JiayuLIAQ/oasis-lab` to `JiayuLIAQ/trace-lab`. Its local `origin` now points to `https://github.com/JiayuLIAQ/trace-lab.git`; access to the remote `main` branch was verified.

GitHub Pages configuration for this release: **Deploy from a branch**, branch `main`, folder `/docs`, with no custom domain. The public URL is <https://jiayuliaq.github.io/trace-lab/>.

The 20 October 2026 release includes the selected design's shared assets and font licences, uses paths relative to `docs/`, and removes the design preview toolbar and `noindex,nofollow` metadata. Keep `.nojekyll` in the publishing folder.

For future updates, edit and preview `docs/`, then commit and push the relevant files to `main`. A push rebuilds the published site automatically. Changes to the local design candidates do not update `docs/` automatically.

## Content maintenance

- Add named team members, confirmed positions and collaborator profiles as information becomes available.
- Current recruitment copy welcomes enquiries and links to NUS CDE for application dates and requirements.
- Selected publications are attributed to Jiayu Li and include work before the lab was established at NUS.
- The portrait in `docs/assets/jiayu-li.jpg` comes from the supplied DBE profile materials; contact details use that profile's source and the current CV.
- The SVG favicon follows the header's blue-and-orange TRACE mark: three frames, an airflow path and three tracer particles. Its URL includes a version parameter to refresh browser icon caches after a change.
- The header pairs the complete NUS logo on the left with the integrated TRACE SVG lockup on the right. The TRACE lockup extends the existing favicon vector with outlined Manrope ExtraBold lettering; the font's OFL licence remains in `docs/assets/fonts/`.
- The NUS SVG was copied unchanged from the user-supplied [DISH Lab reference asset](https://decision-analytics.org/assets/nus-logo.svg) on 20 October 2026. Its crest and university namestyle remain together with their original colours and proportions; see the [NUS logo guidelines](https://nus.edu.sg/identity/guidelines/logo-guideline).
- The hero affiliation includes NUS Department of the Built Environment, with responsive typography. Stylesheet and script URLs include a release version to avoid stale cached header styles and navigation behaviour.
- No social-preview image is present. Title and description metadata are aligned with TRACE.
- Keep proposal details, internal editorial notes and historical naming comparisons out of the public HTML.
