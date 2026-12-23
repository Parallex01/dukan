import Link from "next/link";

import Container from "@/components/ui/Container";

import ProductGallery from
  "@/components/product/ProductGallery";

import ProductDetails from "./ProductDetails";

import {
  getCategoryBySlug,
} from "@/data/categories";

import type { Product } from "@/types/product";

interface ProductOverviewProps {
  product: Product;
}

export default function ProductOverview({
  product,
}: ProductOverviewProps) {
  const category = getCategoryBySlug(
    product.category
  );

  return (
    <section className="bg-white">
      <Container>
        <nav
          aria-label="Breadcrumb"
          className="
            flex flex-wrap
            items-center gap-x-3 gap-y-2
            border-b border-field-border
            py-6 font-interface text-sm
            text-field-muted
          "
        >
          <Link
            href="/"
            className="hover:text-field-green"
          >
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href="/shop/"
            className="hover:text-field-green"
          >
            Shop
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href={`/categories/${product.category}/`}
            className="hover:text-field-green"
          >
            {category?.name ??
              product.category}
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="text-field-green"
          >
            {product.name}
          </span>
        </nav>

        <div
          className="
            grid items-start
            gap-10 py-8
            md:py-12
            lg:grid-cols-[1.08fr_0.92fr]
            lg:gap-12
            xl:gap-20 xl:py-16
          "
        >
          <div
            className="
              min-w-0
              lg:sticky
              lg:top-[155px]
            "
          >
            <ProductGallery
              product={product}
            />
          </div>

          <ProductDetails
            product={product}
          />
        </div>
      </Container>
    </section>
  );
}