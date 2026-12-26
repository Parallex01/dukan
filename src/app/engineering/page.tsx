import type { Metadata } from "next";

import EngineeringPage from
  "@/sections/engineering/EngineeringPage";

export const metadata: Metadata = {
  title: "Craftsmanship",

  description:
    "Discover the materials, geometry and construction behind sporting equipment through GAMEON's interactive engineering studios.",

  openGraph: {
    title: "Craftsmanship | GAMEON",

    description:
      "Explore the construction of cricket balls, bats and helmets through interactive technical illustrations.",
  },
};

export default function Page() {
  return <EngineeringPage />;
}