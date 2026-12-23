import type {
  AnatomyProduct,
} from "@/types/engineering";

const BASE = "/images/cricket/anatomy";

export const cricketBall: AnatomyProduct = {
  slug: "cricket-ball",

  name: "The cricket ball",

  heading: "Beneath the leather.",

  description:
    "Explore the individual materials that form a traditional cricket ball, from its stitched leather exterior to the core within.",

  completeImage: `${BASE}/ball-complete.png`,

  background: "#501C29",

  layers: [
    {
      id: "leather-left",
      name: "Leather exterior",
      image: `${BASE}/leather-left.png`,

      description:
        "Shaped leather forms the outer surface of a traditional cricket ball.",

      exploded: {
        xPercent: -95,
        yPercent: 0,
        rotation: -12,
        scale: 0.9,
      },

      zIndex: 5,
    },

    {
      id: "yarn",
      name: "Wound yarn",
      image: `${BASE}/yarn-layer.png`,

      description:
        "Layers of wound yarn surround the core and contribute to the ball's construction.",

      exploded: {
        xPercent: -42,
        yPercent: 0,
        rotation: 0,
        scale: 0.82,
      },

      zIndex: 4,
    },

    {
      id: "core",
      name: "Cork core",
      image: `${BASE}/cork-core.png`,

      description:
        "The central cork-based structure forms the inner foundation of a traditional ball.",

      exploded: {
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        scale: 0.65,
      },

      zIndex: 3,
    },

    {
      id: "seam",
      name: "Stitched seam",
      image: `${BASE}/seam.png`,

      description:
        "The stitching joins the leather sections and creates the characteristic raised seam.",

      exploded: {
        xPercent: 48,
        yPercent: 0,
        rotation: 8,
        scale: 0.72,
      },

      zIndex: 2,
    },

    {
      id: "leather-right",
      name: "Outer leather shell",
      image: `${BASE}/leather-right.png`,

      description:
        "The outer leather sections enclose the internal construction.",

      exploded: {
        xPercent: 100,
        yPercent: 0,
        rotation: 12,
        scale: 0.9,
      },

      zIndex: 1,
    },
  ],
};