import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/site";

const paths = [
  "",
  "/chicago-cost",
  "/check-your-pipe",
  "/chicago-programs",
  "/aurora",
  "/evanston",
  "/oak-park",
  "/timeline-financing",
  "/get-quotes",
  "/sources",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: canonicalUrl(path || "/"),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
