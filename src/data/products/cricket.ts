import { unsplash } from "@/data/unsplash";
import type { Product } from "@/types/product";

export const cricketProducts: Product[] = [
  {
    id: "FW-CR-001",
    slug: "heritage-english-willow-bat",
    name: "Heritage Willow Bat",
    category: "cricket",
    subcategory: "Cricket Bats",

    price: 18999,

    shortDescription: "English willow construction",

    description:
      "A traditionally shaped cricket bat with an English willow blade, contoured profile and textured handle grip.",

    images: [
      unsplash("photo-1531415074968-036ba1b575da", { width: 1200 }),
      unsplash("photo-1531415074968-036ba1b575da", { width: 1200 }),
      unsplash("photo-1531415074968-036ba1b575da", { width: 1200 }),
    ],

    imageReady: true,

    material: "English willow",
    color: "Natural willow / Burgundy",

    featured: true,
    inStock: true,

    variants: [
      { id: "sh", name: "Short Handle" },
      { id: "lh", name: "Long Handle" },
    ],

    specifications: [
      { label: "Blade", value: "English willow" },
      { label: "Handle", value: "Cane construction" },
      { label: "Grip", value: "Textured rubber" },
      { label: "Profile", value: "Traditional" },
    ],

    engineeringHref: "/engineering/cricket-bat/",
  },

  {
    id: "FW-CR-002",
    slug: "heritage-red-leather-ball",
    name: "Heritage Leather Ball",
    category: "cricket",
    subcategory: "Cricket Balls",

    price: 2499,

    shortDescription: "Traditional stitched leather",

    description:
      "A red leather cricket ball featuring a stitched seam and traditional layered internal construction.",

    images: [
      "/images/cricket/anatomy/ball-complete.png",
      unsplash("photo-1531415074968-036ba1b575da", { width: 1200 }),
    ],

    imageReady: true,

    material: "Leather",
    color: "Oxblood red",

    featured: true,
    inStock: true,

    variants: [
      { id: "standard", name: "Standard" },
    ],

    specifications: [
      { label: "Exterior", value: "Leather" },
      { label: "Seam", value: "Stitched" },
      { label: "Interior", value: "Wound yarn" },
      { label: "Core", value: "Cork based" },
    ],

    engineeringHref: "/engineering/cricket-ball/",
  },

  {
    id: "FW-CR-003",
    slug: "heritage-cricket-helmet",
    name: "Heritage Cricket Helmet",
    category: "cricket",
    subcategory: "Cricket Helmets",

    price: 7499,

    shortDescription: "Contoured shell construction",

    description:
      "A cricket helmet concept featuring a contoured outer shell, internal padding and a protective grille.",

    images: [
      unsplash("photo-1531415074968-036ba1b575da", { width: 1200 }),
      unsplash("photo-1531415074968-036ba1b575da", { width: 1200 }),
    ],

    imageReady: true,

    material: "Composite shell",
    color: "British racing green",

    featured: true,
    inStock: true,

    variants: [
      { id: "s", name: "Small" },
      { id: "m", name: "Medium" },
      { id: "l", name: "Large" },
    ],

    specifications: [
      { label: "Shell", value: "Composite concept" },
      { label: "Interior", value: "Layered padding" },
      { label: "Grille", value: "Metal construction" },
      { label: "Fit", value: "Adjustable concept" },
    ],

    engineeringHref: "/engineering/cricket-helmet/",
  },

  {
    id: "FW-CR-004",
    slug: "heritage-batting-gloves",
    name: "Heritage Batting Gloves",
    category: "cricket",
    subcategory: "Cricket Gloves",

    price: 3999,

    shortDescription: "Segmented construction",

    description:
      "Traditional batting gloves with segmented fingers, a textured palm and an adjustable wrist closure.",

    images: [
      unsplash("photo-1531415074968-036ba1b575da", { width: 1200 }),
    ],

    imageReady: true,

    material: "Leather and textile",
    color: "White / Forest green",

    featured: true,
    inStock: true,

    variants: [
      { id: "rh", name: "Right Hand" },
      { id: "lh", name: "Left Hand" },
    ],

    specifications: [
      { label: "Palm", value: "Leather" },
      { label: "Construction", value: "Segmented" },
      { label: "Closure", value: "Adjustable wrist strap" },
    ],
  },
];