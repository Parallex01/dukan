import type { Metadata } from "next";

import AboutPage from
  "@/sections/about/AboutPage";

import { aboutContent } from "@/data/about";

export const metadata: Metadata = {
  title: "Our Story",

  description:
    "Discover the philosophy behind FIELDWORK, our approach to sporting culture, materials, craftsmanship and outdoor exploration.",

  openGraph: {
    title: "Our Story | FIELDWORK",

    description:
      "For the love of the game. Discover the thinking behind FIELDWORK.",

    ...(aboutContent.hero.image
      ? {
          images: [
            {
              url: aboutContent.hero.image,

              alt: aboutContent.hero.imageAlt,
            },
          ],
        }
      : {}),
  },
};

export default function Page() {
  return <AboutPage />;
}