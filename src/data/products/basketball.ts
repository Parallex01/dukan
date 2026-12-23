import { unsplash } from "@/data/unsplash";
import type { Product } from "@/types/product";

export const basketballProducts: Product[] = [
  {
    id: "FW-BK-001",
    slug: "heritage-court-basketball",
    name: "Heritage Court Basketball",
    category: "basketball",
    subcategory: "Basketballs",
    price: 3299,
    shortDescription: "Pebbled composite exterior",
    description:
      "A classic basketball with a pebbled exterior, recessed channels and a traditional warm leather colour.",
    images: [
      unsplash("photo-1546519638-68e109498ffc", { width: 1200 }),
    ],
    imageReady: true,
    material: "Composite leather",
    color: "Burnt orange",
    featured: false,
    inStock: true,
    variants: [
      { id: "6", name: "Size 6" },
      { id: "7", name: "Size 7" },
    ],
    specifications: [
      { label: "Exterior", value: "Composite leather" },
      { label: "Texture", value: "Pebbled" },
      { label: "Channels", value: "Recessed" },
    ],
  },
  {
    id: "FW-BK-002",
    slug: "heritage-court-shoes",
    name: "Heritage Court Shoes",
    category: "basketball",
    subcategory: "Basketball Shoes",
    price: 9499,
    shortDescription: "Structured high-top silhouette",
    description:
      "High-top basketball footwear with layered textile panels, a cushioned midsole and patterned rubber outsole.",
    images: [
      unsplash("photo-1546519638-68e109498ffc", { width: 1200 }),
    ],
    imageReady: true,
    material: "Textile and rubber",
    color: "White / Burgundy",
    featured: false,
    inStock: true,
    variants: [
      { id: "7", name: "UK 7" },
      { id: "8", name: "UK 8" },
      { id: "9", name: "UK 9" },
      { id: "10", name: "UK 10" },
    ],
    specifications: [
      { label: "Upper", value: "Layered textile" },
      { label: "Midsole", value: "Foam" },
      { label: "Outsole", value: "Rubber" },
    ],
  },
  {
    id: "FW-BK-003",
    slug: "heritage-training-jersey",
    name: "Heritage Court Jersey",
    category: "basketball",
    subcategory: "Sportswear",
    price: 2499,
    shortDescription: "Lightweight mesh construction",
    description:
      "A sleeveless basketball training jersey with a relaxed athletic silhouette and contrast edge detailing.",
    images: [
      unsplash("photo-1546519638-68e109498ffc", { width: 1200 }),
    ],
    imageReady: true,
    material: "Polyester mesh",
    color: "British racing green",
    featured: false,
    inStock: true,
    variants: [
      { id: "s", name: "Small" },
      { id: "m", name: "Medium" },
      { id: "l", name: "Large" },
      { id: "xl", name: "Extra Large" },
    ],
    specifications: [
      { label: "Fabric", value: "Polyester mesh" },
      { label: "Fit", value: "Relaxed athletic" },
      { label: "Sleeves", value: "Sleeveless" },
    ],
  },
  {
    id: "FW-BK-004",
    slug: "heritage-court-equipment-bag",
    name: "Heritage Court Bag",
    category: "basketball",
    subcategory: "Equipment Bags",
    price: 5499,
    shortDescription: "Structured equipment storage",
    description:
      "A court-side equipment bag with a spacious main compartment, adjustable straps and separate accessory storage.",
    images: [
      unsplash("photo-1546519638-68e109498ffc", { width: 1200 }),
    ],
    imageReady: true,
    material: "Woven nylon",
    color: "Carbon black",
    featured: false,
    inStock: true,
    variants: [
      { id: "standard", name: "Standard" },
    ],
    specifications: [
      { label: "Exterior", value: "Woven nylon" },
      { label: "Closure", value: "Zip" },
      { label: "Straps", value: "Adjustable" },
    ],
  },
];