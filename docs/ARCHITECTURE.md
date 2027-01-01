# Architecture

This site is an unofficial guide to Jean Nelson Aka Hall at the University of Ghana. It is a static Next.js app: every page is built ahead of time and served as plain files. There is no server, database, login, or form backend.

This document describes how the code is organised after the restructure, what each layer owns, and why the split exists.

## What a reader should be able to do

A new reader should be able to:

1. Find the words and facts in one place, without opening a page component.
2. See how a page is assembled without reading animation or 3D code.
3. Change a citation, a nav label, or a walk-through stop without hunting through markup.
4. Follow the home-page cinema and the 3D walk as separate features.

## Layers

The code is split into five layers. Data flows in one direction: content is read by pages and components; hooks hold browser state; presentational components draw the UI.

```
content/     words, facts, citations, nav, walk stops
    |
lib/         small helpers that look up or format that data
    |
hooks/       browser state: scroll, reduced motion, menus
    |
components/  presentational UI, grouped by feature
    |
app/         routes and page metadata
```

### Content (`content/`)

Owns every piece of copy and structured data that the site shows: site identity, placeholders, sources, navigation, official links, home-page lists, hall timeline, life traditions, room steps, FAQ answers, cinema pins and walk captions, and the 3D walk stops.

Why: facts used to live inside page files and inside large components. Pulling them out means a citation or a date can be edited without reading layout code. Pages then become a list of sections.

Content files export typed arrays and objects. They do not import React, except where a FAQ answer needs a short internal link. Even then, the answer is stored as structured parts (text, citation, link) so the page does not own the wording.

### Data access (`lib/`)

Owns the small functions that read content: whether a value is still a placeholder, the number of a source, and the motion helpers used by scroll animations.

Why: this site has no API. The closest thing to data access is looking up a source by id, or turning a placeholder string into a highlighted mark. Those lookups used to sit next to the raw data. Keeping them in `lib/` means content stays plain data, and UI components do not each invent their own lookup.

There is still no network layer. External links are ordinary URLs stored in content.

### Hooks (`hooks/`)

Owns client-side state that depends on the browser: scroll position, whether a pinned section has been scrolled through, reduced-motion preference, and the header menu.

Why: several components used to define the same scroll and motion helpers inline. Shared hooks keep that behaviour in one place and leave components free to describe markup.

Hooks do not render UI. They return values and refs.

### Presentational components (`components/`)

Owns what the visitor sees. Components are grouped by job:

- `components/ui/`: shared editorial pieces (page header, section, citation, placeholder, callout, external link, motto card).
- `components/layout/`: the site chrome (notice banner, header, footer, monogram).
- `components/home/`: the cinematic home page (hero, aerial plan, scroll walk, laptop finale, and the quieter sections under them).
- `components/walk/`: the 3D clay-model walk, its text fallback, and the Three.js scene.
- `components/map/`: the not-to-scale campus sketch.
- `components/faq/`: the FAQ accordion.

Why: `cinema.tsx` mixed hooks, pin data, matrix maths, and four large scenes. `chrome.tsx` mixed the banner, a stateful header, and the footer. Splitting them lets each file do one job.

Components may use hooks and content. They should not bury long lists of facts in JSX.

### Pages (`app/`)

Owns routing, document metadata, and the order of sections on each URL. A page imports content and components, then composes them.

Why: Next.js App Router already maps folders to URLs. Keeping pages thin makes that map easy to read. Layout, the 404 page, and the page-enter template stay in `app/` because they belong to the framework shell.

`app/globals.css` still holds the visual system: colours, type, motion, and the walk-through overlay styles. Tailwind tokens live in `tailwind.config.ts`.

## Feature notes

### Home cinema

The home page is a sequence: hero, aerial plan, scroll walk, facts, index, namesake, memories call-to-action, then the laptop finale.

The hero art is shared with the finale so the last frame of the laptop animation matches the real hero. Scroll maths for the finale lives next to that feature, not in a page file.

Pictures in `public/plates/` are AI-enhanced renders of a 3D reconstruction. They are labelled as such on the page.

### 3D walk (`/walk`)

`content/walk.ts` holds the six stops and their citations. `components/walk/scene.ts` builds the clay model and camera path. `components/walk/` React files handle scroll, the Look drag, the caption card, and the text fallback used when WebGL is missing or the visitor prefers reduced motion.

The model is a sketch, not a survey. The page says so.

### Reconstruction lab (`lab/`)

`lab/` is a separate, unpublished Three.js workspace used to reconstruct the hall and produce the plate images. It is not part of the live site and is not imported by the Next.js app. Notes live in `lab/REFERENCES.md`.

## What this restructure does not change

- URLs, copy, citations, and layout stay the same.
- The site remains a static export (`output: "export"`).
- Security headers in `vercel.json` stay as they are.
- The reconstruction lab stays unpublished.

## Checks

```bash
pnpm lint
pnpm test
pnpm typecheck
pnpm build
```

Lint covers the TypeScript and React source. Tests cover content lookups, placeholders, source numbering, and the motion helpers. The production build writes the static site to `out/`.
