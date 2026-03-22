# Changelog

All notable changes to this project will be documented in this file.

## [0.2.0.0] - 2026-03-22

### Added — Complete redesign as /dev/learn
- **New identity** : /dev/learn by Cloud Assistant (cloud-assistant.fr)
- **Dark-first design** : terminal-inspired UI with light mode toggle (next-themes)
- **MDX content layer** : articles as local `.mdx` files with Zod frontmatter validation
- **6 ecosystems** : Cloud, Microsoft, Linux, Windows, DevOps, Cyber (with color-coded indicators)
- **Home page** : featured article of the day + recent articles grid
- **Article page** : immersive reading with syntax highlighting (rehype-pretty-code/Shiki)
- **Explore page** : filter by ecosystem + instant search across titles, excerpts, tags
- **Newsletter page** : email validation with error/success feedback
- **RSS feed** : auto-generated at `/feed.xml` from all published articles
- **Floating table of contents** : sticky TOC with active section highlighting (h2/h3)
- **Copy-to-clipboard** : code blocks with copy button and "Copied" feedback
- **Keyboard navigation** : `J`/`K` to navigate articles, `/` to focus search
- **SEO** : per-page metadata via `generateMetadata`, `generateStaticParams` for SSG
- **6 sample articles** : Docker multi-stage builds, Azure Landing Zones, Debian hardening, Active Directory best practices, Conditional Access policies, Kali Linux pentest checklist
- **Typography** : Inter (sans-serif) + JetBrains Mono (monospace)
- **Responsive** : mobile, tablet, desktop layouts
- **Accessibility** : aria-labels, aria-pressed, role=status, role=alert, prefers-reduced-motion

### Changed
- Complete architecture rewrite from single-file monolith to modular component structure
- Replaced hardcoded article data with MDX file-based content system
- Replaced neo-brutalist retro design with terminal-inspired minimal aesthetic
- Expanded scope from Microsoft-only (4 categories) to full IT coverage (6 ecosystems)

### Removed
- CloudOps Weekly branding
- Framer Motion heavy animations (kept minimal, opt-in usage)
- Inline article data (moved to MDX files)

## [0.1.0.0] - 2026-03-22

### Added
- Retro-modern blog listing page with Next.js 16, Tailwind CSS v4, Framer Motion
- Search bar with instant filtering across titles, excerpts, and tags
- Category filter chips for Azure, Entra ID, Intune, Microsoft 365
- Neo-brutalist article cards with hover animations and progressive loading
- Newsletter signup section in footer
- 12 sample articles covering Microsoft cloud topics
- Space Grotesk + JetBrains Mono typography
- Retro warm color palette (red/orange/yellow on cream white)

### Fixed
- Accessibility audit corrections (WCAG 2.1 AA): aria-labels on inputs, aria-hidden on decorative icons, keyboard-navigable article cards, aria-live for dynamic content, prefers-reduced-motion support
