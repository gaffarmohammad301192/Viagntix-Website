# Vigantix website

Static marketing site for [vigantix.in](https://vigantix.in).

Product apps (Benchmark, etc.) live in their own repos and on subdomains.
This repo only owns the company homepage and product pages.

## Layout

- `index.html` — company home
- `benchmark/` — Benchmark product page
- `storix/` — Storix product page
- `brand/` — logos and icons
- `styles.css` — shared styles

## Deploy

VPS auto-deploys `main` to `/home/deploy/website` (static files only; no Docker).
Push to `main` → live within ~30 seconds.
