import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import type { Product } from "@/types/product";

interface ProductEngineeringProps {
  product: Product;
}

export default function ProductEngineering({
  product,
}: ProductEngineeringProps) {
  if (!product.engineeringHref) {
    return null;
  }

  const isBall =
    product.slug.includes("ball");

  const isHelmet =
    product.slug.includes("helmet");

  const background = isBall
    ? "#501C29"
    : isHelmet
      ? "#171917"
      : "#142820";

  const headline = isBall
    ? "Beneath the leather."
    : isHelmet
      ? "The anatomy of protection."
      : "The geometry of the game.";

  return (
    <section
      className="overflow-hidden text-white"
      style={{ backgroundColor: background }}
    >
      <Container>
        <div
          className="
            grid items-center gap-10
            py-16 md:py-24
            lg:grid-cols-2 lg:gap-20
          "
        >
          <div>
            <h2
              className="
                font-display
                text-[clamp(2.75rem,5vw,5.5rem)]
                leading-[1.05]
                tracking-[-0.035em]
              "
            >
              {headline}
            </h2>

            <p
              className="
                mt-6 max-w-[490px]
                text-sm leading-[1.9]
                text-white/70 md:text-base
              "
            >
              Explore the materials, geometry
              and construction behind the
              equipment through our interactive
              engineering studio.
            </p>

            <Button
              href={product.engineeringHref}
              variant="secondary"
              size="lg"
              className="mt-8"
            >
              Explore construction
            </Button>
          </div>

          <div
            className="
              relative
              aspect-[4/3]
              overflow-hidden
              border border-white/15
            "
          >
            <svg
              viewBox="0 0 600 420"
              className="h-full w-full"
              aria-hidden="true"
            >
              <g
                stroke="#B49A70"
                strokeWidth="0.6"
                opacity="0.2"
              >
                {Array.from(
                  { length: 21 },
                  (_, index) => (
                    <path
                      key={`v-${index}`}
                      d={`M${index * 30} 0V420`}
                    />
                  )
                )}

                {Array.from(
                  { length: 15 },
                  (_, index) => (
                    <path
                      key={`h-${index}`}
                      d={`M0 ${index * 30}H600`}
                    />
                  )
                )}
              </g>

              <g
                fill="none"
                stroke="#D9C7A4"
                strokeWidth="1.5"
              >
                {isBall ? (
                  <>
                    <circle
                      cx="300"
                      cy="210"
                      r="125"
                    />

                    {[105, 85, 55].map(
                      (radius) => (
                        <circle
                          key={radius}
                          cx="300"
                          cy="210"
                          r={radius}
                          strokeDasharray="4 5"
                          opacity="0.65"
                        />
                      )
                    )}

                    <g
                      transform="rotate(-28 300 210)"
                    >
                      <path
                        d="
                          M285 86
                          Q330 210 285 334
                          M296 85
                          Q341 210 296 335
                        "
                      />

                      {Array.from(
                        { length: 36 },
                        (_, index) => {
                          const y =
                            90 + index * 6.85;

                          const x =
                            285 +
                            22.5 *
                              Math.sin(
                                (index / 35) *
                                  Math.PI
                              );

                          return (
                            <path
                              key={index}
                              d={`M${x} ${y}l11 0`}
                            />
                          );
                        }
                      )}
                    </g>
                  </>
                ) : isHelmet ? (
                  <g transform="translate(35 10)">
                    <path
                      d="
                        M105 225
                        Q70 85 205 60
                        Q350 30 395 180
                        L440 210
                        L280 230
                        L255 290
                        L130 285
                        Z
                      "
                    />

                    <path
                      d="
                        M125 210
                        Q110 110 220 85
                        Q330 65 370 180
                      "
                      opacity="0.5"
                    />

                    <path
                      d="
                        M280 230
                        L430 225
                        L450 285
                        L395 345
                        L255 315
                        L255 290
                        M270 255L440 250
                        M260 280L450 280
                        M255 305L425 315
                        M310 230L310 325
                        M355 228L355 337
                        M400 225L400 340
                      "
                    />
                  </g>
                ) : (
                  <g
                    transform="rotate(25 300 210)"
                  >
                    <path
                      d="
                        M285 35
                        H315
                        V140
                        L355 180
                        V375
                        Q300 390 245 375
                        V180
                        L285 140
                        Z
                      "
                    />

                    <path
                      d="
                        M285 140H315
                        M245 180H355
                      "
                    />

                    {Array.from(
                      { length: 9 },
                      (_, index) => (
                        <path
                          key={index}
                          d={`
                            M${255 + index * 11} 185
                            Q${252 + index * 11} 280
                            ${255 + index * 11} 370
                          `}
                          opacity="0.5"
                        />
                      )
                    )}

                    {Array.from(
                      { length: 18 },
                      (_, index) => (
                        <path
                          key={index}
                          d={`M285 ${42 + index * 5}L315 ${48 + index * 5}`}
                          opacity="0.65"
                        />
                      )
                    )}
                  </g>
                )}
              </g>

              <g
                fill="none"
                stroke="#B49A70"
                strokeWidth="0.8"
                opacity="0.6"
              >
                <path
                  d="M300 15V405M15 210H585"
                  strokeDasharray="4 6"
                />

                <path
                  d="
                    M95 390H505
                    M95 382V398
                    M505 382V398
                  "
                />
              </g>

              <text
                x="20"
                y="28"
                fill="#D9C7A4"
                fontSize="10"
                fontFamily="monospace"
                letterSpacing="2"
              >
                CONSTRUCTION STUDY
              </text>

              <text
                x="580"
                y="405"
                fill="#D9C7A4"
                fontSize="9"
                fontFamily="monospace"
                textAnchor="end"
              >
                NOT TO SCALE
              </text>
            </svg>
          </div>
        </div>
      </Container>
    </section>
  );
}