import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import ProductCard from
  "@/components/product/ProductCard";

import {
  getRelatedProducts,
} from "@/data/products";

import type { Product } from "@/types/product";

interface RelatedProductsProps {
  product: Product;
}

export default function RelatedProducts({
  product,
}: RelatedProductsProps) {
  const relatedProducts =
    getRelatedProducts(product, 4);

  if (!relatedProducts.length) {
    return null;
  }

  return (
    <section
      className="
        bg-white py-16
        md:py-24
      "
    >
      <Container>
        <div
          className="
            mb-10 flex flex-wrap
            items-end justify-between
            gap-6
          "
        >
          <div>
            <h2
              className="
                font-display
                text-[clamp(2.75rem,5vw,5rem)]
                leading-[1.08]
                tracking-[-0.03em]
                text-field-green
              "
            >
              Complete your equipment.
            </h2>

            <p
              className="
                mt-4 text-sm
                leading-relaxed
                text-field-muted
                md:text-base
              "
            >
              Discover more equipment
              for your sporting discipline.
            </p>
          </div>

          <Button
            href={`/categories/${product.category}/`}
            variant="outline"
          >
            Explore the category
          </Button>
        </div>

        <div
          className="
            grid grid-cols-2
            gap-x-5 gap-y-9
            md:gap-x-7
            lg:grid-cols-4
          "
        >
          {relatedProducts.map(
            (relatedProduct) => (
              <ProductCard
                key={relatedProduct.id}
                product={relatedProduct}
              />
            )
          )}
        </div>
      </Container>
    </section>
  );
}