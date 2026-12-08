# incandescent.church

The website of the Church of the Incandescent Filaments.

## Layout

- `Church of the Incandescent Filaments/` holds the source documents (the catechism, its companions, and `Style of the Faith.xlsx`). They are reference material only and are deliberately not published: they contain names, places, and other personal detail.
- `docs/` is the published site. Plain HTML, CSS, and JS with no build step.
  - `index.html`, `style.css`, `script.js`: the single page. Its text is a synthesis of the faith written for the site, free of the personal detail in the sources.
  - `style.css` opens with the self-hosted `@font-face` rules and the Style of the Faith design tokens (colors, fonts), copied from the `style-of-the-faith` skill's `tokens.css`. The layout below them only references the tokens.
  - `fonts/`: Latin-only variable `.woff2` files for EB Garamond and Libre Franklin (from [Fontsource](https://fontsource.org)), with their SIL OFL licenses.
  - `og.png`, `apple-touch-icon.png`, `favicon.ico`: link-preview image and icons, rendered from `images/` (see below). `favicon.svg` is the source cat.
  - `robots.txt`, `sitemap.xml`: for search engines.
  - `CNAME`: the custom domain for GitHub Pages.
- `images/` holds the HTML sources for the rendered images. Not published.

## Preview locally

```sh
python3 -m http.server -d docs 8000
```

If the palette changes, update the tokens in `docs/style.css` and the swatches in the "Style of the Faith" section of `docs/index.html`.

## Rebuild images

After changing the hero, the palette, or `favicon.svg`:

```sh
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$chrome" --headless=new --hide-scrollbars --virtual-time-budget=3000 --window-size=1200,630 --screenshot=docs/og.png "file://$PWD/images/og.html"
"$chrome" --headless=new --hide-scrollbars --virtual-time-budget=2000 --window-size=180,180 --screenshot=docs/apple-touch-icon.png "file://$PWD/images/apple-touch-icon.html"
magick -background none -density 300 docs/favicon.svg -define icon:auto-resize=48,32,16 docs/favicon.ico
```

`images/og.html` copies the bulb SVG from `docs/index.html`; update it there too if the bulb changes.

## Deployment

GitHub Pages, served from `docs/` on `main`. Free, with HTTPS, and every push to `main` publishes.

One-time setup:

```sh
gh repo create lordjabez/incandescent-church --public --source . --push
gh api -X POST repos/lordjabez/incandescent-church/pages -f 'source[branch]=main' -f 'source[path]=/docs'
```

Then in GoDaddy DNS for `incandescent.church`, remove the parked `A` records and add:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | lordjabez.github.io |

Once DNS resolves, tick "Enforce HTTPS" under the repo's Settings > Pages.
