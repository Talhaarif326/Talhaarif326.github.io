# Talha Arif — Portfolio

The source for [talhaarif326.github.io](https://talhaarif326.github.io), a static portfolio built with HTML, CSS, and native JavaScript modules in `site/`.

## Structure

- `site/index.html` contains the page content and semantic structure.
- `site/styles.css` loads base, layout, component, responsive, and motion styles from `site/styles/`.
- `site/scripts/main.js` initializes focused modules for contact actions, scroll reveals, motion controls, and section-aware navigation.
- `site/assets/Talha-Arif-CV.pdf` is the downloadable résumé.

Animations respect the system reduced-motion preference and can be paused with the footer control.

## Local preview

Run a local static server from the repository root:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/site/`.

## Deployment

GitHub Actions publishes the repository root to GitHub Pages when changes are pushed to `main`. The workflow can also be started manually from the Actions tab.
