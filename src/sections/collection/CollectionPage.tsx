import Link from "next/link";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import CampaignImage from
  "@/components/shared/CampaignImage";

import CollectionHero from "./CollectionHero";

import CollectionProducts from
  "./CollectionProducts";

import {
  getCollectionProducts,
  getOtherCollections,
} from "@/data/collections";

import type {
  Collection,
} from "@/types/collection";

interface CollectionPageProps {
  collection: Collection;
}

function CollectionPhilosophy({
  collection,
}: CollectionPageProps) {
  return (
    <section
      className="
        border-b border-field-border
        bg-white py-16 md:py-24
      "
    >
      <Container>
        <div
          className="
            grid items-start gap-10
            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-20 xl:gap-28
          "
        >
          <div>
            <h2
              className="
                max-w-[650px]
                font-display
                text-[clamp(2.75rem,5vw,5rem)]
                leading-[1.08]
                tracking-[-0.035em]
                text-field-green
              "
            >
              The thinking behind
              the collection.
            </h2>

            <p
              className="
                mt-6 max-w-[550px]
                text-sm leading-[1.9]
                text-field-muted
                md:text-base
              "
            >
              {collection.philosophy}
            </p>
          </div>

          <div
            className="
              border-t border-field-border
            "
          >
            {collection.principles.map(
              (principle) => (
                <article
                  key={principle.title}
                  className="
                    border-b
                    border-field-border
                    py-7 md:py-9
                  "
                >
                  <h3
                    className="
                      font-display
                      text-[clamp(1.8rem,3vw,2.75rem)]
                      leading-tight
                      text-field-green
                    "
                  >
                    {principle.title}
                  </h3>

                  <p
                    className="
                      mt-3 max-w-[550px]
                      text-sm leading-[1.8]
                      text-field-muted
                    "
                  >
                    {
                      principle.description
                    }
                  </p>
                </article>
              )
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

function HeritageCraftsmanship() {
  const studies = [
    {
      title: "English willow",

      description:
        "Explore the blade geometry, grain structure and handle of a cricket bat.",

      href:
        "/engineering/cricket-bat/",

      type: "bat",
    },

    {
      title: "Stitched leather",

      description:
        "Discover the leather, seam, winding and core of a traditional cricket ball.",

      href:
        "/engineering/cricket-ball/",

      type: "ball",
    },

    {
      title: "Protective construction",

      description:
        "Examine the shell, grille and internal structure of a cricket helmet.",

      href:
        "/engineering/cricket-helmet/",

      type: "helmet",
    },
  ];

  return (
    <section
      className="
        bg-field-burgundy
        py-16 text-white
        md:py-24
      "
    >
      <Container>
        <div
          className="
            grid items-end gap-6
            lg:grid-cols-[1fr_auto]
          "
        >
          <div>
            <h2
              className="
                font-display
                text-[clamp(2.75rem,5vw,5.5rem)]
                leading-[1.06]
                tracking-[-0.035em]
              "
            >
              The materials of the game.
            </h2>

            <p
              className="
                mt-5 max-w-[600px]
                text-sm leading-[1.8]
                text-white/70
                md:text-base
              "
            >
              Discover the construction
              behind traditional cricket
              equipment through our
              interactive engineering studies.
            </p>
          </div>

          <Button
            href="/engineering/"
            variant="secondary"
          >
            Visit engineering studio
          </Button>
        </div>

        <div
          className="
            mt-12 grid
            gap-10 md:grid-cols-3
            md:gap-7
          "
        >
          {studies.map((study) => (
            <article
              key={study.type}
              className="group"
            >
              <Link
                href={study.href}
                className="
                  relative block
                  aspect-[4/3]
                  overflow-hidden
                  border border-white/20
                "
              >
                <svg
                  viewBox="0 0 400 300"
                  className="
                    h-full w-full
                    transition-transform
                    duration-700
                    group-hover:scale-105
                  "
                  aria-hidden="true"
                >
                  <g
                    stroke="#D9C7A4"
                    strokeWidth="0.6"
                    opacity="0.15"
                  >
                    {Array.from(
                      { length: 11 },
                      (_, index) => (
                        <path
                          key={`v-${index}`}
                          d={`M${index * 40} 0V300`}
                        />
                      )
                    )}

                    {Array.from(
                      { length: 9 },
                      (_, index) => (
                        <path
                          key={`h-${index}`}
                          d={`M0 ${index * 40}H400`}
                        />
                      )
                    )}
                  </g>

                  <g
                    stroke="#D9C7A4"
                    strokeWidth="1.5"
                    fill="none"
                  >
                    {study.type === "bat" ? (
                      <g
                        transform="
                          rotate(28 200 150)
                        "
                      >
                        <path
                          d="
                            M188 20
                            H212
                            V100
                            L238 130
                            V275
                            Q200 283 162 275
                            V130
                            L188 100
                            Z
                          "
                        />

                        {Array.from(
                          { length: 7 },
                          (_, index) => (
                            <path
                              key={index}
                              d={`
                                M${170 + index * 10} 140
                                V270
                              `}
                              opacity="0.5"
                            />
                          )
                        )}
                      </g>
                    ) : study.type ===
                      "ball" ? (
                      <>
                        <circle
                          cx="200"
                          cy="150"
                          r="100"
                        />

                        <circle
                          cx="200"
                          cy="150"
                          r="78"
                          strokeDasharray="4 5"
                          opacity="0.6"
                        />

                        <circle
                          cx="200"
                          cy="150"
                          r="48"
                          strokeDasharray="4 5"
                          opacity="0.6"
                        />

                        <g
                          transform="
                            rotate(-30 200 150)
                          "
                        >
                          <path
                            d="
                              M190 51
                              Q225 150 190 249
                              M200 50
                              Q235 150 200 250
                            "
                          />

                          {Array.from(
                            { length: 29 },
                            (_, index) => {
                              const x =
                                190 +
                                17.5 *
                                  Math.sin(
                                    (index / 28) *
                                      Math.PI
                                  );

                              return (
                                <path
                                  key={index}
                                  d={`M${x} ${55 + index * 6.8}l10 0`}
                                />
                              );
                            }
                          )}
                        </g>
                      </>
                    ) : (
                      <>
                        <path
                          d="
                            M65 155
                            Q45 45 150 30
                            Q260 15 300 130
                            L335 150
                            L220 165
                            L200 210
                            L90 205
                            Z
                          "
                        />

                        <path
                          d="
                            M220 165
                            L330 160
                            L345 215
                            L300 260
                            L200 235
                            L200 210
                            M210 190L335 185
                            M200 215L345 215
                            M240 163V245
                            M280 161V255
                            M320 160V240
                          "
                        />
                      </>
                    )}
                  </g>
                </svg>
              </Link>

              <h3
                className="
                  mt-6 font-display
                  text-3xl
                "
              >
                {study.title}
              </h3>

              <p
                className="
                  mt-3 text-sm
                  leading-[1.8]
                  text-white/65
                "
              >
                {study.description}
              </p>

              <Link
                href={study.href}
                className="
                  mt-5 inline-block
                  border-b border-white/60
                  pb-1 font-interface
                  text-sm
                "
              >
                Explore construction
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function OtherCollections({
  collection,
}: CollectionPageProps) {
  const otherCollections =
    getOtherCollections(collection.slug);

  return (
    <section
      className="
        border-t border-field-border
        bg-white py-16 md:py-24
      "
    >
      <Container>
        <div
          className="
            flex flex-wrap
            items-end justify-between
            gap-6
          "
        >
          <h2
            className="
              font-display
              text-[clamp(2.75rem,5vw,5rem)]
              leading-[1.08]
              tracking-[-0.03em]
              text-field-green
            "
          >
            Discover another pursuit.
          </h2>

          <Button
            href="/collections/"
            variant="outline"
          >
            All collections
          </Button>
        </div>

        <div
          className="
            mt-10 grid gap-6
            md:grid-cols-2
          "
        >
          {otherCollections.map(
            (item) => (
              <Link
                key={item.id}
                href={`/collections/${item.slug}/`}
                className="
                  group relative isolate
                  flex min-h-[330px]
                  flex-col justify-end
                  overflow-hidden
                  p-7 text-white
                  md:min-h-[420px]
                  md:p-10
                "
                style={{
                  backgroundColor:
                    item.background,
                }}
              >
                {item.imageReady && (
                  <>
                    <div
                      className="
                        absolute inset-0
                        -z-20
                      "
                    >
                      <CampaignImage
                        src={item.image}
                        alt={item.imageAlt}
                        background={
                          item.background
                        }
                        sizes="
                          (max-width: 768px)
                          100vw, 50vw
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
                    </div>

                    <div
                      className="
                        absolute inset-0
                        -z-10
                        bg-linear-to-t
                        from-black/85
                        via-black/25
                        to-transparent
                      "
                    />
                  </>
                )}

                <div>
                  <h3
                    className="
                      max-w-[500px]
                      font-display
                      text-[clamp(2.4rem,4vw,4rem)]
                      leading-[1.08]
                      tracking-[-0.025em]
                    "
                  >
                    {item.name}
                  </h3>

                  <p
                    className="
                      mt-4 max-w-[380px]
                      text-sm
                      leading-[1.8]
                      text-white/75
                    "
                  >
                    {item.shortDescription}
                  </p>

                  <span
                    className="
                      mt-6 inline-block
                      border-b border-white/70
                      pb-1 font-interface
                      text-sm
                    "
                  >
                    Explore collection
                  </span>
                </div>
              </Link>
            )
          )}
        </div>
      </Container>
    </section>
  );
}

export default function CollectionPage({
  collection,
}: CollectionPageProps) {
  const collectionProducts =
    getCollectionProducts(collection);

  return (
    <main
      id="main-content"
      className="min-w-0 bg-white"
    >
      <CollectionHero
        collection={collection}
        productCount={
          collectionProducts.length
        }
      />

      <CollectionPhilosophy
        collection={collection}
      />

      <CollectionProducts
        collection={collection}
        products={collectionProducts}
      />

      {collection.slug === "heritage" && (
        <HeritageCraftsmanship />
      )}

      <OtherCollections
        collection={collection}
      />
    </main>
  );
}
