import type { MetadataRoute } from "next";

const BASE = "https://dscvrapp.co";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, priority: 1 },
    { url: `${BASE}/manifesto`, lastModified: now, priority: 0.6 },
    { url: `${BASE}/for-creators`, lastModified: now, priority: 0.6 },
    { url: `${BASE}/for-venues`, lastModified: now, priority: 0.6 },
    { url: `${BASE}/press`, lastModified: now, priority: 0.4 },
  ];
}
