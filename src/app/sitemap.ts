import type { MetadataRoute } from "next";
import { services } from "@/lib/content";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...nav.map((n) => n.href), ...services.map((s) => `/services/${s.slug}`), "/faq", "/privacy", "/terms"];
  return paths.map((path) => ({ url: `${site.url}${path === "/" ? "" : path}` }));
}
