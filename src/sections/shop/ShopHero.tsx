"use client";

import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Container from "@/components/ui/Container";

gsap.registerPlugin(useGSAP);

interface ShopHeroProps {
  productCount: number;
  categoryCount: number;
}

export default function ShopHero({
  productCount,
  categoryCount,
}: ShopHeroProps) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      const elements =
        rootRef.current?.querySelectorAll<SVGGeometryElement>(
          "[data-shop-draw]"
        );

      if (!elements?.length) return;

      const timeline = gsap.timeline();

      elements.forEach((element, index) => {
        const length = element.getTotalLength();

        gsap.set(element, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        timeline.to(
          element,
          {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: "power2.inOut",
            onComplete: () => {
              element.style.removeProperty(
                "stroke-dasharray"
              );

              element.style.removeProperty(
                "stroke-dashoffset"
              );
            },
          },
          index * 0.045
        );
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="
        relative
        overflow-hidden
        bg-field-green
        text-white
      "
    >
      <Container>
        <div
          className="
            grid
            items-center
            gap-8
            py-12
            md:py-16
            lg:grid-cols-[1.15fr_0.85fr]
            lg:gap-16
            xl:py-20
          "
        >
          <div>
            <h1
              className="
                max-w-[850px]
                font-display
                text-[clamp(3rem,6vw,6.5rem)]
                font-normal
                leading-[1.04]
                tracking-[-0.04em]
              "
            >
              Equipment for
              <br className="hidden sm:block" />
              the pursuit.
            </h1>

            <p
              className="
                mt-6
                max-w-[470px]
                text-sm
                leading-[1.9]
                text-white/70
                md:text-base
              "
            >
              From the opening innings to the final
              ascent, discover equipment for the way
              you move, train and explore.
            </p>
          </div>

          <div
            className="
              relative
              mx-auto
              w-full
              max-w-[580px]
            "
          >
            <svg
              viewBox="0 0 600 380"
              className="block h-auto w-full"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="shop-technical-grid"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M24 0H0V24"
                    fill="none"
                    stroke="#B49A70"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                </pattern>
              </defs>

              <rect
                width="600"
                height="380"
                fill="url(#shop-technical-grid)"
              />

              <g
                fill="none"
                stroke="#B49A70"
                strokeWidth="1.2"
                strokeLinejoin="round"
              >
                {/* Cricket ground */}

                <ellipse
                  data-shop-draw
                  cx="150"
                  cy="98"
                  rx="126"
                  ry="78"
                />

                <ellipse
                  cx="150"
                  cy="98"
                  rx="87"
                  ry="50"
                  strokeDasharray="4 5"
                  opacity="0.5"
                />

                <rect
                  data-shop-draw
                  x="121"
                  y="87"
                  width="58"
                  height="22"
                />

                <path
                  data-shop-draw
                  d="M130 82V114M170 82V114"
                />

                {/* Football pitch */}

                <rect
                  data-shop-draw
                  x="324"
                  y="20"
                  width="252"
                  height="156"
                />

                <path
                  data-shop-draw
                  d="
                    M450 20V176
                    M324 57H368V139H324
                    M576 57H532V139H576
                    M324 78H342V118H324
                    M576 78H558V118H576
                  "
                />

                <circle
                  data-shop-draw
                  cx="450"
                  cy="98"
                  r="27"
                />

                <path
                  data-shop-draw
                  d="
                    M324 84H314V112H324
                    M576 84H586V112H576
                  "
                />

                {/* Tennis court */}

                <rect
                  data-shop-draw
                  x="24"
                  y="218"
                  width="252"
                  height="138"
                />

                <path
                  data-shop-draw
                  d="
                    M150 218V356
                    M24 237H276
                    M24 337H276
                    M77 237V337
                    M223 237V337
                    M77 287H223
                  "
                />

                {/* Outdoor contour drawing */}

                {Array.from(
                  { length: 9 },
                  (_, index) => {
                    const points = Array.from(
                      { length: 90 },
                      (_, pointIndex) => {
                        const angle =
                          (pointIndex / 90) *
                          Math.PI *
                          2;

                        const radius =
                          1 +
                          Math.sin(
                            angle * 3 + index * 0.2
                          ) *
                            0.12 +
                          Math.cos(angle * 5) *
                            0.07;

                        const x =
                          450 +
                          Math.cos(angle) *
                            (15 + index * 12) *
                            radius;

                        const y =
                          287 +
                          Math.sin(angle) *
                            (9 + index * 7) *
                            radius;

                        return `${
                          pointIndex === 0 ? "M" : "L"
                        }${x.toFixed(2)} ${y.toFixed(
                          2
                        )}`;
                      }
                    );

                    return (
                      <path
                        key={index}
                        data-shop-draw
                        d={`${points.join(" ")} Z`}
                        opacity={1 - index * 0.065}
                      />
                    );
                  }
                )}

                <path
                  data-shop-draw
                  d="
                    M331 350
                    L366 325
                    L405 333
                    L429 299
                    L450 287
                    L489 261
                    L552 227
                  "
                  stroke="#FFFFFF"
                  strokeDasharray="5 5"
                />

                {/* Construction guides */}

                <path
                  d="M300 0V380M0 196H600"
                  opacity="0.25"
                  strokeDasharray="3 6"
                />
              </g>
            </svg>
          </div>
        </div>

        <div
          className="
            flex
            flex-wrap
            justify-between
            gap-3
            border-t
            border-white/15
            py-5
            font-interface
            text-sm
            text-white/65
          "
        >
          <span>
            {categoryCount} sporting disciplines
          </span>

          <span>
            {productCount} equipment designs
          </span>
        </div>
      </Container>
    </section>
  );
}