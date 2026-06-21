# DNSXplore — Redesign

A multi-page React + TypeScript single-page app for DNSXplore: a DNSSEC
record explorer. Built with Vite, Tailwind CSS, shadcn/ui, Framer Motion and
Recharts. Bundles to a single self-contained `bundle.html` you can drop
anywhere (or use as a Claude artifact).

---

## 1. Prerequisites

- **Node.js 18+** (built/tested on Node 22)
- **pnpm** (`npm install -g pnpm`)

## 2. Install & run locally

```bash
pnpm install
pnpm dev          # http://localhost:5173 with hot reload
```

Edit anything under `src/` and the browser updates instantly. This is the
fastest way to make changes.

## 3. Type-check

```bash
pnpm exec tsc --noEmit -p tsconfig.app.json
```

(You may see a harmless `baseUrl is deprecated` warning — ignore it.)

## 4. Build the single-file `bundle.html`

This project bundles with **Parcel** + a tiny custom inliner. Two gotchas are
already handled for you, but here's the why:

```bash
# 1) Build with Parcel. Call the binary directly — `pnpm exec parcel` can
#    fail on a dependency status check in recent pnpm versions.
./node_modules/.bin/parcel build index.html --dist-dir dist --no-source-maps --no-autoinstall

# 2) Inline JS + CSS into one HTML file. We use our own inline.cjs instead of
#    `html-inline` because the Google Fonts <link> is a remote URL that
#    html-inline tries (and fails) to read as a local file.
node inline.cjs
```

Output: **`bundle.html`** in the project root — open it directly in a browser.

> Tip: a `build.sh` is included that runs both steps:
> ```bash
> bash build.sh
> ```

---

## 5. Project structure — where to edit what

```
index.html                  <- <title> + Google Fonts <link> (change fonts here)
tailwind.config.js          <- brand color names + font families (Tailwind side)
src/index.css               <- CSS variables, grain texture, .soft-input, animations
src/App.tsx                 <- the router (page state) + page transitions
src/main.tsx                <- React entry point

src/lib/
  dns.ts                    <- THE DNSSEC mock engine: statuses, sample domains,
                               chain-of-trust generation, status colors/labels
  utils.ts                  <- shadcn cn() helper

src/components/
  Navbar.tsx                <- floating pill nav + mobile drawer
  Footer.tsx                <- footer
  Background.tsx            <- grain + floating parallax blobs
  NetworkNode.tsx           <- animated "chain of trust" node SVG
  SearchResult.tsx          <- the DNSSEC result panel rendered after a search
  StatusPill.tsx            <- Secure / Insecure / Bogus / Error pill
  Counter.tsx               <- count-up animation
  Reveal.tsx                <- scroll-reveal wrapper
  AjmanLogo.tsx             <- placeholder university crest (swap for real asset)
  ui/                       <- 40+ shadcn/ui components (unused ones are fine to keep)

src/pages/
  Home.tsx                  <- hero + search core + sample chips + results
  Stats.tsx                 <- bento dashboard (charts + counters + gauges)
  Blog.tsx                  <- masonry post grid + newsletter strip
  About.tsx                 <- mission / how-it-works / values
  Contact.tsx               <- form + FAQ accordion
```

---

## 6. Common edits

### Change the brand colors
Two places must agree:
1. `src/index.css` → `:root { --green / --orange / --sky / --periwinkle / ... }`
   (raw hex values used by inline styles, charts, gradients).
2. `tailwind.config.js` → `theme.extend.colors.brand.*`
   (the `brand-green`, `brand-orange`, … utility classes).

Chart colors are also set as constants at the top of `src/pages/Stats.tsx`
(`GREEN`, `ORANGE`, `SKY`, `PERI`).

### Change fonts
Edit the Google Fonts `<link>` in `index.html`, then update
`tailwind.config.js → fontFamily` and the `.font-display` / `.font-mono-tech`
rules in `src/index.css`.

### Edit page copy / content
All text lives in the relevant file under `src/pages/`. The blog posts,
FAQ items, dashboard numbers, and "how it works" steps are plain arrays at
the top of each page file — just edit them.

### Plug in real stats
Numbers live in `src/pages/Stats.tsx` (counters row, `trend`, `algoShare`,
`tldHist`, validator status array) and in the impact band in
`src/pages/About.tsx`. Replace the hardcoded values.

### Make the search hit a real resolver
Right now `src/lib/dns.ts` `lookup()` returns deterministic mock data. To use
a live DNSSEC API, make `lookup()` async, fetch your endpoint, and map the
response into the `LookupResult` shape. Then `await` it in
`src/pages/Home.tsx` (`run()`), which already has a loading state.

### Add a new page
1. Create `src/pages/MyPage.tsx`.
2. Add its id to the `Page` type in `src/components/Navbar.tsx` and to the
   `LINKS` array.
3. Register it in the `PAGES` map in `src/App.tsx`.

### Swap the Ajman University logo
`src/components/AjmanLogo.tsx` is a simplified inline SVG placeholder. Replace
it with the official logo (e.g. drop a PNG/SVG in `src/assets/` and import it).

---

## 7. Notes

- The search engine is **mock/deterministic** — same domain always returns the
  same plausible result. Good for demos; not real DNS.
- A few well-known domains have curated results (see `CURATED` in
  `src/lib/dns.ts`) — add your own there.
- Unused shadcn/ui components are left in `src/components/ui/` for convenience;
  they don't affect the bundle unless imported.

## Stack
React 18 · TypeScript · Vite · Tailwind CSS 3.4 · shadcn/ui · Framer Motion ·
Recharts · Parcel (bundling)
