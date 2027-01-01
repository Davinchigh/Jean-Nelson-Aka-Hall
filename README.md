# Jean Nelson Aka Hall: an unofficial guide

**Live:** https://jean-nelson-aka-hall.vercel.app

![Home page: the hall at dusk under its name, with links to the walk-through and the room guide](docs/screenshot.webp)

An unofficial guide to my old hall at the University of Ghana, for freshers, parents and former residents. It includes a scroll-driven 3D clay model of the hall and a sources page. It is not run or endorsed by the university or the hall.

**Built with:** Next.js, React, TypeScript, Three.js and Tailwind CSS.

## How the code is organised

Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full map. In short:

- `content/` holds the words, facts, citations, and navigation.
- `lib/` holds small lookups and motion helpers.
- `hooks/` holds browser state such as scroll and reduced motion.
- `components/` holds the UI, grouped into layout, shared pieces, home, walk, map, and FAQ.
- `app/` holds the routes. Pages compose content and components.

`lab/` is an unpublished reconstruction workspace. It is not part of the live site.

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm test
pnpm typecheck
pnpm build
```

`pnpm build` writes the static site to `out/`.

---

Built by [Benedict Frimpong Boateng](https://benedict-frimpong-boateng.vercel.app) with help from AI coding assistants (Claude Code).
