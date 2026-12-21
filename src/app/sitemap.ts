import type { MetadataRoute } from "next";
import { PUBLIC_ROUTES, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PUBLIC_ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
    ...(path === "/" || path === "/us"
      ? {
          alternates: {
            languages: {
              "en-US": `${SITE_URL}/us`,
              "x-default": `${SITE_URL}/`,
            },
          },
        }
      : {}),
  }));
}
