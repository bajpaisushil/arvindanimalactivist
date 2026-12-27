import type { MetadataRoute } from "next";
import { DOUBTS } from "@/lib/doubts";
import { SITE_URL } from "@/lib/site";

const PAGES = [
  "",
  "/answers",
  "/moments",
  "/practice",
  "/food",
  "/guide",
  "/watch",
  "/story",
  "/support",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...DOUBTS.map((d) => `/answers/${d.slug}`)].map((path) => ({
    url: SITE_URL + path,
  }));
}
