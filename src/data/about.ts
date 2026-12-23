import { images } from "./images";

export const aboutContent = {
  hero: {
    title: "For the love of the game.",

    description:
      "Sport is more than the moment of competition. It is the preparation, the discipline, the familiar rituals and the desire to return tomorrow.",

    image: images.about.training,

    imageAlt:
      "Equipment inside a sporting training environment",
  },

  story: {
    title:
      "The relationship between athlete and equipment.",

    paragraphs: [
      "There is something deeply personal about the equipment we choose. The familiar weight of a cricket bat, the grip of a racket, the feel of a ball and the backpack that accompanies us into unfamiliar terrain.",

      "FIELDWORK is a sporting equipment concept built around that relationship. A place to discover equipment, understand its construction and explore the disciplines that bring people together.",

      "Our approach brings traditional sporting culture into a contemporary experience, placing materials, purpose and the pursuit itself at the centre of the conversation.",
    ],

    image: images.activities.match,

    imageAlt:
      "A football resting on a sporting field",

    secondaryImage: images.activities.training,

    secondaryImageAlt:
      "Equipment used for physical training",
  },

  closing: {
    title: "Built for the pursuit.",

    description:
      "Whatever your discipline, wherever your next journey takes you, discover equipment for the things you love doing.",

    image: images.outdoor.mountains,

    imageAlt:
      "Expansive mountain landscape",
  },
} as const;

export type MaterialId =
  | "willow"
  | "leather"
  | "textile"
  | "metal"
  | "rubber";

export interface MaterialStudy {
  id: MaterialId;

  name: string;

  title: string;

  description: string;

  properties: string[];

  applications: string[];

  background: string;

  accent: string;

  href: string;
}

export const materialStudies: MaterialStudy[] = [
  {
    id: "willow",

    name: "Willow",

    title:
      "Understanding the grain.",

    description:
      "Willow has long been associated with cricket bat construction. Its grain, density, moisture content and blade geometry contribute to the characteristics of the finished equipment.",

    properties: [
      "Natural grain structure",
      "Material density",
      "Blade geometry",
      "Weight distribution",
    ],

    applications: [
      "Cricket bats",
      "Blade construction",
    ],

    background: "#142820",

    accent: "#D9C7A4",

    href: "/engineering/cricket-bat/",
  },

  {
    id: "leather",

    name: "Leather",

    title:
      "Character through construction.",

    description:
      "Leather combines a distinctive surface with a construction process that can involve cutting, shaping and stitching. In traditional cricket balls, the leather cover and raised seam form an important part of the equipment.",

    properties: [
      "Surface texture",
      "Stitched construction",
      "Material flexibility",
      "Surface finish",
    ],

    applications: [
      "Cricket balls",
      "Sporting gloves",
      "Equipment accessories",
    ],

    background: "#501C29",

    accent: "#E0C5A2",

    href: "/engineering/cricket-ball/",
  },

  {
    id: "textile",

    name: "Technical textiles",

    title:
      "Structure within every thread.",

    description:
      "Technical textiles are used throughout sporting and outdoor equipment. Different fibres, weave structures and finishes can be selected to suit the intended balance of flexibility, durability and weight.",

    properties: [
      "Fibre structure",
      "Weave geometry",
      "Flexibility",
      "Material weight",
    ],

    applications: [
      "Equipment bags",
      "Sportswear",
      "Outdoor backpacks",
      "Camping equipment",
    ],

    background: "#283D43",

    accent: "#CADDE0",

    href: "/collections/expedition/",
  },

  {
    id: "metal",

    name: "Metal",

    title:
      "Strength through geometry.",

    description:
      "Metal components can provide structure, mass and rigidity. Their suitability depends on the alloy, dimensions, manufacturing process and intended application.",

    properties: [
      "Structural geometry",
      "Material strength",
      "Mass distribution",
      "Surface treatment",
    ],

    applications: [
      "Helmet grilles",
      "Training weights",
      "Outdoor accessories",
    ],

    background: "#252725",

    accent: "#D0D3CA",

    href: "/engineering/cricket-helmet/",
  },

  {
    id: "rubber",

    name: "Rubber",

    title:
      "Contact and control.",

    description:
      "Rubber and related elastomeric materials appear in grips, footwear and training equipment. Their composition and surface geometry influence flexibility, traction and the feel of contact.",

    properties: [
      "Surface pattern",
      "Elastic deformation",
      "Contact area",
      "Material hardness",
    ],

    applications: [
      "Equipment grips",
      "Sports footwear",
      "Training accessories",
    ],

    background: "#35392F",

    accent: "#D4D8C7",

    href: "/categories/fitness/",
  },
];

export const approachStages = [
  {
    id: "understand",

    title: "Understand the discipline.",

    description:
      "Every sport has its own movements, traditions and demands. Understanding the discipline is the starting point for exploring the equipment associated with it.",

    image: images.activities.match,

    imageAlt:
      "Sporting equipment on a playing field",

    href: "/categories/",

    linkLabel: "Explore sporting disciplines",
  },

  {
    id: "materials",

    title: "Understand the materials.",

    description:
      "From natural willow and stitched leather to technical fabrics and metal structures, the materials used in equipment shape its construction and intended function.",

    image: images.about.training,

    imageAlt:
      "Equipment in a training environment",

    href: "/engineering/",

    linkLabel: "Explore craftsmanship",
  },

  {
    id: "practice",

    title: "Respect the practice.",

    description:
      "The everyday process of learning, preparing and improving is as much a part of sport as competition itself. Discover equipment for the different stages of that journey.",

    image: images.activities.training,

    imageAlt:
      "Physical training equipment",

    href: "/collections/performance/",

    linkLabel: "Explore performance",
  },

  {
    id: "explore",

    title: "Keep exploring.",

    description:
      "Sport and movement extend beyond the boundaries of the playing field. The outdoors offers another way to discover new environments, develop skills and experience the pursuit.",

    image: images.outdoor.hiking,

    imageAlt:
      "Hikers exploring an outdoor landscape",

    href: "/collections/expedition/",

    linkLabel: "Explore expedition",
  },
] as const;