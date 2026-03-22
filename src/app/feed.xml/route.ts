import { getArticles } from "@/lib/articles";

export async function GET() {
  const articles = getArticles();
  const siteUrl = "https://cloud-assistant.fr";

  const items = articles
    .map(
      (a) => `
    <item>
      <title><![CDATA[${a.frontmatter.title}]]></title>
      <link>${siteUrl}/articles/${a.slug}</link>
      <guid isPermaLink="true">${siteUrl}/articles/${a.slug}</guid>
      <description><![CDATA[${a.frontmatter.excerpt}]]></description>
      <pubDate>${new Date(a.frontmatter.date).toUTCString()}</pubDate>
      <category>${a.frontmatter.ecosystem}</category>
      <author>${a.frontmatter.author}</author>
    </item>`
    )
    .join("");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>/dev/learn — by Cloud Assistant</title>
    <link>${siteUrl}</link>
    <description>Le blog tech pour apprendre le cloud, Linux, Windows, DevOps et la cybersécurité.</description>
    <language>fr</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
