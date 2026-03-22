import fs from "fs";
import path from "path";
import { z } from "zod";
import type { Ecosystem } from "./categories";

// ─── Frontmatter schema ─────────────────────────────────────────
const frontmatterSchema = z.object({
  title: z.string().min(1),
  excerpt: z.string().min(1),
  ecosystem: z.enum(["cloud", "microsoft", "linux", "windows", "devops", "cyber"]),
  tags: z.array(z.string()).default([]),
  author: z.string().min(1),
  date: z.string().min(1), // ISO date string
  readTime: z.string().min(1),
  image: z.string().optional(),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;

export interface Article {
  slug: string;
  frontmatter: Frontmatter;
  content: string;
}

// ─── Content directory ──────────────────────────────────────────
const CONTENT_DIR = path.join(process.cwd(), "content", "articles");

function ensureContentDir(): void {
  if (!fs.existsSync(CONTENT_DIR)) {
    throw new Error(
      `Content directory not found: ${CONTENT_DIR}\n` +
      `Create it with: mkdir -p content/articles`
    );
  }
}

// ─── Parse frontmatter from MDX ─────────────────────────────────
function parseFrontmatter(raw: string): { frontmatter: Record<string, unknown>; content: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    return { frontmatter: {}, content: raw };
  }

  const yamlBlock = match[1];
  const content = match[2];

  const frontmatter: Record<string, unknown> = {};
  for (const line of yamlBlock.split("\n")) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;

    const key = line.slice(0, colonIdx).trim();
    let value: unknown = line.slice(colonIdx + 1).trim();

    // Handle arrays: [item1, item2]
    if (typeof value === "string" && value.startsWith("[") && value.endsWith("]")) {
      value = value
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""));
    }
    // Handle booleans
    else if (value === "true") value = true;
    else if (value === "false") value = false;
    // Handle quoted strings
    else if (typeof value === "string" && value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    }

    frontmatter[key] = value;
  }

  return { frontmatter, content };
}

// ─── Get all articles ───────────────────────────────────────────
export function getArticles(): Article[] {
  ensureContentDir();

  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"));

  const articles = files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
      const { frontmatter: rawFm, content } = parseFrontmatter(raw);

      const result = frontmatterSchema.safeParse(rawFm);
      if (!result.success) {
        console.error(`Invalid frontmatter in ${file}:`, result.error.format());
        return null;
      }

      if (!result.data.published) return null;

      return { slug, frontmatter: result.data, content };
    })
    .filter(Boolean) as Article[];

  // Sort by date descending
  return articles.sort(
    (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  );
}

// ─── Get single article ─────────────────────────────────────────
export function getArticleBySlug(slug: string): Article | null {
  ensureContentDir();

  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { frontmatter: rawFm, content } = parseFrontmatter(raw);

  const result = frontmatterSchema.safeParse(rawFm);
  if (!result.success) return null;

  return { slug, frontmatter: result.data, content };
}

// ─── Get all slugs (for generateStaticParams) ───────────────────
export function getArticleSlugs(): string[] {
  ensureContentDir();

  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

// ─── Filter helpers ─────────────────────────────────────────────
export function filterByEcosystem(articles: Article[], ecosystem: Ecosystem): Article[] {
  return articles.filter((a) => a.frontmatter.ecosystem === ecosystem);
}

export function filterByTag(articles: Article[], tag: string): Article[] {
  return articles.filter((a) =>
    a.frontmatter.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );
}

export function searchArticles(articles: Article[], query: string): Article[] {
  const q = query.toLowerCase();
  return articles.filter(
    (a) =>
      a.frontmatter.title.toLowerCase().includes(q) ||
      a.frontmatter.excerpt.toLowerCase().includes(q) ||
      a.frontmatter.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export function getFeaturedArticle(articles: Article[]): Article | undefined {
  return articles.find((a) => a.frontmatter.featured) ?? articles[0];
}
