import { unsplash } from "@/data/unsplash";
import type { Product } from "@/types/product";

export const fitnessProducts: Product[] = [
  {
    id: "FW-FI-001",
    slug: "heritage-training-dumbbells",
    name: "Heritage Training Dumbbells",
    category: "fitness",
    subcategory: "Dumbbells",
    price: 3999,
    shortDescription: "Hexagonal rubber-coated construction",
    description:
      "A pair of hexagonal dumbbells with rubber-coated heads and textured metal handles.",
    images: [
      unsplash("photo-1534438327276-14e5300c3a48", { width: 1200 }),
    ],
    imageReady: true,
    material: "Steel and rubber",
    color: "Carbon black",
    featured: false,
    inStock: true,
    variants: [
      { id: "5", name: "5 kg Pair" },
      { id: "10", name: "10 kg Pair", price: 6999 },
      { id: "15", name: "15 kg Pair", price: 9499 },
    ],
    specifications: [
      { label: "Core", value: "Steel" },
      { label: "Exterior", value: "Rubber coating" },
      { label: "Handle", value: "Textured metal" },
    ],
  },
  {
    id: "FW-FI-002",
    slug: "heritage-cast-iron-kettlebell",
    name: "Heritage Iron Kettlebell",
    category: "fitness",
    subcategory: "Kettlebells",
    price: 3499,
    shortDescription: "Traditional cast iron construction",
    description:
      "A traditionally shaped kettlebell with an integrated handle and matte exterior finish.",
    images: [
      unsplash("photo-1534438327276-14e5300c3a48", { width: 1200 }),
    ],
    imageReady: true,
    material: "Cast iron",
    color: "Matte black",
    featured: false,
    inStock: true,
    variants: [
      { id: "8", name: "8 kg" },
      { id: "12", name: "12 kg", price: 4499 },
      { id: "16", name: "16 kg", price: 5499 },
    ],
    specifications: [
      { label: "Construction", value: "Cast iron" },
      { label: "Handle", value: "Integrated" },
      { label: "Finish", value: "Matte" },
    ],
  },
  {
    id: "FW-FI-003",
    slug: "heritage-resistance-band-set",
    name: "Heritage Resistance Set",
    category: "fitness",
    subcategory: "Resistance Bands",
    price: 1999,
    shortDescription: "Progressive resistance bands",
    description:
      "A collection of resistance bands in varying thicknesses for mobility and conditioning exercises.",
    images: [
      unsplash("photo-1534438327276-14e5300c3a48", { width: 1200 }),
    ],
    imageReady: true,
    material: "Natural rubber",
    color: "Forest green / Burgundy / Black",
    featured: false,
    inStock: true,
    variants: [
      { id: "set", name: "Complete Set" },
    ],
    specifications: [
      { label: "Material", value: "Natural rubber" },
      { label: "Construction", value: "Continuous loop" },
      { label: "Resistance", value: "Multiple levels" },
    ],
  },
  {
    id: "FW-FI-004",
    slug: "heritage-training-mat",
    name: "Heritage Training Mat",
    category: "fitness",
    subcategory: "Exercise Mats",
    price: 2999,
    shortDescription: "Textured cushioned surface",
    description:
      "A rollable exercise mat with a textured surface, cushioned construction and understated branding.",
    images: [
      unsplash("photo-1534438327276-14e5300c3a48", { width: 1200 }),
    ],
    imageReady: true,
    material: "Textured elastomer",
    color: "British racing green",
    featured: false,
    inStock: true,
    variants: [
      { id: "standard", name: "Standard" },
    ],
    specifications: [
      { label: "Surface", value: "Textured" },
      { label: "Construction", value: "Cushioned" },
      { label: "Storage", value: "Rollable" },
    ],
  },
];