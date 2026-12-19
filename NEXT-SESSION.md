# Next session: hand-off

Read this first. It describes the project as it stands on 2026-12-17 and the next task.

## Who you are working with

- Reply in **Egyptian Arabic**. Keep code, commands and product names in English.
- He wants blunt, honest answers: say plainly what is weak or unverified.
- He commits himself. Never `git push` unless he says "ارفع".
- He strips comments from code he edits, so **write code without comments**.
- He wants **simple code**: plain pages, components and data files. No heavy layering.
- Format edited files with Prettier (`npx prettier --write <files>`).

## The project

`D:\Projects\envato` is a Next.js 16 (App Router, Turbopack) site that sells website templates to the Saudi market. The brand name "واجهة / Wajha" is a placeholder. Arabic is the main language, English is optional.

| Area | Where |
| --- | --- |
| Pages | `app/page.tsx` (home), `app/templates/page.tsx` (Envato-style browser), `app/templates/[slug]/page.tsx`, `app/not-found.tsx` (3D sea 404) |
| Components | `components/` |
| Template data | `data/templates.ts` (types in `interface/` and `types/`) |
| Texts | `languages/ar.json` and `languages/en.json`, read with `next-intl` |
| Images | `public/templates/*.webp`, `public/cave.webp`, `public/cave-depth.webp` |

Key facts:

- **i18n:** `next-intl` without locale routing. The locale lives in the cookie `ENVATO_LANGUAGE` (default `ar`). Config in `i18n/request.ts`.
- **`cacheComponents` and `partialPrefetching` are off** in `next.config.ts`, because reading the cookie needs dynamic rendering.
- **Fonts** come from `@fontsource` packages imported in `app/layout.tsx`, not `next/font/google`. Title font Alexandria, body IBM Plex Sans Arabic, script line Aref Ruqaa (Arabic) and Instrument Serif italic (English).
- **Colours** are in `app/globals.css` (`--color-navy`, `--color-primary`, ...).
- **Real templates** only: Vendora, CinaFlix, Taskflow. Sample templates were removed.
- WhatsApp number in `data/site.ts` is still empty.

## The current first screen (the "header" he talks about)

When he says "header" he means the **whole first screen**, not only the nav.

- `components/Hero.tsx`: the hero section (`id="hero"`, `data-dark`). Big title, a business-name input with activity chips, and a preview screen that snow particles build.
- `components/Cave.tsx`: WebGL background. Shows `public/cave.webp` with 2.5D parallax from `public/cave-depth.webp`, falling snow layers, light beams. Moves with the pointer and dives in on scroll.
- `components/Snow.tsx`: snow flakes that fall and pile up into the preview screen (`NameSite.tsx`).
- `components/Header.tsx`: fixed nav. Transparent inside the hero. After the hero ends it becomes a see-through **white glass** pill. Text turns white over sections marked `data-dark`, dark over light sections.

The cave image is rendered by my own shader, not an AI image. The renderer is in `tools/cave/` (`cave.frag`, `page.html`, `run.js`). Run `node run.js cave 1920 1080 1` and `node run.js depth 960 540 1 1` from that folder, then convert with sharp to `public/cave.webp` and `public/cave-depth.webp` (depth: resize 480, blur 1.6). It needs Chrome and `sharp` from `D:\Projects\Vendora\node_modules`.

## Next task

He wants **another slider in the header (first screen)** based on this design:
https://motionsites.ai/design/anchor-ai

His words: watch it first, understand how it is built, then apply it.

1. Open the link in the browser and **watch the animation** frame by frame (screenshots over time, read the page and its video if any). Write down what moves, in what order, and how the slider changes slides.
2. Work out **how it is built** and tell him in short Egyptian Arabic before coding.
3. Build our own version in our brand and content. Do **not** copy their images, video or code (the template is paid).
4. Decide with him where it sits in the first screen next to the cave hero and the name tool. Keep the old parts until he approves removing them.

## How to check work

- His dev server usually runs on `http://localhost:3000` (not started by you, do not stop it).
- Before saying done: `npx tsc --noEmit`, `npx eslint .`, `npx next build`.
- For screenshots and timing, the built-in browser can lag. Headless Chrome through `puppeteer-core` works well: `require('D:/Projects/vendora-promo/node_modules/puppeteer-core')` with Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe` and args `--use-angle=d3d11 --ignore-gpu-blocklist`.
- Check Arabic and English (set the cookie `ENVATO_LANGUAGE=en`), desktop 1440×900 and mobile 375×812, and measure frame time for animations (the cave runs about 6 ms per frame on his laptop, Intel Iris Xe).

## Open points he knows about

- WhatsApp number is empty in `data/site.ts`.
- The three real templates are English only and depend on training APIs (Route, TMDB).
- Nothing tested on a real phone yet.
