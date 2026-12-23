import { images } from "./images";

import { products } from "./products";

import type { Collection } from "@/types/collection";
import type { Product } from "@/types/product";

export const collections: Collection[] = [
  {
    id: "FW-COL-HERITAGE",

    slug: "heritage",

    name: "The Heritage Collection",

    headline:
      "Tradition, carried forward.",

    shortDescription:
      "Equipment shaped by the enduring traditions of sport.",

    description:
      "A collection inspired by the materials, rituals and craftsmanship that have defined generations of sporting equipment. From English willow to stitched leather, explore the enduring relationship between the athlete and the equipment.",

    philosophy:
      "Good equipment begins with an understanding of the game. Its materials, proportions and construction should serve the athlete, respecting the traditions that have shaped the sport.",

    image: images.collections.heritage,

    imageReady: Boolean(
      images.collections.heritage
    ),

    imageAlt:
      "Traditional cricket equipment and sporting craftsmanship",

    background: "#501C29",

    accent: "#D9C7A4",

    categories: [
      "cricket",
    ],

    principles: [
      {
        title: "Material understanding",

        description:
          "Explore the characteristics of willow, leather and traditional sporting materials.",
      },

      {
        title: "Purposeful construction",

        description:
          "Discover how equipment geometry and construction relate to the demands of the game.",
      },

      {
        title: "Sporting tradition",

        description:
          "Equipment inspired by the familiar rituals and disciplines of cricket.",
      },
    ],
  },

  {
    id: "FW-COL-PERFORMANCE",

    slug: "performance",

    name: "The Performance Collection",

    headline:
      "Progress through practice.",

    shortDescription:
      "Equipment for training, competition and everyday progression.",

    description:
      "From the court to the training ground, the Performance Collection brings together equipment for movement, conditioning and competition. Discover sporting essentials suited to different disciplines and stages of practice.",

    philosophy:
      "Progress is built through repetition, preparation and an understanding of your discipline. Equipment should support that process without becoming a distraction from it.",

    image: images.collections.performance,

    imageReady: Boolean(
      images.collections.performance
    ),

    imageAlt:
      "Strength training equipment in a professional training environment",

    background: "#171917",

    accent: "#C9D2C9",

    categories: [
      "football",
      "basketball",
      "tennis",
      "badminton",
      "fitness",
    ],

    principles: [
      {
        title: "Movement and control",

        description:
          "Equipment selected around the movements and techniques of different sporting disciplines.",
      },

      {
        title: "Consistent preparation",

        description:
          "Explore training essentials for building a regular and considered practice routine.",
      },

      {
        title: "Versatile equipment",

        description:
          "Discover equipment for the court, the pitch and the training environment.",
      },
    ],
  },

  {
    id: "FW-COL-EXPEDITION",

    slug: "expedition",

    name: "The Expedition Collection",

    headline:
      "Beyond the familiar.",

    shortDescription:
      "Equipment for journeys beyond the playing field.",

    description:
      "Created around the experience of being outdoors, the Expedition Collection brings together equipment for trails, campsites and changing terrain. Discover considered essentials for your next journey into the landscape.",

    philosophy:
      "Every journey begins with preparation. Understanding the terrain, carrying the appropriate equipment and respecting the environment are fundamental to the outdoor experience.",

    image: images.collections.expedition,

    imageReady: Boolean(
      images.collections.expedition
    ),

    imageAlt:
      "Expansive mountain landscape and rugged outdoor terrain",

    background: "#142820",

    accent: "#D6C39E",

    categories: [
      "outdoor-adventure",
    ],

    principles: [
      {
        title: "Prepared for the journey",

        description:
          "Explore equipment for carrying essentials and organising your outdoor adventure.",
      },

      {
        title: "Understanding terrain",

        description:
          "Discover footwear and accessories suited to different outdoor environments.",
      },

      {
        title: "Time outdoors",

        description:
          "Equipment for camping, exploration and spending time beyond familiar surroundings.",
      },
    ],
  },
];

export function getCollectionBySlug(
  slug: string
): Collection | undefined {
  return collections.find(
    (collection) =>
      collection.slug === slug
  );
}

export function getCollectionProducts(
  collection: Collection
): Product[] {
  return products.filter((product) => {
    if (
      collection.productIds &&
      collection.productIds.length > 0
    ) {
      return collection.productIds.includes(
        product.id
      );
    }

    return collection.categories.includes(
      product.category
    );
  });
}

export function getOtherCollections(
  slug: string
): Collection[] {
  return collections.filter(
    (collection) =>
      collection.slug !== slug
  );
}