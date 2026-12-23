import { unsplash } from "@/data/unsplash";
import type { Product } from "@/types/product";

export const footballProducts: Product[] = [
  {
    id: "FW-FT-001",
    slug: "heritage-match-football",
    name: "Heritage Match Football",
    category: "football",
    subcategory: "Footballs",
    price: 3499,
    shortDescription: "Textured match ball construction",
    description:
      "A traditionally styled football with a textured exterior, geometric panel construction and a restrained heritage colour palette.",
    images: [
      unsplash("photo-1574629810360-7efbbe195018", { width: 1200 }),
    ],
    imageReady: true,
    material: "Synthetic leather",
    color: "White / Forest green",
    featured: false,
    inStock: true,
    variants: [
      { id: "4", name: "Size 4" },
      { id: "5", name: "Size 5" },
    ],
    specifications: [
      { label: "Exterior", value: "Synthetic leather" },
      { label: "Surface", value: "Textured" },
      { label: "Construction", value: "Panelled" },
    ],
  },
  {
    id: "FW-FT-002",
    slug: "heritage-firm-ground-boots",
    name: "Heritage Ground Boots",
    category: "football",
    subcategory: "Football Boots",
    price: 8499,
    shortDescription: "Contoured firm-ground silhouette",
    description:
      "Football boots with a streamlined upper, traditional lace closure and a moulded stud configuration.",
    images: [
      unsplash("photo-1574629810360-7efbbe195018", { width: 1200 }),
    ],
    imageReady: true,
    material: "Synthetic upper",
    color: "Carbon black / Burgundy",
    featured: false,
    inStock: true,
    variants: [
      { id: "7", name: "UK 7" },
      { id: "8", name: "UK 8" },
      { id: "9", name: "UK 9" },
      { id: "10", name: "UK 10" },
    ],
    specifications: [
      { label: "Upper", value: "Synthetic" },
      { label: "Closure", value: "Lace-up" },
      { label: "Outsole", value: "Moulded studs" },
    ],
  },
  {
    id: "FW-FT-003",
    slug: "heritage-goalkeeper-gloves",
    name: "Heritage Keeper Gloves",
    category: "football",
    subcategory: "Goalkeeper Gloves",
    price: 4299,
    shortDescription: "Textured latex palm",
    description:
      "Goalkeeper gloves with a latex palm, flexible finger construction and adjustable wrist closure.",
    images: [
      unsplash("photo-1574629810360-7efbbe195018", { width: 1200 }),
    ],
    imageReady: true,
    material: "Latex and textile",
    color: "Forest green / White",
    featured: false,
    inStock: true,
    variants: [
      { id: "8", name: "Size 8" },
      { id: "9", name: "Size 9" },
      { id: "10", name: "Size 10" },
    ],
    specifications: [
      { label: "Palm", value: "Latex" },
      { label: "Backhand", value: "Textile" },
      { label: "Closure", value: "Adjustable strap" },
    ],
  },
  {
    id: "FW-FT-004",
    slug: "heritage-shin-guards",
    name: "Heritage Shin Guards",
    category: "football",
    subcategory: "Shin Guards",
    price: 1499,
    shortDescription: "Contoured shell and padded lining",
    description:
      "A compact shin guard concept with a shaped exterior shell and padded interior.",
    images: [
      unsplash("photo-1574629810360-7efbbe195018", { width: 1200 }),
    ],
    imageReady: true,
    material: "Polymer and foam",
    color: "Carbon black",
    featured: false,
    inStock: true,
    variants: [
      { id: "s", name: "Small" },
      { id: "m", name: "Medium" },
      { id: "l", name: "Large" },
    ],
    specifications: [
      { label: "Shell", value: "Moulded polymer" },
      { label: "Lining", value: "Foam" },
      { label: "Shape", value: "Contoured" },
    ],
  },
];