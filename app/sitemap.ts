import type { MetadataRoute } from "next";

const BASE = "https://innera-app.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE}/politika-privatnosti`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${BASE}/uslovi-koriscenja`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${BASE}/brisanje-naloga`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
