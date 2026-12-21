import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { partnersData } from "@/data/landing";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tentang", "/prinsip-kerja", "/partner"];
  const partnerPages = partnersData.partners.map(
    (partner) => `/partner/${partner.slug}`,
  );

  return [...pages, ...partnerPages].map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.6,
  }));
}
