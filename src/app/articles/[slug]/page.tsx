import { notFound } from "next/navigation";
import { getArticleBySlug, getArticleSlugs, getArticles } from "@/lib/articles";
import { compileMdxContent } from "@/lib/mdx";
import { getEcosystemColor } from "@/lib/categories";
import { TableOfContents } from "@/components/article/table-of-contents";
import { ArticleCard } from "@/components/article/article-card";
import { Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.frontmatter.title,
    description: article.frontmatter.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const content = await compileMdxContent(article.content);
  const fm = article.frontmatter;

  // Related articles (same ecosystem, excluding current)
  const related = getArticles()
    .filter((a) => a.slug !== slug && a.frontmatter.ecosystem === fm.ecosystem)
    .slice(0, 2);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex gap-12">
        {/* Article content */}
        <article className="flex-1 max-w-3xl">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors mb-6"
          >
            <ArrowLeft className="w-3 h-3" aria-hidden="true" />
            home
          </Link>

          {/* Header */}
          <header className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: getEcosystemColor(fm.ecosystem) }}
              />
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--color-text-muted)]">
                {fm.ecosystem}
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-3 text-[var(--color-text-primary)]">
              {fm.title}
            </h1>

            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
              {fm.excerpt}
            </p>

            <div className="flex items-center gap-3 text-xs font-mono text-[var(--color-text-muted)]">
              <span>{fm.author}</span>
              <span>&middot;</span>
              <span>{fm.date}</span>
              <span>&middot;</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" aria-hidden="true" />
                {fm.readTime}
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {fm.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[10px] font-mono rounded bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* Separator */}
          <div className="border-t border-[var(--color-border-subtle)] mb-8" />

          {/* MDX Content */}
          <div className="prose-devlearn prose prose-sm max-w-none
            prose-headings:font-bold prose-headings:tracking-tight
            prose-h2:text-lg prose-h2:mt-8 prose-h2:mb-4
            prose-h3:text-base prose-h3:mt-6 prose-h3:mb-3
            prose-p:leading-relaxed prose-p:mb-4
            prose-a:text-[var(--color-text-link)] prose-a:no-underline hover:prose-a:underline
            prose-strong:text-[var(--color-text-primary)]
            prose-ul:my-4 prose-li:my-1
            prose-img:rounded-lg prose-img:border prose-img:border-[var(--color-border)]
          ">
            {content}
          </div>

          {/* Related articles */}
          {related.length > 0 && (
            <div className="mt-12 pt-8 border-t border-[var(--color-border-subtle)]">
              <h2 className="text-[10px] font-mono uppercase tracking-wider text-[var(--color-text-muted)] mb-4">
                <span className="text-[var(--color-accent)]">$</span> ls related/
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {related.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Table of Contents */}
        <TableOfContents />
      </div>
    </div>
  );
}
