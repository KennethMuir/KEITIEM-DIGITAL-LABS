import type { MetadataRoute } from "next";

const siteUrl = "https://keitiemdigitallabs.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages = [
    {
      path: "",
      priority: 1.0,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/web-design",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/saas-ecommerce",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/services",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/nonprofit",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/real-estate",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/hospitality-lifestyle",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/retail-ecommerce",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/professional-enterprise",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/work",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/about",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/contact",
      priority: 0.7,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/pricing-policy",
      priority: 0.6,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/books",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/books/being-black",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/books/falling-up",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/books/abominable",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/books/stringed-drums",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
  ];

  return publicPages.map((page) => ({
    url: `${siteUrl}${page.path}`,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
