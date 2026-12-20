# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Matheus Alves' portfolio and blog: static pages in vanilla HTML, JS and SCSS. All visible text is in Brazilian Portuguese. There is no `package.json`, build pipeline, linter or test suite. The site is served at https://matheus-alves.netlify.app/.

## Commands

```sh
python -m http.server 8000                                                    # preview
npx --yes sass --no-source-map assets/scss/styles.scss assets/css/styles.css  # rebuild CSS
```

## Styles

Pages load the compiled `assets/css/styles.css`, which is committed. Edit the SCSS partials and rebuild; do not hand-edit the CSS. `assets/scss/styles.css` and its `.map` are stale leftovers that no page loads.

Light colors are in `assets/scss/config/_variables.scss`, dark overrides in `assets/scss/theme/_theme.scss` (`:root.dark-theme`).

## Content

- `index.html`, `artigos/index.html` and each article are standalone files. Header, footer, `<head>` meta tags and the inline theme script are duplicated in all of them, so a change to any of these has to be repeated in every file.
- `assets/js/data.js` holds `projects` (client work), `skills` and `articles`, and renders them into the elements with those ids, when present. The GitHub repository cards and the open source highlight are written directly in `index.html`.
- A new article is `artigos/<slug>.html` (copy an existing one) plus an entry in `articles`. The `#articles` element's `data-base` sets the link prefix.
- Article claims come from the linked repository or issue. Check the source before writing or changing one.
- `assets/js/main.js` only handles the theme toggle, persisted in `localStorage` as `selected-theme`; without a stored value the OS preference applies.
