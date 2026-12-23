import { unsplash } from "@/data/unsplash";
import type { Product } from "@/types/product";

export const outdoorProducts: Product[] = [
  {
    id: "FW-OD-001",
    slug: "heritage-expedition-backpack",
    name: "Heritage Expedition Backpack",
    category: "outdoor-adventure",
    subcategory: "Backpacks",
    price: 8999,
    shortDescription: "Structured expedition storage",
    description:
      "An outdoor backpack with multiple storage compartments, adjustable shoulder straps and a structured carrying system.",
    images: [
      unsplash("photo-1551632811-561732d1e306", { width: 1200 }),
    ],
    imageReady: true,
    material: "Ripstop nylon",
    color: "Olive green / Carbon black",
    featured: false,
    inStock: true,
    variants: [
      { id: "35", name: "35 Litres" },
      { id: "45", name: "45 Litres", price: 10999 },
    ],
    specifications: [
      { label: "Exterior", value: "Ripstop nylon" },
      { label: "Straps", value: "Adjustable" },
      { label: "Storage", value: "Multiple compartments" },
    ],
  },
  {
    id: "FW-OD-002",
    slug: "heritage-terrain-boots",
    name: "Heritage Terrain Boots",
    category: "outdoor-adventure",
    subcategory: "Trekking Boots",
    price: 11999,
    shortDescription: "Structured outdoor footwear",
    description:
      "Outdoor boots with a textured upper, padded ankle collar and deeply patterned rubber outsole.",
    images: [
      unsplash("photo-1551632811-561732d1e306", { width: 1200 }),
    ],
    imageReady: true,
    material: "Leather and textile",
    color: "Earth brown / Olive",
    featured: false,
    inStock: true,
    variants: [
      { id: "7", name: "UK 7" },
      { id: "8", name: "UK 8" },
      { id: "9", name: "UK 9" },
      { id: "10", name: "UK 10" },
    ],
    specifications: [
      { label: "Upper", value: "Leather and textile" },
      { label: "Outsole", value: "Patterned rubber" },
      { label: "Closure", value: "Lace-up" },
    ],
  },
  {
    id: "FW-OD-003",
    slug: "heritage-expedition-tent",
    name: "Heritage Expedition Tent",
    category: "outdoor-adventure",
    subcategory: "Camping Tents",
    price: 15999,
    shortDescription: "Compact dome construction",
    description:
      "A dome-style camping tent concept with a lightweight pole structure, mesh ventilation panels and integrated groundsheet.",
    images: [
      unsplash("photo-1551632811-561732d1e306", { width: 1200 }),
    ],
    imageReady: true,
    material: "Polyester and aluminium",
    color: "Olive green",
    featured: false,
    inStock: true,
    variants: [
      { id: "2", name: "Two Person" },
      { id: "4", name: "Four Person", price: 19999 },
    ],
    specifications: [
      { label: "Fabric", value: "Polyester" },
      { label: "Structure", value: "Aluminium poles" },
      { label: "Shape", value: "Dome" },
    ],
  },
  {
    id: "FW-OD-004",
    slug: "heritage-trekking-poles",
    name: "Heritage Trekking Poles",
    category: "outdoor-adventure",
    subcategory: "Trekking Accessories",
    price: 4499,
    shortDescription: "Adjustable telescopic construction",
    description:
      "A pair of telescopic trekking poles with contoured handles, adjustable wrist straps and segmented shafts.",
    images: [
      unsplash("photo-1551632811-561732d1e306", { width: 1200 }),
    ],
    imageReady: true,
    material: "Aluminium and cork",
    color: "Carbon black / Natural cork",
    featured: false,
    inStock: true,
    variants: [
      { id: "pair", name: "Pair" },
    ],
    specifications: [
      { label: "Shaft", value: "Aluminium" },
      { label: "Handle", value: "Cork" },
      { label: "Construction", value: "Telescopic" },
    ],
  },
];