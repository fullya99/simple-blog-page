import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Article } from "@/lib/articles";
import { getEcosystemColor } from "@/lib/categories";

export function FeaturedCard({ article }: { article: Article }) {
  const { slug, frontmatter: fm } = article;

  return (
    <Link
      href={`/articles/${slug}`}
      className="group block p-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent)] transition-all"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
          Article du jour
        </span>
      </div>

      <h2 className="text-xl font-bold leading-tight mb-2 text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
        {fm.title}
      </h2>

      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
        {fm.excerpt}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: getEcosystemColor(fm.ecosystem) }}
            />
            <span className="text-xs font-mono text-[var(--color-text-muted)]">
              {fm.ecosystem}
            </span>
          </div>
          <span className="text-[var(--color-text-muted)]">&middot;</span>
          <span className="text-xs font-mono text-[var(--color-text-muted)]">
            {fm.author}
          </span>
          <span className="text-[var(--color-text-muted)]">&middot;</span>
          <div className="flex items-center gap-1 text-[var(--color-text-muted)]">
            <Clock className="w-3 h-3" aria-hidden="true" />
            <span className="text-xs font-mono">{fm.readTime}</span>
          </div>
        </div>

        <span className="flex items-center gap-1 text-xs font-mono text-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity">
          Lire
          <ArrowRight className="w-3 h-3" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
