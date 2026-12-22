<!-- SPDX-License-Identifier: GPL-2.0-or-later -->
# querymole.app

The website of [QueryMole](https://github.com/aurora/querymole), the revived MySQL Query Browser:
<https://querymole.app>.

A single static page built with [Astro](https://astro.build). No cookies, no trackers, nothing loaded from other
servers (the Inter font is served from the site itself).

## Working on it

```bash
npm install
npm run dev        # http://localhost:4321, reloads on change
npm run build      # static site in dist/
npm run preview    # serve dist/
```

## Where things come from

| What | Source |
|---|---|
| Texts | `docs/website-features.md` in the QueryMole repository. Only items tagged `[1.0]` are presented as available; the rest goes under "What's next" with its status. |
| Version and download links | the newest release of `aurora/querymole`, read from the GitHub API at build time (`src/lib/release.ts`); offline builds use `FALLBACK_VERSION` there |
| `src/assets/querymole-about.png`, `querymole-icon.png` | copies of `assets/` in the QueryMole repository; replace them when the masters change |
| `src/assets/screenshot-main.png` | `querymole --shot-main` against a throw-away MariaDB container with made-up data |
| `public/favicon.png`, `apple-touch-icon.png` | scaled from `querymole-icon.png` |

## Publishing

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main` and daily (so a new
release shows up within a day; "Run workflow" publishes at once).

One-time setup:

1. Settings → Pages → Source: **GitHub Actions**; custom domain `querymole.app` (also in `public/CNAME`).
2. DNS at the registrar: `A` records for the apex to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
   `185.199.111.153`; `AAAA` to `2606:50c0:8000::153` … `2606:50c0:8003::153`; `www` as `CNAME` to
   `querymole.github.io`.
3. Organisation settings → Pages → verify `querymole.app` (prevents takeover by other Pages repositories).
4. `.app` is HSTS-preloaded, so the site only works over HTTPS: wait for GitHub's certificate, then tick
   **Enforce HTTPS**.

## Licence

GPL-2.0-or-later, like QueryMole (`LICENSE`). Astro is MIT, the Inter typeface SIL OFL-1.1.
MySQL is a trademark of Oracle; MariaDB a trademark of MariaDB plc; the site names them only to describe
compatibility and uses neither logo.
