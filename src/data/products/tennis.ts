import { unsplash } from "@/data/unsplash";
import type { Product } from "@/types/product";

export const tennisProducts: Product[] = [
  {
    id: "FW-TN-001",
    slug: "heritage-tennis-racket",
    name: "Heritage Tennis Racket",
    category: "tennis",
    subcategory: "Tennis Rackets",
    price: 12999,
    shortDescription: "Graphite frame construction",
    description:
      "A graphite tennis racket with a refined oval head, traditional string pattern and textured handle grip.",
    images: [
      unsplash("photo-1595435934249-5df7ed86e1c0", { width: 1200 }),
    ],
    imageReady: true,
    material: "Graphite composite",
    color: "Forest green / Natural white",
    featured: false,
    inStock: true,
    variants: [
      { id: "g2", name: "Grip 2" },
      { id: "g3", name: "Grip 3" },
      { id: "g4", name: "Grip 4" },
    ],
    specifications: [
      { label: "Frame", value: "Graphite composite" },
      { label: "Head", value: "Oval" },
      { label: "Grip", value: "Textured synthetic" },
    ],
  },
  {
    id: "FW-TN-002",
    slug: "heritage-tennis-balls",
    name: "Heritage Tennis Balls",
    category: "tennis",
    subcategory: "Tennis Balls",
    price: 999,
    shortDescription: "Felt-covered rubber construction",
    description:
      "A set of traditional tennis balls with a felt-covered exterior and rubber core.",
    images: [
      unsplash("photo-1595435934249-5df7ed86e1c0", { width: 1200 }),
    ],
    imageReady: true,
    material: "Felt and rubber",
    color: "Optic yellow",
    featured: false,
    inStock: true,
    variants: [
      { id: "3", name: "Pack of 3" },
      { id: "6", name: "Pack of 6", price: 1799 },
    ],
    specifications: [
      { label: "Exterior", value: "Felt" },
      { label: "Core", value: "Rubber" },
      { label: "Construction", value: "Spherical" },
    ],
  },
  {
    id: "FW-TN-003",
    slug: "heritage-tennis-racket-bag",
    name: "Heritage Racket Bag",
    category: "tennis",
    subcategory: "Racket Bags",
    price: 6499,
    shortDescription: "Dedicated racket compartments",
    description:
      "An elongated racket bag with dedicated equipment storage, adjustable shoulder straps and subtle contrast detailing.",
    images: [
      unsplash("photo-1595435934249-5df7ed86e1c0", { width: 1200 }),
    ],
    imageReady: true,
    material: "Woven polyester",
    color: "Burgundy / Black",
    featured: false,
    inStock: true,
    variants: [
      { id: "standard", name: "Standard" },
    ],
    specifications: [
      { label: "Exterior", value: "Woven polyester" },
      { label: "Storage", value: "Multiple compartments" },
      { label: "Carry system", value: "Shoulder straps" },
    ],
  },
  {
    id: "FW-TN-004",
    slug: "heritage-baseline-shoes",
    name: "Heritage Baseline Shoes",
    category: "tennis",
    subcategory: "Tennis Shoes",
    price: 7999,
    shortDescription: "Low-profile court footwear",
    description:
      "Low-profile tennis shoes with a structured upper, cushioned interior and patterned rubber outsole.",
    images: [
      unsplash("photo-1595435934249-5df7ed86e1c0", { width: 1200 }),
    ],
    imageReady: true,
    material: "Textile and rubber",
    color: "White / Forest green",
    featured: false,
    inStock: true,
    variants: [
      { id: "7", name: "UK 7" },
      { id: "8", name: "UK 8" },
      { id: "9", name: "UK 9" },
      { id: "10", name: "UK 10" },
    ],
    specifications: [
      { label: "Upper", value: "Structured textile" },
      { label: "Outsole", value: "Rubber" },
      { label: "Closure", value: "Lace-up" },
    ],
  },
];