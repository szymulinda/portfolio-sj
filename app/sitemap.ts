import type { MetadataRoute } from "next";
import { sitemapRoutes } from "@/lib/navigation";
import { getPublishedPostSlugs } from "@/lib/blog/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const builtAt = new Date();

  const routes = sitemapRoutes.map((route) => ({
    url: `https://szymonjurkun.pl${route.path === "/" ? "" : route.path}`,
    lastModified: builtAt,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const posts = getPublishedPostSlugs().map((slug) => ({
    url: `https://szymonjurkun.pl/blog/${slug}`,
    lastModified: builtAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...posts];
}
