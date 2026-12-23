import ProductOverview from "./ProductOverview";
import ProductEngineering from "./ProductEngineering";
import RelatedProducts from "./RelatedProducts";

import type { Product } from "@/types/product";

interface ProductPageProps {
  product: Product;
}

export default function ProductPage({
  product,
}: ProductPageProps) {
  return (
    <main
      id="main-content"
      className="
        min-w-0 bg-white
      "
    >
      <ProductOverview
        product={product}
      />

      <ProductEngineering
        product={product}
      />

      <RelatedProducts
        product={product}
      />
    </main>
  );
}