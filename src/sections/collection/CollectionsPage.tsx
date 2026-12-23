"use client";

import {
  useRef,
  useState,
} from "react";

import Link from "next/link";

import gsap from "gsap";

import { useGSAP } from "@gsap/react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import CampaignImage from
  "@/components/shared/CampaignImage";

import {
  collections,
  getCollectionProducts,
} from "@/data/collections";

import type {
  Collection,
} from "@/types/collection";

import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

function CollectionDrawing({
  collection,
}: {
  collection: Collection;
}) {
  return (
    <svg
      viewBox="0 0 760 480"
      className="h-full w-full"
      aria-hidden="true"
    >
      {/* Technical grid */}

      <g
        stroke={collection.accent}
        strokeWidth="0.6"
        opacity="0.15"
      >
        {Array.from(
          { length: 20 },
          (_, index) => (
            <path
              key={`vertical-${index}`}
              d={`M${index * 40} 0V480`}
            />
          )
        )}

        {Array.from(
          { length: 13 },
          (_, index) => (
            <path
              key={`horizontal-${index}`}
              d={`M0 ${index * 40}H760`}
            />
          )
        )}
      </g>

      <g
        fill="none"
        stroke={collection.accent}
        strokeWidth="1.7"
        strokeLinejoin="round"
      >
        {collection.slug === "heritage" ? (
          <>
            {/* Cricket bat */}

            <g transform="rotate(27 330 240)">
              <path
                data-collection-line
                d="
                  M312 40
                  H344
                  V160
                  L390 205
                  V420
                  Q328 435 266 420
                  V205
                  L312 160
                  Z
                "
              />

              <path
                data-collection-line
                d="
                  M312 160H344
                  M266 205H390
                "
              />

              {Array.from(
                { length: 11 },
                (_, index) => (
                  <path
                    data-collection-line
                    key={index}
                    d={`
                      M${276 + index * 10} 215
                      Q${272 + index * 10} 320
                      ${276 + index * 10} 415
                    `}
                    opacity="0.45"
                  />
                )
              )}

              {Array.from(
                { length: 20 },
                (_, index) => (
                  <path
                    data-collection-line
                    key={`grip-${index}`}
                    d={`
                      M312 ${45 + index * 5.5}
                      L344 ${51 + index * 5.5}
                    `}
                    opacity="0.65"
                  />
                )
              )}
            </g>

            {/* Cricket ball */}

            <circle
              data-collection-line
              cx="565"
              cy="315"
              r="82"
            />

            <g
              transform="rotate(-30 565 315)"
            >
              <path
                data-collection-line
                d="
                  M555 234
                  Q585 315 555 396
                  M565 233
                  Q595 315 565 397
                "
              />

              {Array.from(
                { length: 29 },
                (_, index) => {
                  const y =
                    238 + index * 5.5;

                  const x =
                    555 +
                    15 *
                      Math.sin(
                        (index / 28) *
                          Math.PI
                      );

                  return (
                    <path
                      data-collection-line
                      key={`stitch-${index}`}
                      d={`M${x} ${y}l10 0`}
                    />
                  );
                }
              )}
            </g>
          </>
        ) : collection.slug ===
          "performance" ? (
          <>
            {/* Training equipment */}

            <g
              transform="rotate(-25 380 240)"
            >
              <rect
                data-collection-line
                x="250"
                y="215"
                width="260"
                height="50"
              />

              <rect
                data-collection-line
                x="200"
                y="140"
                width="60"
                height="200"
                rx="5"
              />

              <rect
                data-collection-line
                x="160"
                y="170"
                width="40"
                height="140"
                rx="4"
              />

              <rect
                data-collection-line
                x="500"
                y="140"
                width="60"
                height="200"
                rx="5"
              />

              <rect
                data-collection-line
                x="560"
                y="170"
                width="40"
                height="140"
                rx="4"
              />

              {Array.from(
                { length: 18 },
                (_, index) => (
                  <path
                    data-collection-line
                    key={index}
                    d={`
                      M${265 + index * 13} 215
                      l-15 50
                    `}
                    opacity="0.4"
                  />
                )
              )}
            </g>

            <circle
              data-collection-line
              cx="380"
              cy="240"
              r="190"
              strokeDasharray="5 8"
              opacity="0.4"
            />
          </>
        ) : (
          <>
            {/* Mountain terrain */}

            {Array.from(
              { length: 12 },
              (_, index) => (
                <path
                  data-collection-line
                  key={index}
                  d={`
                    M40 ${260 + index * 13}
                    C140 ${90 + index * 13},
                    190 ${310 + index * 13},
                    290 ${180 + index * 13}
                    S450 ${50 + index * 13},
                    530 ${180 + index * 13}
                    S660 ${220 + index * 13},
                    720 ${140 + index * 13}
                  `}
                  opacity={
                    0.35 + index * 0.045
                  }
                />
              )
            )}

            <path
              data-collection-line
              d="
                M100 390
                L185 335
                L280 365
                L355 245
                L440 280
                L560 150
                L650 110
              "
              strokeWidth="2.5"
              strokeDasharray="7 7"
            />

            <circle
              cx="100"
              cy="390"
              r="6"
              fill={collection.accent}
            />

            <circle
              cx="650"
              cy="110"
              r="6"
              fill={collection.accent}
            />
          </>
        )}
      </g>

      <g
        stroke={collection.accent}
        opacity="0.5"
        strokeWidth="0.8"
        fill="none"
      >
        <path
          d="
            M40 440H720
            M40 430V450
            M720 430V450
          "
        />

        <path
          d="M380 20V460M20 240H740"
          strokeDasharray="4 7"
        />
      </g>

      <text
        x="40"
        y="30"
        fill={collection.accent}
        fontSize="11"
        fontFamily="monospace"
        letterSpacing="2"
      >
        FIELDWORK COLLECTION STUDY
      </text>

      <text
        x="720"
        y="466"
        fill={collection.accent}
        fontSize="10"
        fontFamily="monospace"
        textAnchor="end"
      >
        CONCEPT ILLUSTRATION
      </text>
    </svg>
  );
}

