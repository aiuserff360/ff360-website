# FutureFactor360 website

Static site. `site/` is the folder to deploy.

- Edit pages in `src/pages/` and shared pieces in `src/partials/`, then run `python3 build.py` to regenerate `site/`.
- Preview locally: `cd site && python3 -m http.server 8000`, then open http://localhost:8000.
- Form delivery and sign-in are configured in `site/assets/js/config.js`.
