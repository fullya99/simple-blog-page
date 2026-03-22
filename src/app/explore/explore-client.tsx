"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { ECOSYSTEMS } from "@/lib/categories";
import type { Ecosystem } from "@/lib/categories";
import type { Frontmatter } from "@/lib/articles";
import { ArticleCard } from "@/components/article/article-card";

interface SerializedArticle {
  slug: string;
  frontmatter: Frontmatter;
}

export function ExploreClient({ articles }: { articles: SerializedArticle[] }) {
  const [search, setSearch] = useState("");
  const [activeEco, setActiveEco] = useState<Ecosystem | "all">("all");

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchesEco = activeEco === "all" || a.frontmatter.ecosystem === activeEco;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        a.frontmatter.title.toLowerCase().includes(q) ||
        a.frontmatter.excerpt.toLowerCase().includes(q) ||
        a.frontmatter.tags.some((t) => t.toLowerCase().includes(q));
      return matchesEco && matchesSearch;
    });
  }, [articles, search, activeEco]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-mono text-[var(--color-text-muted)] mb-2">
          <span className="text-[var(--color-accent)]">$</span> find /dev/learn -type article
        </p>
        <h1 className="text-2xl font-bold mb-2 text-[var(--color-text-primary)]">
          Explorer
        </h1>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" aria-hidden="true" />
        <input
          type="text"
          placeholder="Rechercher..."
          aria-label="Rechercher un article"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg text-sm font-mono text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
        />
      </div>

      {/* Ecosystem filters */}
      <div className="flex flex-wrap gap-1.5 mb-6" role="group" aria-label="Filtrer par écosystème">
        <button
          onClick={() => setActiveEco("all")}
          aria-pressed={activeEco === "all"}
          className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
            activeEco === "all"
              ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
              : "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]"
          }`}
        >
          all
        </button>
        {ECOSYSTEMS.map((eco) => (
          <button
            key={eco.key}
            onClick={() => setActiveEco(eco.key)}
            aria-pressed={activeEco === eco.key}
            className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors flex items-center gap-1.5 ${
              activeEco === eco.key
                ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                : "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]"
            }`}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: eco.color }}
            />
            {eco.label}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-[10px] font-mono text-[var(--color-text-muted)] mb-4" role="status" aria-live="polite">
        {filtered.length} article{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Articles grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.map((article) => (
            <ArticleCard
              key={article.slug}
              article={{ ...article, content: "" }}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-sm font-mono text-[var(--color-text-muted)]">
            <span className="text-[var(--color-accent)]">$</span> echo &quot;Aucun article trouvé&quot;
          </p>
        </div>
      )}
    </div>
  );
}
