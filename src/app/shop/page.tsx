import type { Metadata } from "next";

import ShopPage from
  "@/sections/shop/ShopPage";

export const metadata: Metadata = {
  title: "Shop Equipment",

  description:
    "Explore GAMEON's collection of sporting and outdoor equipment across cricket, football, basketball, tennis, badminton, fitness and outdoor adventure.",

  openGraph: {
    title: "Shop Equipment | GAMEON",

    description:
      "Discover equipment for the grounds, courts and landscapes that inspire movement.",
  },
};

export default function Page() {
  return <ShopPage />;
}