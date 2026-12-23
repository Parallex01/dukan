import type { Metadata } from "next";

import CartPage from "@/sections/cart/CartPage";

export const metadata: Metadata = {
  title: "Shopping Bag",

  description:
    "Review your selected FIELDWORK sporting and outdoor equipment.",

  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  return <CartPage />;
}