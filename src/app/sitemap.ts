import type { MetadataRoute } from "next";

import { products } from "@/data/products";
import { categories } from "@/data/categories";

export const dynamic = "force-static";

const BASE_URL = "https://fieldwork.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/categories",
    "/collections",
    "/collections/heritage",
    "/collections/performance",
    "/collections/expedition",
    "/engineering",
    "/engineering/cricket-ball",
    "/engineering/cricket-bat",
    "/engineering/cricket-helmet",
    "/about",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ];

  const staticPages: MetadataRoute.Sitemap =
    staticRoutes.map((route) => ({
      url: `${BASE_URL}${route}/`,
      changeFrequency: "monthly",
      priority: route === "" ? 1 : 0.8,
    }));

  const categoryPages: MetadataRoute.Sitemap =
    categories.map((category) => ({
      url: `${BASE_URL}/categories/${category.slug}/`,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const productPages: MetadataRoute.Sitemap =
    products.map((product) => ({
      url: `${BASE_URL}/products/${product.slug}/`,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  return [
    ...staticPages,
    ...categoryPages,
    ...productPages,
  ];
}