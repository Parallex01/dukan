import type { Metadata } from "next";

import WishlistPage from
  "@/sections/wishlist/WishlistPage";

export const metadata: Metadata = {
  title: "Wishlist",

  description:
    "Discover and revisit your favourite FIELDWORK sporting and outdoor equipment.",

  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  return <WishlistPage />;
}