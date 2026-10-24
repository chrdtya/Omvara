import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getServices } from "@/services/services";
import { getProjects } from "@/services/portfolio";
import { getPosts } from "@/services/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const [services, projects, posts] = await Promise.all([getServices(), getProjects(), getPosts()]);
  const now = new Date();

  return [
    ...siteConfig.nav.map((n) => ({ url: `${base}${n.href === "/" ? "" : n.href}`, lastModified: now, priority: n.href === "/" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: now, priority: 0.7 })),
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified: now, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${base}/insights/${p.slug}`, lastModified: new Date(p.date), priority: 0.6 })),
  ];
}
