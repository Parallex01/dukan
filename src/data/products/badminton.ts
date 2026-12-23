import { unsplash } from "@/data/unsplash";
import type { Product } from "@/types/product";

export const badmintonProducts: Product[] = [
  {
    id: "FW-BD-001",
    slug: "heritage-badminton-racket",
    name: "Heritage Feather Racket",
    category: "badminton",
    subcategory: "Badminton Rackets",
    price: 8999,
    shortDescription: "Slim carbon composite frame",
    description:
      "A badminton racket with a slender shaft, lightweight frame concept and textured handle.",
    images: [
      unsplash("photo-1626224583764-f87db24ac4ea", { width: 1200 }),
    ],
    imageReady: true,
    material: "Carbon composite",
    color: "Slate / Brass",
    featured: false,
    inStock: true,
    variants: [
      { id: "standard", name: "Standard" },
    ],
    specifications: [
      { label: "Frame", value: "Carbon composite" },
      { label: "Shaft", value: "Slim profile" },
      { label: "Grip", value: "Synthetic wrap" },
    ],
  },
  {
    id: "FW-BD-002",
    slug: "heritage-feather-shuttlecocks",
    name: "Heritage Shuttlecocks",
    category: "badminton",
    subcategory: "Shuttlecocks",
    price: 1899,
    shortDescription: "Traditional feather construction",
    description:
      "A tube of traditionally constructed feather shuttlecocks with shaped cork-based heads.",
    images: [
      unsplash("photo-1626224583764-f87db24ac4ea", { width: 1200 }),
    ],
    imageReady: true,
    material: "Feather and cork",
    color: "White / Natural cork",
    featured: false,
    inStock: true,
    variants: [
      { id: "12", name: "Pack of 12" },
    ],
    specifications: [
      { label: "Skirt", value: "Feathers" },
      { label: "Base", value: "Cork based" },
      { label: "Packaging", value: "Cylindrical tube" },
    ],
  },
  {
    id: "FW-BD-003",
    slug: "heritage-indoor-court-shoes",
    name: "Heritage Indoor Shoes",
    category: "badminton",
    subcategory: "Badminton Shoes",
    price: 6999,
    shortDescription: "Low-profile indoor court design",
    description:
      "Indoor court shoes with breathable textile panels, a shaped midsole and rubber outsole.",
    images: [
      unsplash("photo-1626224583764-f87db24ac4ea", { width: 1200 }),
    ],
    imageReady: true,
    material: "Mesh and rubber",
    color: "White / Slate blue",
    featured: false,
    inStock: true,
    variants: [
      { id: "7", name: "UK 7" },
      { id: "8", name: "UK 8" },
      { id: "9", name: "UK 9" },
      { id: "10", name: "UK 10" },
    ],
    specifications: [
      { label: "Upper", value: "Mesh textile" },
      { label: "Midsole", value: "Foam" },
      { label: "Outsole", value: "Rubber" },
    ],
  },
  {
    id: "FW-BD-004",
    slug: "heritage-badminton-equipment-bag",
    name: "Heritage Feather Bag",
    category: "badminton",
    subcategory: "Racket Bags",
    price: 4499,
    shortDescription: "Compact racket storage",
    description:
      "A streamlined badminton equipment bag with separate racket and accessory compartments.",
    images: [
      unsplash("photo-1626224583764-f87db24ac4ea", { width: 1200 }),
    ],
    imageReady: true,
    material: "Woven nylon",
    color: "Slate / Carbon black",
    featured: false,
    inStock: true,
    variants: [
      { id: "standard", name: "Standard" },
    ],
    specifications: [
      { label: "Exterior", value: "Woven nylon" },
      { label: "Closure", value: "Zip" },
      { label: "Strap", value: "Adjustable" },
    ],
  },
];