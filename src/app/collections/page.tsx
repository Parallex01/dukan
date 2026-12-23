import type { Metadata } from "next";

import CollectionsPage from
  "@/sections/collection/CollectionsPage";

export const metadata: Metadata = {
  title: "Collections",

  description:
    "Explore the Heritage, Performance and Expedition collections from FIELDWORK. Equipment for sporting tradition, training and outdoor adventure.",
};

export default function Page() {
  return <CollectionsPage />;
}