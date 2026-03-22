# /dev/learn — by Cloud Assistant

Blog tech minimaliste, terminal-inspired, pour apprendre le cloud, Linux, Windows, DevOps et la cybersécurité.

**Domaine :** [cloud-assistant.fr](https://cloud-assistant.fr)

## Stack technique

- **Framework** : Next.js 16 (App Router, SSG)
- **Styling** : Tailwind CSS v4, CSS variables (dark-first)
- **Contenu** : MDX local (`content/articles/*.mdx`)
- **Syntax highlighting** : rehype-pretty-code (Shiki)
- **Thème** : next-themes (dark par defaut, light disponible)
- **Animations** : Framer Motion (opt-in)
- **Typo** : Inter (sans-serif) + JetBrains Mono (monospace)

## Demarrage rapide

```bash
# Installer les dependances
bun install

# Lancer le serveur de dev
bun dev

# Build de production
bun run build

# Lancer le build
bun start
```

Le site est accessible sur [http://localhost:3000](http://localhost:3000).

## Structure du projet

```
/dev/learn
├── content/
│   └── articles/           # Articles MDX (1 fichier = 1 article)
│       ├── docker-multi-stage-builds.mdx
│       ├── azure-landing-zones.mdx
│       └── ...
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Home (article du jour + recents)
│   │   ├── articles/[slug]/page.tsx # Page article (SSG)
│   │   ├── explore/                 # Explorer par ecosysteme/tags
│   │   ├── newsletter/              # Page newsletter
│   │   ├── feed.xml/route.ts        # RSS feed
│   │   ├── layout.tsx               # Layout global
│   │   └── globals.css              # Design system (CSS variables)
│   ├── components/
│   │   ├── layout/                  # Header, Footer, ThemeToggle, KeyboardNav
│   │   └── article/                 # ArticleCard, FeaturedCard, CodeBlock, TOC
│   └── lib/
│       ├── articles.ts              # Lecture/parsing/filtrage des MDX
│       ├── categories.ts            # 6 ecosystemes
│       └── mdx.ts                   # Pipeline de compilation MDX
├── next.config.ts
├── package.json
└── CHANGELOG.md
```

## Ecrire un article

Creer un fichier `.mdx` dans `content/articles/` :

```mdx
---
title: "Titre de l'article"
excerpt: "Description courte pour la carte et le SEO."
ecosystem: cloud
tags: [azure, terraform, iac]
author: "Prenom Nom"
date: "2026-03-22"
readTime: "8 min"
featured: false
published: true
---

## Premier titre

Contenu de l'article en Markdown...

```bash
echo "Les blocs de code sont colores automatiquement"
```
```

### Frontmatter

| Champ | Type | Requis | Description |
|-------|------|--------|-------------|
| `title` | string | oui | Titre de l'article |
| `excerpt` | string | oui | Description courte (SEO + carte) |
| `ecosystem` | enum | oui | `cloud`, `microsoft`, `linux`, `windows`, `devops`, `cyber` |
| `tags` | string[] | non | Tags libres pour le filtrage |
| `author` | string | oui | Nom de l'auteur |
| `date` | string | oui | Date ISO (YYYY-MM-DD) |
| `readTime` | string | oui | Temps de lecture estime |
| `featured` | boolean | non | Article mis en avant sur la home (defaut: false) |
| `published` | boolean | non | Visible sur le site (defaut: true) |

### Ecosystemes

| Cle | Label | Scope |
|-----|-------|-------|
| `cloud` | Cloud | Azure, AWS, GCP |
| `microsoft` | Microsoft | M365, Intune, Entra ID |
| `linux` | Linux | Debian, Ubuntu, Kali, RHEL |
| `windows` | Windows | Win11, Server, AD, GPO |
| `devops` | DevOps | Docker, K8s, CI/CD, Terraform |
| `cyber` | Cyber | Pentest, Hardening, SOC |

## Pages et routes

| Route | Description | Rendu |
|-------|-------------|-------|
| `/` | Home — article du jour + articles recents | SSG |
| `/articles/[slug]` | Page article immersive | SSG |
| `/explore` | Explorer tous les articles (filtres + recherche) | SSG |
| `/newsletter` | Inscription newsletter | SSG |
| `/feed.xml` | Flux RSS | Dynamique |

## Fonctionnalites

### Design
- **Dark-first** : theme sombre par defaut, respecte `prefers-color-scheme`
- **Terminal-inspired** : esthetique monospace pour le chrome, sans-serif pour le contenu
- **Responsive** : mobile, tablette, desktop

### Lecture
- **Syntax highlighting** : coloration syntaxique au build (Shiki, theme github-dark-default)
- **Bouton copier** : chaque bloc de code a un bouton copy avec feedback
- **Table des matieres** : flottante a droite sur les grands ecrans, highlight la section active
- **Articles connexes** : suggestions du meme ecosysteme en bas de page

### Navigation
- **Raccourcis clavier** :
  - `J` / `K` : naviguer entre les cartes d'articles
  - `/` : focus sur la recherche (ou aller sur /explore)
- **Filtres ecosysteme** : filtrage instantane sur la page explore
- **Recherche** : recherche dans les titres, excerpts et tags

### SEO & Feeds
- **Metadata** : titre et description par page via `generateMetadata`
- **SSG** : toutes les pages articles pre-rendues au build
- **RSS** : flux complet a `/feed.xml`

## Deploiement

Le site est 100% statique (SSG). Deploy possible sur :

- **Vercel** : `git push` et c'est deploye
- **Netlify** : build command `bun run build`, publish directory `.next`
- **Cloudflare Pages** : meme config

## Validation

Le frontmatter est valide au build avec **Zod**. Un champ manquant ou invalide fait echouer le build avec un message d'erreur clair.

```
Invalid frontmatter in mon-article.mdx:
{
  ecosystem: { _errors: ["Invalid enum value"] }
}
```
