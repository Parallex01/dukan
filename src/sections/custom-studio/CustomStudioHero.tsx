"use client";

import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Link from "next/link";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

gsap.registerPlugin(useGSAP);

export default function CustomStudioHero() {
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

      const lines =
        rootRef.current?.querySelectorAll<
          SVGGeometryElement
        >("[data-studio-line]");

      if (!lines) return;

      const timeline = gsap.timeline();

      lines.forEach((line, index) => {
        const length = line.getTotalLength();

        if (!length) return;

        timeline.fromTo(
          line,
          {
            strokeDasharray: length,
            strokeDashoffset: length,
          },
          {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: "power2.inOut",
            clearProps:
              "strokeDasharray,strokeDashoffset",
          },
          index * 0.08
        );
      });

      timeline.fromTo(
        "[data-studio-label]",
        {
          clipPath: "inset(0 100% 0 0)",
        },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 0.6,
          stagger: 0.08,
        },
        0.6
      );
    },
    {
      scope: rootRef,
    }
  );

  return (
    <section
      ref={rootRef}
      className="
        overflow-hidden
        bg-field-green
        text-white
      "
    >
      <Container>
        <div
          className="
            pt-6 font-interface
            text-xs text-white/55
            sm:text-sm
          "
        >
          <Link
            href="/"
            className="hover:text-white"
          >
            Home
          </Link>

          <span className="mx-3">/</span>

          <span>Custom Studio</span>
        </div>

        <div
          className="
            grid items-center gap-8
            py-12
            lg:grid-cols-[1fr_0.85fr]
            lg:py-16
            xl:gap-20
          "
        >
          <div>
            <h1
              className="
                max-w-[750px]
                font-display
                text-[clamp(3.5rem,6.5vw,7rem)]
                leading-[1.02]
                tracking-[-0.035em]
              "
            >
              Built to your
              <span className="block">
                specifications.
              </span>
            </h1>

            <p
              className="
                mt-6 max-w-[510px]
                text-[15px]
                leading-[1.9]
                text-white/70
                sm:text-base
              "
            >
              Equipment should reflect the
              individual behind it. Explore
              materials, refine dimensions
              and configure sporting equipment
              around your own requirements.
            </p>

            <div className="mt-8">
              <Button
                href="#available-studios"
                variant="secondary"
                size="lg"
              >
                Start your configuration
              </Button>
            </div>
          </div>

          {/* Technical equipment composition */}

          <div
            className="
              mx-auto w-full
              max-w-[550px]
            "
          >
            <svg
              viewBox="0 0 550 400"
              className="h-auto w-full"
              role="img"
              aria-label="Technical illustration of custom sporting equipment"
            >
              <g
                stroke="#B49A70"
                fill="none"
                strokeWidth="1.2"
              >
                {/* Bat */}

                <g transform="translate(110 20)">
                  <rect
                    data-studio-line
                    x="35"
                    y="15"
                    width="20"
                    height="100"
                    rx="5"
                  />

                  <path
                    data-studio-line
                    d="
                      M38 115
                      Q30 130 10 140
                      Q0 150 0 170
                      V330
                      Q45 345 90 330
                      V170
                      Q90 150 80 140
                      Q60 130 52 115Z
                    "
                  />

                  <path
                    data-studio-line
                    d="
                      M-35 15V338
                      M-42 15H-10
                      M-42 338H-10
                    "
                  />

                  {[15, 30, 45, 60, 75].map(
                    (x) => (
                      <path
                        key={x}
                        data-studio-line
                        d={`M${x} 155V330`}
                        opacity=".35"
                      />
                    )
                  )}
                </g>

                {/* Racket */}

                <g transform="translate(330 25)">
                  <ellipse
                    data-studio-line
                    cx="45"
                    cy="100"
                    rx="70"
                    ry="85"
                  />

                  <ellipse
                    data-studio-line
                    cx="45"
                    cy="100"
                    rx="60"
                    ry="75"
                  />

                  <path
                    data-studio-line
                    d="
                      M0 165L35 230H55L90 165
                    "
                  />

                  <rect
                    data-studio-line
                    x="35"
                    y="230"
                    width="20"
                    height="100"
                    rx="4"
                  />

                  {Array.from(
                    { length: 9 },
                    (_, index) => (
                      <path
                        key={index}
                        data-studio-line
                        d={`
                          M${5 + index * 10} 43
                          V157
                        `}
                        opacity=".35"
                      />
                    )
                  )}

                  {Array.from(
                    { length: 10 },
                    (_, index) => (
                      <path
                        key={index}
                        data-studio-line
                        d={`
                          M-5 ${45 + index * 12}
                          H95
                        `}
                        opacity=".35"
                      />
                    )
                  )}
                </g>

                {/* Construction reference */}

                <path
                  d="M30 375H520"
                  opacity=".4"
                  strokeDasharray="5 7"
                />

                <path
                  data-studio-line
                  d="M200 180L245 145H290"
                />

                <path
                  data-studio-line
                  d="M445 90L480 65H525"
                />
              </g>

              <g
                fill="#D8C39D"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="10"
              >
                <text
                  data-studio-label
                  x="245"
                  y="136"
                >
                  GEOMETRY
                </text>

                <text
                  data-studio-label
                  x="480"
                  y="55"
                >
                  FRAME
                </text>

                <text
                  data-studio-label
                  x="30"
                  y="395"
                >
                  GAMEON CUSTOM EQUIPMENT
                </text>

                <text
                  data-studio-label
                  x="520"
                  y="395"
                  textAnchor="end"
                >
                  CONCEPT STUDY
                </text>
              </g>
            </svg>
          </div>
        </div>
      </Container>
    </section>
  );
}