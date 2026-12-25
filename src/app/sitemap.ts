import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { books } from "@/content/books";

export const dynamic = "force-static";

// Новая страница = новая строка здесь. Только индексируемые страницы; lastmod — только реальная дата изменения.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: "2026-10-31", priority: 1 },
    { url: `${site.url}/books/`, lastModified: "2026-10-31", priority: 0.9 },
    ...books.map((b) => ({ url: `${site.url}/books/${b.slug}/`, lastModified: "2026-10-31", priority: 0.8 })),
    { url: `${site.url}/about/`, lastModified: "2026-12-25", priority: 0.7 },
    { url: `${site.url}/translations/`, lastModified: "2026-12-25", priority: 0.7 },
    { url: `${site.url}/meetings/`, lastModified: "2026-12-25", priority: 0.7 },
    { url: `${site.url}/contacts/`, lastModified: "2026-12-25", priority: 0.6 },
  ];
}
