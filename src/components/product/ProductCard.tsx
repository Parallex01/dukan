
import Link from "next/link";

import ProductPrice from "./ProductPrice";
import WishlistButton from "./WishlistButton";

import CampaignImage from
  "@/components/shared/CampaignImage";

import { isUnsplashImage } from "@/data/unsplash";
import { cn } from "@/lib/utils";

import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const image = product.images[0] ?? "";

  const isRemoteImage = isUnsplashImage(image);

  return (
    <article className="group min-w-0">
      {/* Product image */}

      <div
        className="
          relative isolate
          aspect-[4/5]
          overflow-hidden
          bg-field-silver
        "
      >
        <Link
          href={`/products/${product.slug}/`}
          aria-label={`Discover ${product.name}`}
          className="absolute inset-0"
        >
          {product.imageReady && image ? (
            <CampaignImage
              src={image}
              alt={product.name}
              background="transparent"
              fit={
                isRemoteImage
                  ? "cover"
                  : "contain"
              }
              sizes="
                (max-width: 640px) 50vw,
                (max-width: 1024px) 33vw,
                25vw
              "
              className="h-full w-full"
              imageClassName={cn(
                `
                  object-center
                  transition-transform
                  duration-700
                  group-hover:scale-105
                  motion-reduce:transform-none
                `,
                isRemoteImage
                  ? "p-0"
                  : "p-5 sm:p-8 lg:p-12"
              )}
            />
          ) : (
            <div
              className="
                absolute inset-0
                flex items-center
                justify-center p-5
                text-center
              "
            >
              <span
                className="
                  max-w-[200px]
                  font-display text-xl
                  text-field-muted
                  md:text-2xl
                "
              >
                {product.name}
              </span>
            </div>
          )}

          {/* Product discovery hover */}

          <div
            className="
              absolute inset-x-0 bottom-0
              translate-y-full
              bg-field-green px-4 py-4
              text-center font-interface
              text-sm text-white
              transition-transform
              duration-300
              group-hover:translate-y-0
              group-focus-within:translate-y-0
              motion-reduce:transition-none
            "
          >
            Discover product
          </div>
        </Link>

        {/* Wishlist button */}

        <div
          className="
            absolute right-3 top-3
            z-10
          "
        >
          <WishlistButton
            productId={product.id}
            className="
              h-10 w-10
              border-field-border
              [&_svg]:h-[19px]
              [&_svg]:w-[19px]
            "
          />
        </div>
      </div>

      {/* Product information */}

      <Link
        href={`/products/${product.slug}/`}
        className="mt-4 block"
      >
        <h3
          className="
            font-interface
            text-base font-medium
            leading-snug
            text-field-green
            md:text-lg
          "
        >
          {product.name}
        </h3>

        <p
          className="
            mt-2 line-clamp-2
            text-xs leading-relaxed
            text-field-muted
            md:text-sm
          "
        >
          {product.shortDescription}
        </p>

        <div className="mt-3">
          <ProductPrice
            price={product.price}
            originalPrice={
              product.originalPrice
            }
          />
        </div>
      </Link>
    </article>
  );
}
