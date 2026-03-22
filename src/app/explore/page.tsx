import { getArticles } from "@/lib/articles";
import { ExploreClient } from "./explore-client";

export const metadata = {
  title: "Explorer",
  description: "Explorez tous les articles /dev/learn par écosystème et par tag.",
};

export default function ExplorePage() {
  const articles = getArticles();

  // Serialize for client component
  const serialized = articles.map((a) => ({
    slug: a.slug,
    frontmatter: a.frontmatter,
  }));

  return <ExploreClient articles={serialized} />;
}
