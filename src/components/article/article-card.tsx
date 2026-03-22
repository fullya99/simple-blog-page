import Link from "next/link";
import { Clock } from "lucide-react";
import type { Article } from "@/lib/articles";
import { getEcosystemColor } from "@/lib/categories";

export function ArticleCard({ article }: { article: Article }) {
  const { slug, frontmatter: fm } = article;

  return (
    <Link
      href={`/articles/${slug}`}
      className="group block p-4 rounded-lg border border-[var(--color-border-subtle)] hover:border-[var(--color-border)] hover:bg-[var(--color-bg-secondary)] transition-all"
    >
      <div className="flex items-center gap-2 mb-2">
        <span
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ backgroundColor: getEcosystemColor(fm.ecosystem) }}
        />
        <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--color-text-muted)]">
          {fm.ecosystem}
        </span>
        <span className="text-[var(--color-text-muted)]">&middot;</span>
        <span className="text-[10px] font-mono text-[var(--color-text-muted)]">
          {fm.date}
        </span>
      </div>

      <h3 className="text-sm font-semibold leading-snug mb-1.5 text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
        {fm.title}
      </h3>

      <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed line-clamp-2 mb-3">
        {fm.excerpt}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {fm.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-1 text-[var(--color-text-muted)]">
          <Clock className="w-3 h-3" aria-hidden="true" />
          <span className="text-[10px] font-mono">{fm.readTime}</span>
        </div>
      </div>
    </Link>
  );
}
