import type { MetadataRoute } from "next";
import { pathFor } from "./paths";
import { origin, routes } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [[], ...routes()].map((parts) => ({ url: origin + pathFor(parts) }));
}
