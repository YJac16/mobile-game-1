# ASH ARCHIVE

A mobile-first noir memory-heist story game. Steal memories. **Keep**, **sell**, **burn**, or **plant** them. Multiple endings unfold from what your Memory Case still holds.

Play in the browser or install as a PWA on your phone.

## Stack

- Next.js (App Router) + TypeScript + Tailwind
- Zustand (persisted local saves)
- Framer Motion (scene transitions, respects reduced motion)
- PWA via `@ducanh2912/next-pwa`
- Deploy target: **Vercel**

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run lint:content
npm run build
```

## Story content

Chapters live under `src/content/chapters/`. Memories and ending rules are in `src/content/memories.ts` and `src/content/endings.ts`.

`npm run lint:content` checks broken scene links, ungranted memories, and ending probe reachability.

## Cursor ↔ Vercel deploy

This repo is set up for GitHub → Vercel. Agents (including Cursor cloud) deploy by pushing git — no dashboard clicking required after the first link.

### One-time project link

1. Import `YJac16/mobile-game-1` in the [Vercel dashboard](https://vercel.com/new) (or run `npx vercel link` locally after `npx vercel login`).
2. Framework preset: **Next.js**. No env vars required for v1.
3. Production branch: `main`. Preview deploys: every other branch / PR.

### Agent checklist

| Action | Result |
|--------|--------|
| Push feature branch | Vercel **preview** URL on the GitHub check / Vercel dashboard |
| Merge or push `main` | **Production** deploy |
| Emergency CLI | `npx vercel --prod` from a linked checkout |

### Post-deploy smoke test

1. Splash shows **ASH ARCHIVE** brand + New job
2. Start prologue → Memory Case opens on first fragment
3. Reload mid-run → Continue restores progress
4. Reach any ending → appears in Ending gallery

### Optional CLI from Cursor

```bash
npx vercel login
npx vercel link   # select the existing project
npx vercel --prod
```

## Game loop (short)

1. Play dialogue; tap choices
2. Extracted memories land in the **Memory Case**
3. Disposition (keep / sell / burn / plant) sets flags
4. Later scenes and the finale ending resolver read those flags

## License

Private / unpublished — all rights reserved unless otherwise noted.
