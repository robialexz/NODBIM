import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { site } from "@/lib/site-config";
import { articles } from "@/lib/blog";
import { englishArticles } from "@/lib/blog-en";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

/**
 * Data ultimei modificări de conținut — actualizează manual când
 * modifici substanțial textele/paginile (Google o folosește la recrawl).
 */
const LAST_MODIFIED = "2026-10-07";

const entries: SitemapEntry[] = [
  { path: "/", lastmod: "2026-11-23", changefreq: "weekly", priority: "1.0" },
  { path: "/en", lastmod: "2026-11-29", changefreq: "weekly", priority: "1.0" },
  { path: "/revit-mep", lastmod: "2026-11-22", changefreq: "monthly", priority: "0.9" },
  { path: "/cursuri-revit", lastmod: "2026-10-26", changefreq: "monthly", priority: "0.8" },
  { path: "/modelare-revit", lastmod: LAST_MODIFIED, changefreq: "monthly", priority: "0.8" },
  { path: "/hvac", lastmod: "2026-10-12", changefreq: "monthly", priority: "0.8" },
  { path: "/instalatii-termice", lastmod: "2026-11-03", changefreq: "monthly", priority: "0.8" },
  { path: "/instalatii-electrice", lastmod: LAST_MODIFIED, changefreq: "monthly", priority: "0.8" },
  { path: "/autocad-dwg", lastmod: "2026-11-22", changefreq: "monthly", priority: "0.7" },
  { path: "/pdf-in-dwg", lastmod: "2026-11-21", changefreq: "monthly", priority: "0.7" },
  {
    path: "/en/revit-mep-outsourcing",
    lastmod: "2026-11-22",
    changefreq: "monthly",
    priority: "0.9",
  },
  { path: "/en/autocad-drafting", lastmod: "2026-11-22", changefreq: "monthly", priority: "0.7" },
  { path: "/en/about", lastmod: "2026-11-17", changefreq: "monthly", priority: "0.6" },
  { path: "/en/portfolio", lastmod: "2026-11-24", changefreq: "monthly", priority: "0.7" },
  { path: "/portofoliu", lastmod: "2026-11-23", changefreq: "monthly", priority: "0.8" },
  { path: "/magazin", lastmod: "2026-10-08", changefreq: "weekly", priority: "0.7" },
  { path: "/recomandari", lastmod: "2026-10-18", changefreq: "weekly", priority: "0.6" },
  { path: "/blog", lastmod: "2026-11-25", changefreq: "weekly", priority: "0.8" },
  { path: "/en/blog", lastmod: "2026-11-25", changefreq: "weekly", priority: "0.8" },
  ...articles.map((a) => ({
    path: `/blog/${a.slug}`,
    lastmod: a.updatedAt ?? a.date,
    changefreq: "monthly" as const,
    priority: "0.6",
  })),
  ...englishArticles.map((article) => ({
    path: `/en/blog/${article.slug}`,
    lastmod: article.updatedAt ?? article.date,
    changefreq: "monthly" as const,
    priority: "0.6",
  })),
  { path: "/despre", lastmod: "2026-11-22", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", lastmod: LAST_MODIFIED, changefreq: "monthly", priority: "0.8" },
  { path: "/informatii-legale", lastmod: LAST_MODIFIED, changefreq: "yearly", priority: "0.3" },
  {
    path: "/politica-de-confidentialitate",
    changefreq: "yearly",
    priority: "0.2",
  },
  { path: "/politica-cookies", changefreq: "yearly", priority: "0.2" },
  { path: "/termeni-si-conditii", changefreq: "yearly", priority: "0.2" },
  { path: "/en/privacy", changefreq: "yearly", priority: "0.2" },
  { path: "/en/cookies", changefreq: "yearly", priority: "0.2" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        // Canonicalul rămâne domeniul de producție chiar și când ruta este verificată local.
        const base = site.siteUrl;

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${base}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
