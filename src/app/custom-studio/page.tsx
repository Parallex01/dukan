import type { Metadata } from "next";

import CustomStudioPage from
  "@/sections/custom-studio/CustomStudioPage";

export const metadata: Metadata = {
  title: "Custom Studio",

  description:
    "Configure GAMEON sporting equipment with interactive dimensions, material selection and personal specifications.",
};

export default function Page() {
  return <CustomStudioPage />;
}