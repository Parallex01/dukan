
"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import useEmblaCarousel from
  "embla-carousel-react";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Container from "@/components/ui/Container";

import CampaignImage from
  "@/components/shared/CampaignImage";

import { featuredEquipment } from "@/data/home";
import { isUnsplashImage } from "@/data/unsplash";
import { cn } from "@/lib/utils";

const currency = new Intl.NumberFormat(
  "en-IN",
  {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }
);

export default function FeaturedEquipment() {
  const [emblaRef, emblaApi] =
    useEmblaCarousel({
      align: "start",
      loop: false,
      dragFree: true,
      containScroll: "trimSnaps",
    });

  const [progress, setProgress] =
    useState(0);

  const [canScrollPrev, setCanScrollPrev] =
    useState(false);

  const [canScrollNext, setCanScrollNext] =
    useState(true);

  const updateCarousel = useCallback(() => {
    if (!emblaApi) return;

    setProgress(
      Math.max(
        0,
        Math.min(
          1,
          emblaApi.scrollProgress()
        )
      )
    );

    setCanScrollPrev(
      emblaApi.canScrollPrev()
    );

    setCanScrollNext(
      emblaApi.canScrollNext()
    );
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    updateCarousel();

    emblaApi.on("scroll", updateCarousel);
    emblaApi.on("select", updateCarousel);
    emblaApi.on("reInit", updateCarousel);

    return () => {
      emblaApi.off("scroll", updateCarousel);
      emblaApi.off("select", updateCarousel);
      emblaApi.off("reInit", updateCarousel);
    };
  }, [emblaApi, updateCarousel]);

  const controlClass = `
    flex
    size-12
    items-center
    justify-center
    border
    border-field-border
    text-field-green
    transition-colors
    duration-300
    hover:border-field-green
    hover:bg-field-green
    hover:text-white
    disabled:pointer-events-none
    disabled:opacity-30
  `;

  return (
    <section
      className="
        overflow-hidden
        bg-white
        pb-20
        text-field-green
        md:pb-28
        xl:pb-32
      "
    >
      <Container>
        <div
          className="
            flex
            flex-wrap
            items-end
            justify-between
            gap-6
            border-t
            border-field-border
            pt-16
          "
        >
          <div>
            <h2
              className="
                font-display
                text-[clamp(2.75rem,5vw,5.5rem)]
                leading-tight
                tracking-[-0.035em]
              "
            >
              Selected equipment.
            </h2>

            <p
              className="
                mt-3
                text-[15px]
                leading-relaxed
                text-field-muted
              "
            >
              Explore a selection from across
              the FIELDWORK catalogue.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous equipment"
              disabled={!canScrollPrev}
              onClick={() =>
                emblaApi?.scrollPrev()
              }
              className={controlClass}
            >
              <ChevronLeft
                size={23}
                strokeWidth={1.4}
              />
            </button>

            <button
              type="button"
              aria-label="Next equipment"
              disabled={!canScrollNext}
              onClick={() =>
                emblaApi?.scrollNext()
              }
              className={controlClass}
            >
              <ChevronRight
                size={23}
                strokeWidth={1.4}
              />
            </button>
          </div>
        </div>

        {/* Draggable catalogue */}

        <div
          ref={emblaRef}
          className="
            mt-10
            cursor-grab
            overflow-hidden
            active:cursor-grabbing
          "
        >
          <div
            className="
              -ml-4
              flex
              touch-pan-y
              md:-ml-6
            "
          >
            {featuredEquipment.map((product) => {
              const isRemoteImage =
                isUnsplashImage(product.image);

              return (
                <article
                  key={product.id}
                  className="
                    min-w-0
                    flex-[0_0_72%]
                    pl-4
                    sm:flex-[0_0_45%]
                    md:pl-6
                    lg:flex-[0_0_31%]
                    xl:flex-[0_0_25%]
                  "
                >
                  <Link
                    href={product.href}
                    className="group block"
                  >
                    {/* Product photograph */}

                    <CampaignImage
                      src={product.image}
                      alt={product.name}
                      background="#F1F3F0"
                      className="
                        relative
                        aspect-[4/5]
                        w-full
                        overflow-hidden
                      "
                      fit={
                        isRemoteImage
                          ? "cover"
                          : "contain"
                      }
                      imageClassName={cn(
                        `
                          h-full
                          w-full
                          object-center
                          transition-transform
                          duration-700
                          ease-luxury
                          group-hover:scale-[1.07]
                        `,
                        isRemoteImage
                          ? "p-0"
                          : "p-7"
                      )}
                      sizes="
                        (max-width: 639px) 72vw,
                        (max-width: 1023px) 45vw,
                        25vw
                      "
                    />

                    {/* Product information */}

                    <div className="pt-5">
                      <p
                        className="
                          font-interface
                          text-sm
                          text-field-muted
                        "
                      >
                        {product.category}
                      </p>

                      <h3
                        className="
                          mt-2
                          font-interface
                          text-xl
                          font-medium
                          leading-tight
                          transition-colors
                          group-hover:text-field-burgundy
                        "
                      >
                        {product.name}
                      </h3>

                      <p
                        className="
                          mt-2
                          text-sm
                          leading-relaxed
                          text-field-muted
                        "
                      >
                        {product.description}
                      </p>

                      <p
                        className="
                          mt-4
                          font-interface
                          text-lg
                        "
                      >
                        {currency.format(product.price)}
                      </p>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>

        {/* Carousel progress */}

        <div
          className="
            mt-10
            flex
            items-center
            justify-between
            gap-8
          "
        >
          <div
            aria-hidden="true"
            className="
              relative
              h-[2px]
              max-w-[450px]
              flex-1
              overflow-hidden
              bg-field-border
            "
          >
            <div
              className="
                absolute
                inset-y-0
                left-0
                w-1/4
                bg-field-green
              "
              style={{
                transform: `
                  translateX(${progress * 300}%)
                `,
              }}
            />
          </div>

          <Link
            href="/shop/"
            className="
              shrink-0
              border-b
              border-field-green
              pb-1
              font-interface
              text-base
              hover:text-field-burgundy
            "
          >
            View all equipment
          </Link>
        </div>
      </Container>
    </section>
  );
}
