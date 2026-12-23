# TagNote Website

Public marketing website for TagNote — a QR contact tag for Sri Lanka, starting with cars.

Plain HTML, CSS, and vanilla JavaScript. No framework, no build step, no external fonts or scripts, and no backend.

## Files

- `index.html` — Main landing page, scroll story, live card designer, car windscreen preview, and FAQ.
- `privacy.html` — Draft privacy notice.
- `404.html` — Not-found page.
- `favicon.svg` — Site icon.
- `css/site.css` — All styles, including responsive layout and `prefers-reduced-motion` support.
- `js/config.js` — Single place holding `window.TAGNOTE.APP_URL`.
- `js/card.js` — Card palette, layout definitions, phone-number check, and SVG card renderer.
- `js/designer.js` — App link wiring, live card designer controls, `localStorage` persistence, and order message.
- `js/sides.js` — "What they see / What you see" switch.
- `js/scroll.js` — Scroll-driven movement, sticky scene progression, and reduced-motion fallback.
- `design/prototype.html` — Original design prototype (reference only; do not edit).

## Configuration

Update `APP_URL` in `js/config.js` whenever the TagNote app address changes. Do not write the app URL anywhere else in the site.

## Preview locally

Open `index.html` directly in a browser, or run any local static file server from this folder:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Notes

- The QR code in the card preview is a sample and contains no web address.
- Ordering is not open yet; clicking **Order now** shows "Ordering opens soon."
