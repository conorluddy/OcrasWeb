# OcrasWeb

Static marketing site for [Ocras](../Ocras) — a minimal, widget-first fasting app for iOS 26.

Multi-page static HTML composed of plain custom elements. No framework runtime. The design system mirrors the app's visual language (dark + single orange accent, Space Grotesk + Azeret Mono, hairline borders).

## Quick start

```bash
npm install
npm run dev      # watch + rebuild + http://localhost:3000
npm run build    # one-shot build to dist/
npm run preview  # serve dist/
```

## Layout

```
src/
  tokens/tokens.css       single source of truth for colour/type/spacing
  styles/*.css            reset, base (@font-face), utilities — loaded in filename order
  components/<name>/      one folder per custom element (.js + .css)
  partials/*.html         head / header / footer, injected with {{> name }}
  pages/*.html            one file = one output page
  assets/                 fonts + icons, copied verbatim to dist/assets
scripts/
  build.mjs               clean → bundle CSS → bundle JS → render pages → copy assets
  dev.mjs                 build + chokidar watch + serve
```

## Build system

`scripts/build.mjs` is a single Node file, ~100 lines. Per page it:

1. Strips `<!-- meta:key=value -->` lines into a frontmatter map.
2. Replaces `{{> partial }}` with `src/partials/partial.html`.
3. Replaces `{{ key }}` with the matching meta value.

All component CSS + base CSS + tokens are bundled into one minified `dist/styles.css`. All component JS is bundled into one minified IIFE at `dist/components.js`. Components self-register with `customElements.define`.

## Design tokens

Edit `src/tokens/tokens.css`. Everything downstream uses the custom properties — no hardcoded hex or pixel values in component CSS.

## Components

- `<oc-brand-mark>` — orange dot + halo + "OCRAS" wordmark
- `<oc-nav>` — sticky top nav with backdrop blur
- `<oc-hero>` — centred display headline + lede + CTAs
- `<oc-surface>` — full-width section wrapper; `tone="panel|accent"`
- `<oc-card>` — panel card with optional `eyebrow` + `title` attrs
- `<oc-button>` — `variant="primary|ghost"`, optional `href`
- `<oc-eyebrow>` — uppercase mono label, `tone="muted|dim"`
- `<oc-footer>` — brand-mark + links + copyright
