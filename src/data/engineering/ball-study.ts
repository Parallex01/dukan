export type BallPartId =
  | "leather"
  | "seam"
  | "yarn"
  | "core";

export type BallView =
  | "front"
  | "side";

export interface BallPart {
  id: BallPartId;
  name: string;
  material: string;
  description: string;
}

export const ballParts: BallPart[] = [
  {
    id: "leather",

    name: "The leather casing",

    material: "Shaped leather panels",

    description:
      "The outer surface of a traditional cricket ball is formed from shaped leather panels. The leather provides the characteristic surface, appearance and feel of the ball.",
  },

  {
    id: "seam",

    name: "The raised seam",

    material: "Stitching thread",

    description:
      "Rows of stitching join the leather panels to form a raised seam. Its construction influences the surface characteristics and handling of the ball.",
  },

  {
    id: "yarn",

    name: "The wound fibre",

    material: "Wound yarn",

    description:
      "In many traditional cricket balls, layers of tightly wound fibre surround the central core, forming part of the internal construction.",
  },

  {
    id: "core",

    name: "The central core",

    material: "Cork-based material",

    description:
      "A cork-based core is common in traditional cricket ball construction. Its composition and surrounding layers vary between manufacturers and ball designs.",
  },
];