export default function CollectionsPage() {
  const rootRef =
    useRef<HTMLElement>(null);

  const [selectedSlug, setSelectedSlug] =
    useState(collections[0].slug);

  const activeCollection =
    collections.find(
      (collection) =>
        collection.slug === selectedSlug
    ) ?? collections[0];

  const productCount =
    getCollectionProducts(
      activeCollection
    ).length;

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
        "[data-collection-copy]",
        {
          y: 18,
          clipPath:
            "inset(0 0 100% 0)",
        },
        {
          y: 0,
          clipPath:
            "inset(0 0 0% 0)",
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
        }
      );

      timeline.fromTo(
        "[data-collection-photo]",
        {
          scale: 1.07,
          clipPath:
            "inset(0 100% 0 0)",
        },
        {
          scale: 1,
          clipPath:
            "inset(0 0% 0 0)",
          duration: 0.85,
          ease: "power3.inOut",
        },
        0
      );

      const lines =
        rootRef.current?.querySelectorAll<
          SVGGeometryElement
        >("[data-collection-line]");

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
            duration: 0.8,
            delay: index * 0.025,
            ease: "power2.inOut",

            onComplete: () => {
              gsap.set(line, {
                clearProps:
                  "strokeDasharray,strokeDashoffset",
              });
            },
          }
        );
      });
    },
    {
      scope: rootRef,

      dependencies: [
        activeCollection.slug,
      ],

      revertOnUpdate: true,
    }
  );

  return (
    <main
      ref={rootRef}
      id="main-content"
      className="min-w-0 bg-white"
    >
      {/* Page introduction */}

      <section>
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="
              flex items-center gap-3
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

            <span
              aria-current="page"
              className="text-field-green"
            >
              Collections
            </span>
          </nav>

          <div
            className="
              grid items-end gap-7
              py-12 md:py-16
              lg:grid-cols-[1.2fr_0.8fr]
              lg:gap-20
            "
          >
            <h1
              className="
                max-w-[850px]
                font-display
                text-[clamp(3.5rem,7vw,7rem)]
                leading-[1.02]
                tracking-[-0.04em]
                text-field-green
              "
            >
              Equipment with purpose.
            </h1>

            <p
              className="
                max-w-[450px]
                text-sm leading-[1.9]
                text-field-muted
                md:text-base
                lg:pb-3
              "
            >
              Discover three collections shaped
              by the traditions of sport,
              the discipline of practice and
              the experience of being outdoors.
            </p>
          </div>
        </Container>
      </section>

      {/* Interactive exhibition */}

      <section
        className="
          overflow-hidden text-white
          transition-colors duration-700
        "
        style={{
          backgroundColor:
            activeCollection.background,
        }}
      >
        <Container>
          <div
            className="
              grid min-w-0
              lg:grid-cols-[280px_minmax(0,1fr)]
              xl:grid-cols-[340px_minmax(0,1fr)]
            "
          >
            {/* Collection selector */}

            <div
              className="
                min-w-0 border-b
                border-white/15
                lg:border-b-0 lg:border-r
                lg:py-12 lg:pr-10
              "
            >
              <div
                className="
                  flex overflow-x-auto
                  lg:flex-col
                  [scrollbar-width:none]
                  [&::-webkit-scrollbar]:hidden
                "
              >
                {collections.map(
                  (collection) => {
                    const active =
                      collection.slug ===
                      activeCollection.slug;

                    return (
                      <button
                        key={collection.id}
                        type="button"
                        aria-pressed={active}
                        onMouseEnter={() =>
                          setSelectedSlug(
                            collection.slug
                          )
                        }
                        onFocus={() =>
                          setSelectedSlug(
                            collection.slug
                          )
                        }
                        onClick={() =>
                          setSelectedSlug(
                            collection.slug
                          )
                        }
                        className={cn(
                          "group relative min-w-[145px] shrink-0 border-white/15 px-4 py-6 text-left transition-colors lg:min-w-0 lg:border-b lg:px-0 lg:py-9",
                          active
                            ? "text-white"
                            : "text-white/45 hover:text-white"
                        )}
                      >
                        <span
                          className="
                            block font-display
                            text-2xl md:text-3xl
                            lg:text-[2.4rem]
                          "
                        >
                          {collection.slug ===
                          "heritage"
                            ? "Heritage"
                            : collection.slug ===
                              "performance"
                              ? "Performance"
                              : "Expedition"}
                        </span>

                        <span
                          className="
                            mt-2 block
                            font-interface
                            text-xs
                          "
                        >
                          {
                            getCollectionProducts(
                              collection
                            ).length
                          }{" "}
                          products
                        </span>

                        <span
                          className={cn(
                            "absolute inset-x-0 bottom-0 h-px origin-left transition-transform duration-500",
                            active
                              ? "scale-x-100"
                              : "scale-x-0"
                          )}
                          style={{
                            backgroundColor:
                              activeCollection.accent,
                          }}
                        />
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Exhibition visual */}

            <div
              className="
                min-w-0 py-6
                md:py-10
                lg:pl-12 lg:py-12
                xl:pl-16
              "
            >
              <div
                className="
                  relative isolate
                  h-[clamp(260px,39vw,510px)]
                  overflow-hidden
                  border border-white/15
                "
              >
                {activeCollection.imageReady ? (
                  <div
                    key={activeCollection.slug}
                    data-collection-photo
                    className="
                      absolute inset-0
                    "
                  >
                    <CampaignImage
                      src={activeCollection.image}
                      alt={
                        activeCollection.imageAlt
                      }
                      background={
                        activeCollection.background
                      }
                      sizes="
                        (max-width: 1024px)
                        100vw, 70vw
                      "
                      className="h-full w-full"
                    />
                  </div>
                ) : (
                  <div
                    key={activeCollection.slug}
                    className="
                      absolute inset-0
                      p-3 md:p-8
                    "
                  >
                    <CollectionDrawing
                      collection={activeCollection}
                    />
                  </div>
                )}

                <div
                  className="
                    pointer-events-none
                    absolute inset-0
                    bg-linear-to-t
                    from-black/25
                    to-transparent
                  "
                />
              </div>

              <div
                className="
                  grid items-end gap-7
                  pt-8
                  xl:grid-cols-[1fr_auto]
                "
              >
                <div>
                  <h2
                    data-collection-copy
                    className="
                      max-w-[750px]
                      font-display
                      text-[clamp(2.75rem,5vw,5rem)]
                      leading-[1.06]
                      tracking-[-0.035em]
                    "
                  >
                    {
                      activeCollection.headline
                    }
                  </h2>

                  <p
                    data-collection-copy
                    className="
                      mt-4 max-w-[550px]
                      text-sm leading-[1.8]
                      text-white/70
                      md:text-base
                    "
                  >
                    {
                      activeCollection.shortDescription
                    }
                  </p>

                  <p
                    data-collection-copy
                    className="
                      mt-5 font-interface
                      text-sm
                    "
                    style={{
                      color:
                        activeCollection.accent,
                    }}
                  >
                    {productCount} products
                    in this collection
                  </p>
                </div>

                <div data-collection-copy>
                  <Button
                    href={`/collections/${activeCollection.slug}/`}
                    variant="secondary"
                    size="lg"
                  >
                    Explore collection
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Collection directory */}

      <section className="py-16 md:py-24">
        <Container>
          <h2
            className="
              font-display
              text-[clamp(2.75rem,5vw,5rem)]
              leading-[1.08]
              tracking-[-0.03em]
              text-field-green
            "
          >
            Find your collection.
          </h2>

          <div
            className="
              mt-10 grid gap-10
              md:grid-cols-3 md:gap-7
            "
          >
            {collections.map(
              (collection) => (
                <article
                  key={collection.id}
                  className="group min-w-0"
                >
                  <Link
                    href={`/collections/${collection.slug}/`}
                    className="
                      relative block
                      aspect-[4/4.8]
                      overflow-hidden
                    "
                    style={{
                      backgroundColor:
                        collection.background,
                    }}
                  >
                    {collection.imageReady ? (
                      <CampaignImage
                        src={collection.image}
                        alt={
                          collection.imageAlt
                        }
                        background={
                          collection.background
                        }
                        sizes="
                          (max-width: 768px)
                          100vw, 33vw
                        "
                        className="
                          h-full w-full
                        "
                        imageClassName="
                          transition-transform
                          duration-700
                          group-hover:scale-105
                        "
                      />
                    ) : (
                      <div
                        className="
                          absolute inset-0
                          flex items-center
                          justify-center p-4
                        "
                      >
                        <CollectionDrawing
                          collection={collection}
                        />
                      </div>
                    )}
                  </Link>

                  <div className="pt-6">
                    <Link
                      href={`/collections/${collection.slug}/`}
                    >
                      <h3
                        className="
                          font-display
                          text-[clamp(1.8rem,2.5vw,2.8rem)]
                          leading-tight
                          text-field-green
                        "
                      >
                        {collection.name}
                      </h3>
                    </Link>

                    <p
                      className="
                        mt-3 text-sm
                        leading-[1.8]
                        text-field-muted
                      "
                    >
                      {
                        collection.shortDescription
                      }
                    </p>

                    <Link
                      href={`/collections/${collection.slug}/`}
                      className="
                        mt-5 inline-block
                        border-b border-field-green
                        pb-1 font-interface
                        text-sm text-field-green
                      "
                    >
                      Discover collection
                    </Link>
                  </div>
                </article>
              )
            )}
          </div>
        </Container>
      </section>

      {/* Craftsmanship connection */}

      <section
        className="
          border-t border-field-border
          bg-field-silver
          py-16 md:py-24
        "
      >
        <Container>
          <div
            className="
              grid items-center gap-8
              lg:grid-cols-[1fr_auto]
            "
          >
            <div>
              <h2
                className="
                  max-w-[850px]
                  font-display
                  text-[clamp(2.75rem,5vw,5rem)]
                  leading-[1.08]
                  tracking-[-0.035em]
                  text-field-green
                "
              >
                Understand your equipment.
              </h2>

              <p
                className="
                  mt-5 max-w-[600px]
                  text-sm leading-[1.8]
                  text-field-muted md:text-base
                "
              >
                Go beyond appearances and
                explore the materials,
                construction and geometry
                behind sporting equipment.
              </p>
            </div>

            <Button
              href="/engineering/"
              size="lg"
            >
              Explore craftsmanship
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
