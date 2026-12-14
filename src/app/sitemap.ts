import type { MetadataRoute } from "next";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: siteUrl, fr: `${siteUrl}/fr` };
  return [
    { url: siteUrl, alternates: { languages } },
    { url: `${siteUrl}/fr`, alternates: { languages } },
  ];
}
