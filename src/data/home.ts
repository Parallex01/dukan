import { unsplash } from "@/data/unsplash";
import { images } from "./images";

export const homeImages = {
  hero: images.hero.home,

  outdoor: images.outdoor.hiking,

  craftsmanship:
    images.engineering.cricketBall.complete,

  categories: {
    cricket: images.categories.cricket,
    football: images.categories.football,
    tennis: images.categories.tennis,
    basketball: images.categories.basketball,
    badminton: images.categories.badminton,
    fitness: images.categories.fitness,
    outdoor: images.categories.outdoor,
  },

  activities: {
    match: images.activities.match,
    training: images.activities.training,
    outdoor: images.activities.outdoor,
  },

  collections: {
    heritage: images.collections.heritage,
    performance: images.collections.performance,
    expedition: images.collections.expedition,
  },
};

export const homeCategories = [
  {
    id: "cricket",
    name: "Cricket",
    description: "For every innings.",
    image: homeImages.categories.cricket,
    href: "/categories/cricket/",
    background: "#243B2E",
  },

  {
    id: "football",
    name: "Football",
    description: "For the beautiful game.",
    image: homeImages.categories.football,
    href: "/categories/football/",
    background: "#424A3D",
  },

  {
    id: "tennis",
    name: "Tennis",
    description: "Find your rhythm.",
    image: homeImages.categories.tennis,
    href: "/categories/tennis/",
    background: "#78604C",
  },

  {
    id: "outdoor",
    name: "Outdoor",
    description: "Go beyond the familiar.",
    image: homeImages.categories.outdoor,
    href: "/categories/outdoor-adventure/",
    background: "#35443B",
  },
];

export const featuredEquipment = [
  {
    id: "heritage-willow-bat",
    name: "Heritage Willow Bat",
    category: "Cricket",
    description: "English willow cricket bat",
    price: 8499,
    image:
      unsplash("photo-1531415074968-036ba1b575da", { width: 1200 }),
    href:
      "/shop/?category=cricket&search=bat",
  },

  {
    id: "court-performance-racket",
    name: "Court Performance Racket",
    category: "Tennis",
    description: "Graphite tennis racket",
    price: 6499,
    image:
      unsplash("photo-1595435934249-5df7ed86e1c0", { width: 1200 }),
    href:
      "/shop/?category=tennis&search=racket",
  },

  {
    id: "match-football",
    name: "Match Football",
    category: "Football",
    description: "Panelled match football",
    price: 2499,
    image:
      unsplash("photo-1574629810360-7efbbe195018", { width: 1200 }),
    href:
      "/shop/?category=football&search=football",
  },

  {
    id: "expedition-backpack",
    name: "Expedition Backpack",
    category: "Outdoor",
    description: "Outdoor equipment backpack",
    price: 4999,
    image:
      unsplash("photo-1551632811-561732d1e306", { width: 1200 }),
    href:
      "/shop/?category=outdoor-adventure&search=backpack",
  },

  {
    id: "precision-badminton-racket",
    name: "Precision Badminton Racket",
    category: "Badminton",
    description: "Lightweight badminton racket",
    price: 3299,
    image:
      unsplash("photo-1626224583764-f87db24ac4ea", { width: 1200 }),
    href:
      "/shop/?category=badminton&search=racket",
  },

  {
    id: "training-basketball",
    name: "Training Basketball",
    category: "Basketball",
    description: "Textured training basketball",
    price: 1899,
    image:
      unsplash("photo-1546519638-68e109498ffc", { width: 1200 }),
    href:
      "/shop/?category=basketball&search=basketball",
  },
];

export const homeActivities = [
  {
    id: "match",
    title: "The match day",
    description:
      "Prepare for competition with equipment suited to your sporting discipline.",

    image: homeImages.activities.match,

    background: "#253B2C",
    href: "/categories/",
    linkLabel: "Explore match equipment",

    disciplines: [
      "Cricket",
      "Football",
      "Tennis",
      "Basketball",
    ],
  },

  {
    id: "training",
    title: "The training ground",
    description:
      "Build consistency into your routine with equipment for practice, conditioning and everyday training.",

    image: homeImages.activities.training,

    background: "#41443F",
    href: "/categories/fitness/",
    linkLabel: "Explore training equipment",

    disciplines: [
      "Fitness",
      "Conditioning",
      "Practice",
      "Mobility",
    ],
  },

  {
    id: "outdoor",
    title: "The weekend outdoors",
    description:
      "Leave the familiar behind and discover equipment for trails, campsites and outdoor adventures.",

    image: homeImages.activities.outdoor,

    background: "#344A3A",
    href: "/categories/outdoor-adventure/",
    linkLabel: "Explore outdoor equipment",

    disciplines: [
      "Hiking",
      "Camping",
      "Exploration",
      "Travel",
    ],
  },
];

export const homeCollections = [
  {
    id: "heritage",
    name: "The Heritage Collection",
    description:
      "Traditional sporting disciplines and enduring equipment design.",

    image: homeImages.collections.heritage,

    background: "#501C29",
    href: "/collections/heritage/",
  },

  {
    id: "performance",
    name: "The Performance Collection",
    description:
      "Equipment for practice, competition and progression.",

    image: homeImages.collections.performance,

    background: "#292E2A",
    href: "/collections/performance/",
  },

  {
    id: "expedition",
    name: "The Expedition Collection",
    description:
      "For journeys beyond the playing field.",

    image: homeImages.collections.expedition,

    background: "#142820",
    href: "/collections/expedition/",
  },
];