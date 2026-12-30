# Vigantix website

Static marketing site for [vigantix.in](https://vigantix.in).

Product apps (Benchmark, etc.) live in their own repos and on subdomains.
This repo only owns the company homepage and product pages.

## Layout

- `index.html` — company home
- `benchmark/` — Benchmark product page
- `storix/` — Storix product page
- `brand/` — logos and icons
- `styles.css` — shared type, colours, navigation, buttons, rooms and footer
- `site.js` — shared theme switch and small-screen menu

App mockups and one-off sections stay in the `<style>` block of the page that uses them.
When you change `styles.css` or `site.js`, raise the `?v=` number in all three pages so browsers fetch the new file.

## Adding an app

Each app has its own "room" colour, used on the home page and across its product page.

1. Add a colour line next to `.gym` and `.shop` in `styles.css`.
2. In `index.html`, copy one `<article class="room …">` and one row of the product list. A third app fills its own row automatically.
3. Add its product page in a new folder and link it from the footers.

## Deploy

VPS auto-deploys `main` to `/home/deploy/website` (static files only; no Docker).
Push to `main` → live within ~30 seconds.
