export type ExhibitionId =
  | "ball"
  | "bat"
  | "helmet";

export interface ExhibitionItem {
  id: ExhibitionId;
  name: string;
  title: string;
  description: string;
  material: string;
  href: string;
  background: string;
  surface: string;
  components: string[];
}

export const exhibitionItems: ExhibitionItem[] = [
  {
    id: "ball",
    name: "Cricket ball",
    title: "Beneath the leather.",
    description:
      "Discover the construction hidden beneath the stitched exterior, from the leather casing to the wound yarn and central cork core.",
    material: "Leather, yarn and cork",
    href: "/engineering/cricket-ball/",
    background: "#501C29",
    surface: "#38121C",
    components: [
      "Leather casing",
      "Stitched seam",
      "Wound yarn",
      "Cork core",
    ],
  },
  {
    id: "bat",
    name: "Cricket bat",
    title: "Shaped from willow.",
    description:
      "Examine the natural grain, blade profile, handle assembly and geometry that define the construction of a cricket bat.",
    material: "Willow, cane and rubber",
    href: "/engineering/cricket-bat/",
    background: "#142820",
    surface: "#0C1B14",
    components: [
      "Willow blade",
      "Cane handle",
      "Blade geometry",
      "Rubber grip",
    ],
  },
  {
    id: "helmet",
    name: "Cricket helmet",
    title: "Engineered for protection.",
    description:
      "Explore the relationship between the outer shell, internal padding, face grille and retention system.",
    material: "Composite, foam and metal",
    href: "/engineering/cricket-helmet/",
    background: "#171917",
    surface: "#101410",
    components: [
      "Outer shell",
      "Internal padding",
      "Face grille",
      "Retention system",
    ],
  },
];