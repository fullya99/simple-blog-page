# TODOs

## P2 — Deferred from v0.2.0

### Reading progress bar
**What:** Thin progress bar at the top of article pages that advances with scroll.
**Why:** Readers know where they are in long articles — improves reading comfort.
**Effort:** S (~20 min)
**Where to start:** Create `src/components/article/reading-progress.tsx` (client component, scroll listener, `position: fixed` bar). Import in `articles/[slug]/page.tsx`.

## P3 — Future considerations

### RSS autodiscovery
Add `<link rel="alternate" type="application/rss+xml">` in layout head.

### Sitemap
Add `src/app/sitemap.ts` using `getArticleSlugs()` for SEO.

### OG images
Dynamic Open Graph images per article using `next/og` (`ImageResponse`).

### Comments (giscus)
GitHub Discussions-based comments on article pages.

### Search full-text (Pagefind)
Client-side full-text search for when article count exceeds ~100.

### Analytics
Lightweight analytics (Vercel Analytics, Plausible, or Umami).
