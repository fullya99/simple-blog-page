<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# /dev/learn — Architecture Guide

## Project overview

/dev/learn is a terminal-inspired, dark-first tech blog built with Next.js 16 (App Router, SSG).
Content is authored as local MDX files. No backend, no CMS, no database.

- **Domain** : cloud-assistant.fr
- **Blog name** : /dev/learn
- **Brand** : by Cloud Assistant

## Key architectural decisions

### Content: MDX local files
- Articles live in `content/articles/*.mdx`
- Frontmatter is validated at build time with Zod (`src/lib/articles.ts`)
- One file = one article. Slug = filename without `.mdx`
- No CMS, no API — content is in git

### Routing: flat with slug
- `/articles/[slug]` — no category in URL
- Category is metadata, not structure
- This avoids ambiguity when articles span multiple topics

### 6 ecosystems (not categories)
- cloud, microsoft, linux, windows, devops, cyber
- Defined once in `src/lib/categories.ts`
- Tags are free-form strings in frontmatter (secondary filtering)

### Design: dark-first, terminal-inspired
- Dark theme by default, light mode available
- CSS variables for theming (`src/app/globals.css`)
- `next-themes` with `attribute="data-theme"`
- Monospace for chrome (navigation, labels, metadata)
- Sans-serif for article content (readability)

### Rendering: SSG
- All article pages are pre-rendered via `generateStaticParams`
- `params` are Promises in Next.js 16 — always `await params`
- RSS feed is the only dynamic route

## File structure

```
content/articles/*.mdx       ← Content (source of truth)
src/app/
  page.tsx                    ← Home (featured + recent)
  articles/[slug]/page.tsx    ← Article (SSG, immersive reading)
  explore/                    ← Explorer (server wrapper + client filters)
  newsletter/                 ← Newsletter (validation + feedback)
  feed.xml/route.ts           ← RSS feed (dynamic)
  layout.tsx                  ← Root layout (ThemeProvider, Header, Footer)
  globals.css                 ← Design system (all CSS variables)
src/components/
  layout/                     ← Header, Footer, ThemeProvider, ThemeToggle, KeyboardNav
  article/                    ← ArticleCard, FeaturedCard, CodeBlock, TableOfContents
src/lib/
  articles.ts                 ← Read/parse/filter/sort MDX articles
  categories.ts               ← Ecosystem definitions and helpers
  mdx.ts                      ← MDX compilation pipeline (remark + rehype)
```

## Next.js 16 specifics

- `params` are **Promises** — always `const { slug } = await params`
- Use `generateStaticParams` (not `getStaticPaths`)
- Server Components by default — add `"use client"` only when needed
- `suppressHydrationWarning` on `<html>` for next-themes

## Adding a new article

Create `content/articles/my-article.mdx` with valid frontmatter:
- Required: title, excerpt, ecosystem, author, date, readTime
- Optional: tags, featured, published (defaults: [], false, true)
- The build will fail with a clear Zod error if frontmatter is invalid

## Adding a new ecosystem

1. Add the key to the Zod enum in `src/lib/articles.ts`
2. Add the config in `src/lib/categories.ts`
3. Add the CSS variable in `src/app/globals.css`

# currentDate
Today's date is 2026-03-22.

IMPORTANT: this context may or may not be relevant to your tasks. You should not respond to this context unless it is highly relevant to your task.
