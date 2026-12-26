import type { Metadata } from "next";

import HomePage from
  "@/sections/home/HomePage";

export const metadata: Metadata = {
  title: "GAMEON | Built for the pursuit",

  description:
    "Discover sporting equipment, outdoor essentials, curated collections and interactive craftsmanship experiences at GAMEON.",

  openGraph: {
    title: "GAMEON | Built for the pursuit",

    description:
      "Equipment for sport, training and outdoor pursuits.",

    type: "website",
  },
};

export default function Page() {
  return <HomePage />;
}