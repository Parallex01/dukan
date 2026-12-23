import type { Metadata } from "next";

import ShopPage from
  "@/sections/shop/ShopPage";

export const metadata: Metadata = {
  title: "Shop Equipment",

  description:
    "Explore FIELDWORK's collection of sporting and outdoor equipment across cricket, football, basketball, tennis, badminton, fitness and outdoor adventure.",

  openGraph: {
    title: "Shop Equipment | FIELDWORK",

    description:
      "Discover equipment for the grounds, courts and landscapes that inspire movement.",
  },
};

export default function Page() {
  return <ShopPage />;
}