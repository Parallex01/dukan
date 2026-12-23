import { cricketProducts } from "./products/cricket";
import { footballProducts } from "./products/football";
import { basketballProducts } from "./products/basketball";
import { tennisProducts } from "./products/tennis";
import { badmintonProducts } from "./products/badminton";
import { fitnessProducts } from "./products/fitness";
import { outdoorProducts } from "./products/outdoor";

import type { Product } from "@/types/product";

export const products: Product[] = [
  ...cricketProducts,
  ...footballProducts,
  ...basketballProducts,
  ...tennisProducts,
  ...badmintonProducts,
  ...fitnessProducts,
  ...outdoorProducts,
];

export const featuredProducts = products.filter(
  (product) => product.featured
);

export function getProductBySlug(slug: string) {
  return products.find(
    (product) => product.slug === slug
  );
}

export function getProductsByCategory(
  category: string
) {
  return products.filter(
    (product) => product.category === category
  );
}

export function getRelatedProducts(
  product: Product,
  limit = 4
) {
  return products
    .filter(
      (item) =>
        item.id !== product.id &&
        item.category === product.category
    )
    .slice(0, limit);
}

export function getProductSubcategories(
  category = "all"
) {
  const items =
    category === "all"
      ? products
      : getProductsByCategory(category);

  return Array.from(
    new Set(
      items.map((product) => product.subcategory)
    )
  ).sort();
}

export function getProductPriceRange() {
  const prices = products.map(
    (product) => product.price
  );

  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}