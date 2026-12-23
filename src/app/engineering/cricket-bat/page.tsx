import type { Metadata } from "next";

import BatEngineeringPage from
  "@/sections/engineering/bat/BatEngineeringPage";

export const metadata: Metadata = {
  title: "Cricket Bat Engineering Studio",

  description:
    "Explore cricket bat construction, willow blade geometry and traditional materials through an interactive technical illustration.",
};

export default function Page() {
  return <BatEngineeringPage />;
}