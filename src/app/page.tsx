import { getArticles, getFeaturedArticle } from "@/lib/articles";
import { FeaturedCard } from "@/components/article/featured-card";
import { ArticleCard } from "@/components/article/article-card";

export default function Home() {
  const articles = getArticles();
  const featured = getFeaturedArticle(articles);
  const recent = articles.filter((a) => a !== featured).slice(0, 6);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Hero */}
      <div className="mb-10">
        <p className="text-xs font-mono text-[var(--color-text-muted)] mb-2">
          <span className="text-[var(--color-accent)]">$</span> cat /dev/learn
        </p>
        <h1 className="text-2xl font-bold mb-2 text-[var(--color-text-primary)]">
          Apprendre l&apos;IT, un article à la fois.
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] max-w-lg">
          Cloud, Linux, Windows, DevOps, cybersécurité — des articles techniques
          clairs et concrets. Chaque jour.
        </p>
      </div>

      {/* Featured */}
      {featured && (
        <section className="mb-10">
          <FeaturedCard article={featured} />
        </section>
      )}

      {/* Recent articles */}
      {recent.length > 0 && (
        <section>
          <h2 className="text-[10px] font-mono uppercase tracking-wider text-[var(--color-text-muted)] mb-4">
            <span className="text-[var(--color-accent)]">$</span> ls recent/
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {recent.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
