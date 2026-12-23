import { images } from "./images";

export const categories = [
  {
    slug: "cricket",
    name: "Cricket",
    description:
      "From the practice nets to the crease.",
    image: images.categories.cricket,
    color: "#142820",
    imageReady: Boolean(
      images.categories.cricket
    ),
  },

  {
    slug: "football",
    name: "Football",
    description:
      "Equipment for every minute on the pitch.",
    image: images.categories.football,
    color: "#294638",
    imageReady: Boolean(
      images.categories.football
    ),
  },

  {
    slug: "tennis",
    name: "Tennis",
    description:
      "Precision from baseline to net.",
    image: images.categories.tennis,
    color: "#501C29",
    imageReady: Boolean(
      images.categories.tennis
    ),
  },

  {
    slug: "basketball",
    name: "Basketball",
    description:
      "Equipment for every possession.",
    image: images.categories.basketball,
    color: "#49352A",
    imageReady: Boolean(
      images.categories.basketball
    ),
  },

  {
    slug: "badminton",
    name: "Badminton",
    description:
      "Speed, movement and control.",
    image: images.categories.badminton,
    color: "#283D43",
    imageReady: Boolean(
      images.categories.badminton
    ),
  },

  {
    slug: "fitness",
    name: "Fitness",
    description:
      "Equipment for your everyday training.",
    image: images.categories.fitness,
    color: "#252725",
    imageReady: Boolean(
      images.categories.fitness
    ),
  },

  {
    slug: "outdoor-adventure",
    name: "Outdoor Adventure",
    description:
      "For the journeys beyond the familiar.",
    image: images.categories.outdoor,
    color: "#354637",
    imageReady: Boolean(
      images.categories.outdoor
    ),
  },
] as const;

export type Category =
  (typeof categories)[number];

export function getCategoryBySlug(
  slug: string
) {
  return categories.find(
    (category) => category.slug === slug
  );
}