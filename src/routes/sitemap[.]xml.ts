import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { site } from "@/lib/site-config";
import { articles, isArticleIndexed } from "@/lib/blog";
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

const entries: SitemapEntry[] = [
  { path: "/magazin", lastmod: "2026-12-12", changefreq: "monthly", priority: "0.8" },
  { path: "/en/shop", lastmod: "2026-12-12", changefreq: "monthly", priority: "0.8" },
  { path: "/", lastmod: "2026-12-23", changefreq: "weekly", priority: "1.0" },
  { path: "/en", lastmod: "2026-12-12", changefreq: "weekly", priority: "1.0" },
  {
    path: "/proiectare-3d-instalatiilor",
    lastmod: "2026-12-11",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/digitalizare-firme-instalatii",
    lastmod: "2026-12-13",
    changefreq: "monthly",
    priority: "0.9",
  },
  { path: "/revit-mep", lastmod: "2026-12-09", changefreq: "monthly", priority: "0.9" },
  { path: "/hvac", lastmod: "2026-12-23", changefreq: "monthly", priority: "0.8" },
  { path: "/instalatii-termice", lastmod: "2026-12-13", changefreq: "monthly", priority: "0.8" },
  { path: "/instalatii-sanitare", lastmod: "2026-12-23", changefreq: "monthly", priority: "0.8" },
  { path: "/instalatii-electrice", lastmod: "2026-12-23", changefreq: "monthly", priority: "0.8" },
  {
    path: "/instalatii-stingere-incendiu",
    lastmod: "2026-12-09",
    changefreq: "monthly",
    priority: "0.8",
  },
  { path: "/autocad-dwg", lastmod: "2026-12-23", changefreq: "monthly", priority: "0.7" },
  { path: "/pdf-in-dwg", lastmod: "2026-11-21", changefreq: "monthly", priority: "0.7" },
  { path: "/familii-revit", lastmod: "2026-12-23", changefreq: "monthly", priority: "0.8" },
  {
    path: "/en/revit-mep-outsourcing",
    lastmod: "2026-12-23",
    changefreq: "monthly",
    priority: "0.9",
  },
  { path: "/en/autocad-drafting", lastmod: "2026-11-22", changefreq: "monthly", priority: "0.7" },
  { path: "/en/about", lastmod: "2026-11-17", changefreq: "monthly", priority: "0.6" },
  { path: "/en/portfolio", lastmod: "2026-11-24", changefreq: "monthly", priority: "0.7" },
  { path: "/portofoliu", lastmod: "2026-11-23", changefreq: "monthly", priority: "0.8" },
  { path: "/blog", lastmod: "2026-11-25", changefreq: "weekly", priority: "0.8" },
  { path: "/en/blog", lastmod: "2026-11-25", changefreq: "weekly", priority: "0.8" },
  ...articles
    .filter((a) => isArticleIndexed(a.slug))
    .map((a) => ({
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
  { path: "/contact", lastmod: "2026-12-09", changefreq: "monthly", priority: "0.8" },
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
