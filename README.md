# TagNote Website

Public marketing website for TagNote — a QR contact tag for Sri Lanka, for cars, bags, pets, homes and more.

Plain HTML, CSS, and vanilla JavaScript. No framework, no build step, no external fonts or scripts, and no backend.

## Files

- `index.html`: the main page (hero with the film, "Try it" demo, no app, what the tag does, card designer, safe from spam, prices, questions)
- `privacy.html`, `terms.html`, `refunds.html`: the rules, in plain words. A lawyer has not checked them yet. When one changes, change its "Last updated" date
- `contact.html`: email, and the phone number and address from `js/config.js`
- `404.html`: not-found page
- `css/site.css`: all styles
- `js/config.js`: the app address, and whether ordering is open
- `js/links.js`: fills in every link into the app, and hides the top bar while you scroll down
- `js/signed-in.js`: opens the app for people who are signed in there (front page only; `/?stay=1` shows the page)
- `js/film.js`: the short film on the first screen, drawn in code
- `js/prices.js`: the price counter
- `js/tagcard.js`: draws both sides of the card. The same file as `static/js/tagcard.js` in the app: change it there, then copy it here
- `js/card.js`: puts the card on the page
- `js/designer.js`: the card designer
- `js/demo.js`: the "Try it" demo
- `js/words.js`: the changing word in the last line
- `js/scroll.js`: movement that follows the scroll
- `og.png`: the picture shown when the link is shared
- `_headers`, `_redirects`: security headers and short links, read by Cloudflare
- `wrangler.jsonc`, `.assetsignore`: Cloudflare settings, and the files that must not go online
- `robots.txt`, `sitemap.xml`: for search engines
- `design/prototype.html`: the first design (reference only, do not edit)

## Settings

Change `APP_URL`, `ORDERS_OPEN`, `PHONE` or `ADDRESS` in `js/config.js`. If the app address changes, change `_redirects` too.

## Preview locally

Open `index.html` directly in a browser, or run any local static file server from this folder:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Notes

- Every QR code, number plate and phone screen on the page is an example.
- Cloudflare builds the site from `main` on GitHub (Worker `tagnote-website`). Once that is connected, every push to `main` goes live, so test before pushing.
