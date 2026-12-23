"use client";

import { useRef } from "react";

import Link from "next/link";

import gsap from "gsap";

import { useGSAP } from "@gsap/react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import CampaignImage from
  "@/components/shared/CampaignImage";

import type {
  Collection,
} from "@/types/collection";

gsap.registerPlugin(useGSAP);

interface CollectionHeroProps {
  collection: Collection;

  productCount: number;
}

export default function CollectionHero({
  collection,
  productCount,
}: CollectionHeroProps) {
  const rootRef =
    useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      const timeline = gsap.timeline();

      timeline.fromTo(
        "[data-hero-title]",
        {
          yPercent: 110,
        },
        {
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
        }
      );

      timeline.fromTo(
        "[data-hero-copy]",
        {
          y: 15,
          clipPath:
            "inset(0 0 100% 0)",
        },
        {
          y: 0,
          clipPath:
            "inset(0 0 0% 0)",
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
        },
        0.3
      );

      timeline.fromTo(
        "[data-hero-image]",
        {
          scale: 1.08,
        },
        {
          scale: 1,
          duration: 1.7,
          ease: "power3.out",
        },
        0
      );

      const lines =
        rootRef.current?.querySelectorAll<
          SVGGeometryElement
        >("[data-hero-drawing]");

      lines?.forEach((line, index) => {
        const length =
          line.getTotalLength();

        gsap.fromTo(
          line,
          {
            strokeDasharray: length,
            strokeDashoffset: length,
          },
          {
            strokeDashoffset: 0,
            duration: 1.2,
            delay: index * 0.1,
            ease: "power2.inOut",
          }
        );
      });
    },
    {
      scope: rootRef,
    }
  );

  return (
    <section
      ref={rootRef}
      className="
        relative isolate
        overflow-hidden text-white
      "
      style={{
        backgroundColor:
          collection.background,
      }}
    >
      {/* Photography */}

      {collection.imageReady && (
        <>
          <div
            data-hero-image
            className="
              absolute inset-0
              -z-20
            "
          >
            <CampaignImage
              src={collection.image}
              alt={collection.imageAlt}
              background={
                collection.background
              }
              priority
              sizes="100vw"
              className="h-full w-full"
              imageClassName="
                object-[center_55%]
              "
            />
          </div>

          <div
            className="
              absolute inset-0
              -z-10 bg-black/45
              lg:bg-linear-to-r
              lg:from-black/85
              lg:via-black/45
              lg:to-black/10
            "
          />
        </>
      )}

      <Container>
        {/* Breadcrumb */}

        <nav
          aria-label="Breadcrumb"
          className="
            relative z-10 flex
            flex-wrap items-center
            gap-x-3 gap-y-2
            border-b border-white/20
            py-6 font-interface
            text-sm text-white/70
          "
        >
          <Link
            href="/"
            className="hover:text-white"
          >
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href="/collections/"
            className="hover:text-white"
          >
            Collections
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="text-white"
          >
            {collection.name}
          </span>
        </nav>

        <div
          className="
            relative grid
            min-h-[480px]
            items-center gap-8
            py-14 md:min-h-[540px]
            md:py-20
            lg:grid-cols-2
            lg:gap-12
          "
        >
          <div
            className="
              relative z-10
              max-w-[760px]
            "
          >
            <p
              data-hero-copy
              className="
                mb-5 font-interface
                text-base md:text-lg
              "
              style={{
                color: collection.accent,
              }}
            >
              {collection.name}
            </p>

            <div className="overflow-hidden">
              <h1
                data-hero-title
                className="
                  font-display
                  text-[clamp(3.5rem,6.5vw,7rem)]
                  leading-[1.03]
                  tracking-[-0.04em]
                "
              >
                {collection.headline}
              </h1>
            </div>

            <p
              data-hero-copy
              className="
                mt-7 max-w-[560px]
                text-sm leading-[1.9]
                text-white/80
                md:text-base
              "
            >
              {collection.description}
            </p>

            <div
              data-hero-copy
              className="
                mt-8 flex flex-wrap
                items-center gap-4
              "
            >
              <Button
                href="#collection-equipment"
                variant="secondary"
                size="lg"
              >
                Explore equipment
              </Button>

              <Button
                href="/collections/"
                variant="light-outline"
                size="lg"
              >
                All collections
              </Button>
            </div>
          </div>

          {/* Heritage procedural illustration */}

          {!collection.imageReady && (
            <div
              className="
                relative
                h-[clamp(240px,35vw,440px)]
                min-w-0
              "
            >
              <svg
                viewBox="0 0 640 480"
                className="h-full w-full"
                aria-hidden="true"
              >
                <g
                  stroke={collection.accent}
                  strokeWidth="0.6"
                  opacity="0.15"
                >
                  {Array.from(
                    { length: 17 },
                    (_, index) => (
                      <path
                        key={`v-${index}`}
                        d={`M${index * 40} 0V480`}
                      />
                    )
                  )}

                  {Array.from(
                    { length: 13 },
                    (_, index) => (
                      <path
                        key={`h-${index}`}
                        d={`M0 ${index * 40}H640`}
                      />
                    )
                  )}
                </g>

                <g
                  fill="none"
                  stroke={collection.accent}
                  strokeWidth="1.6"
                >
                  {collection.slug ===
                  "heritage" ? (
                    <>
                      <g
                        transform="
                          rotate(25 270 240)
                        "
                      >
                        <path
                          data-hero-drawing
                          d="
                            M252 25
                            H288
                            V150
                            L330 195
                            V430
                            Q270 445 210 430
                            V195
                            L252 150
                            Z
                          "
                        />

                        <path
                          data-hero-drawing
                          d="
                            M252 150H288
                            M210 195H330
                          "
                        />

                        {Array.from(
                          { length: 10 },
                          (_, index) => (
                            <path
                              data-hero-drawing
                              key={index}
                              d={`
                                M${220 + index * 11} 205
                                Q${217 + index * 11} 315
                                ${220 + index * 11} 425
                              `}
                              opacity="0.45"
                            />
                          )
                        )}
                      </g>

                      <circle
                        data-hero-drawing
                        cx="470"
                        cy="325"
                        r="95"
                      />

                      <g
                        transform="
                          rotate(-30 470 325)
                        "
                      >
                        <path
                          data-hero-drawing
                          d="
                            M460 231
                            Q495 325 460 419
                            M470 230
                            Q505 325 470 420
                          "
                        />

                        {Array.from(
                          { length: 32 },
                          (_, index) => {
                            const x =
                              460 +
                              17.5 *
                                Math.sin(
                                  (index / 31) *
                                    Math.PI
                                );

                            const y =
                              235 +
                              index * 5.8;

                            return (
                              <path
                                data-hero-drawing
                                key={index}
                                d={`M${x} ${y}l10 0`}
                              />
                            );
                          }
                        )}
                      </g>
                    </>
                  ) : (
                    <>
                      <circle
                        data-hero-drawing
                        cx="320"
                        cy="240"
                        r="165"
                      />

                      <circle
                        data-hero-drawing
                        cx="320"
                        cy="240"
                        r="125"
                      />

                      <path
                        data-hero-drawing
                        d="
                          M110 350
                          L230 150
                          L310 270
                          L420 95
                          L550 350
                          Z
                        "
                      />
                    </>
                  )}
                </g>

                <g
                  stroke={collection.accent}
                  strokeWidth="0.8"
                  opacity="0.4"
                >
                  <path
                    d="
                      M320 10V470
                      M10 240H630
                    "
                    strokeDasharray="5 7"
                  />
                </g>
              </svg>
            </div>
          )}
        </div>

        {/* Collection information */}

        <div
          className="
            grid grid-cols-2
            border-t border-white/20
            md:grid-cols-3
          "
        >
          <div
            className="
              border-r border-white/20
              py-5 pr-5 md:py-7
            "
          >
            <p
              className="
                font-display text-3xl
                md:text-4xl
              "
            >
              {productCount}
            </p>

            <p
              className="
                mt-1 font-interface
                text-sm text-white/65
              "
            >
              Products
            </p>
          </div>

          <div
            className="
              py-5 pl-6 md:py-7
              md:border-r
              md:border-white/20
            "
          >
            <p
              className="
                font-display text-3xl
                md:text-4xl
              "
            >
              {collection.categories.length}
            </p>

            <p
              className="
                mt-1 font-interface
                text-sm text-white/65
              "
            >
              Sporting disciplines
            </p>
          </div>

          <div
            className="
              col-span-2
              border-t border-white/20
              py-5 md:col-span-1
              md:border-t-0 md:py-7
              md:pl-6
            "
          >
            <p
              className="
                font-display text-3xl
                md:text-4xl
              "
            >
              FIELDWORK
            </p>

            <p
              className="
                mt-1 font-interface
                text-sm text-white/65
              "
            >
              Built for the pursuit.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}