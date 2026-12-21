import type { MetadataRoute } from "next";
import { semuaBab } from "@/lib/panduan";
import { situs } from "@/lib/situs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const tetap = ["", "/unduh", "/panduan", "/masalah", "/perjalanan", "/privasi", "/dukung"];
  const bab = semuaBab().map((b) => `/panduan/${b.slug}`);
  return [...tetap, ...bab].map((jalur) => ({
    url: `${situs.url}${jalur}`,
    lastModified: new Date("2026-12-21"),
  }));
}
