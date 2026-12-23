"use client";

import {
  useRef,
  useState,
} from "react";

import {
  RotateCcw,
  Ruler,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import {
  materialStudies,
  type MaterialStudy,
  type MaterialId,
} from "@/data/about";

import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface MaterialDrawingProps {
  material: MaterialStudy;

  showGuides: boolean;
}

function MaterialDrawing({
  material,
  showGuides,
}: MaterialDrawingProps) {
  return (
    <svg
      viewBox="0 0 800 500"
      className="h-full w-full"
      role="img"
      aria-label={`${material.name} conceptual material structure`}
    >
      {/* Technical guides */}

      {showGuides && (
        <g
          fill="none"
          stroke={material.accent}
          strokeWidth="0.65"
          opacity="0.17"
        >
          {Array.from(
            { length: 21 },
            (_, index) => (
              <path
                key={`vertical-${index}`}
                d={`M${index * 40} 0V500`}
              />
            )
          )}

          {Array.from(
            { length: 14 },
            (_, index) => (
              <path
                key={`horizontal-${index}`}
                d={`M0 ${index * 40}H800`}
              />
            )
          )}

          <path
            d="M400 0V500M0 250H800"
            strokeDasharray="5 7"
            strokeWidth="1.5"
          />
        </g>
      )}

      {/* Material illustration */}

      <g
        fill="none"
        stroke={material.accent}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Willow grain */}

        {material.id === "willow" && (
          <g transform="translate(180 65)">
            <rect
              data-material-line
              width="440"
              height="350"
            />

            {Array.from(
              { length: 31 },
              (_, index) => {
                const x = 8 + index * 14;

                return (
                  <path
                    data-material-line
                    key={index}
                    d={`
                      M${x} 0
                      C${x - 14} 90
                      ${x + 24} 220
                      ${x} 350
                    `}
                    strokeWidth={
                      index % 5 === 0
                        ? 2
                        : 0.8
                    }
                    opacity={
                      index % 5 === 0
                        ? 0.9
                        : 0.5
                    }
                  />
                );
              }
            )}

            {[16, 28, 42, 58].map(
              (radius, index) => (
                <ellipse
                  data-material-line
                  key={radius}
                  cx="275"
                  cy="165"
                  rx={radius}
                  ry={radius * 1.85}
                  opacity={
                    0.8 - index * 0.12
                  }
                />
              )
            )}

            <path
              data-material-line
              d="
                M440 0
                L480 25
                V375
                L440 350
                M0 350
                L40 375
                H480
              "
              opacity="0.65"
            />

            {Array.from(
              { length: 14 },
              (_, index) => (
                <path
                  data-material-line
                  key={`edge-${index}`}
                  d={`
                    M440 ${12 + index * 24}
                    L480 ${37 + index * 24}
                  `}
                  opacity="0.4"
                />
              )
            )}
          </g>
        )}

        {/* Layered leather */}

        {material.id === "leather" && (
          <g transform="translate(150 110)">
            {Array.from(
              { length: 5 },
              (_, index) => (
                <g
                  key={index}
                  transform={`translate(0 ${index * 48})`}
                >
                  <path
                    data-material-line
                    d="
                      M0 0
                      L300 -55
                      L500 55
                      L200 110
                      Z
                    "
                    fill={material.background}
                    fillOpacity="0.7"
                  />

                  <path
                    data-material-line
                    d="
                      M0 0
                      V15
                      L200 125
                      L500 70
                      V55
                      M200 110V125
                    "
                    opacity="0.65"
                  />

                  {Array.from(
                    { length: 20 },
                    (_, grainIndex) => (
                      <path
                        data-material-line
                        key={grainIndex}
                        d={`
                          M${12 + grainIndex * 14}
                          ${-grainIndex * 2.5 + 4}
                          l8 5
                        `}
                        opacity="0.55"
                      />
                    )
                  )}
                </g>
              )
            )}

            {Array.from(
              { length: 28 },
              (_, index) => (
                <path
                  data-material-line
                  key={`stitch-${index}`}
                  d={`
                    M${8 + index * 10}
                    ${-index * 1.85 - 2}
                    l10 9
                  `}
                  strokeWidth="2.5"
                />
              )
            )}
          </g>
        )}

        {/* Woven textile structure */}

        {material.id === "textile" && (
          <g transform="translate(220 65)">
            <rect
              data-material-line
              width="360"
              height="360"
              opacity="0.6"
            />

            {Array.from(
              { length: 13 },
              (_, index) => (
                <path
                  data-material-line
                  key={`warp-${index}`}
                  d={`
                    M${index * 30} 0
                    V360
                  `}
                  strokeWidth="12"
                  opacity="0.45"
                />
              )
            )}

            {Array.from(
              { length: 13 },
              (_, index) => (
                <path
                  data-material-line
                  key={`weft-${index}`}
                  d={`
                    M0 ${index * 30}
                    H360
                  `}
                  strokeWidth="12"
                  opacity="0.75"
                />
              )
            )}

            {Array.from(
              { length: 12 },
              (_, column) =>
                Array.from(
                  { length: 12 },
                  (_, row) => {
                    if (
                      (column + row) % 2 !== 0
                    ) {
                      return null;
                    }

                    return (
                      <path
                        key={`${column}-${row}`}
                        data-material-line
                        d={`
                          M${column * 30}
                          ${row * 30 - 8}
                          V${row * 30 + 8}
                        `}
                        strokeWidth="12"
                        stroke={
                          material.background
                        }
                      />
                    );
                  }
                )
            )}

            <path
              data-material-line
              d="
                M0 390H360
                M0 380V400
                M360 380V400
              "
              opacity="0.7"
            />
          </g>
        )}

        {/* Metal cross-section */}

        {material.id === "metal" && (
          <g transform="translate(400 250)">
            {[170, 150, 105, 60].map(
              (radius) => (
                <circle
                  data-material-line
                  key={radius}
                  r={radius}
                />
              )
            )}

            {Array.from(
              { length: 48 },
              (_, index) => (
                <g
                  key={index}
                  transform={`rotate(${index * 7.5})`}
                >
                  <path
                    data-material-line
                    d="M0 -170L12 -150"
                    opacity="0.7"
                  />

                  <path
                    data-material-line
                    d="M0 -105L15 -60"
                    opacity="0.45"
                  />
                </g>
              )
            )}

            <circle
              data-material-line
              r="125"
              strokeDasharray="5 7"
              opacity="0.45"
            />

            <path
              data-material-line
              d="
                M-210 0H210
                M0 -210V210
              "
              strokeDasharray="5 7"
              opacity="0.45"
            />

            <path
              data-material-line
              d="
                M-170 205H170
                M-170 195V215
                M170 195V215
              "
            />
          </g>
        )}

        {/* Rubber contact pattern */}

        {material.id === "rubber" && (
          <g transform="translate(130 75)">
            <rect
              data-material-line
              width="540"
              height="350"
              rx="14"
            />

            {Array.from(
              { length: 11 },
              (_, column) =>
                Array.from(
                  { length: 7 },
                  (_, row) => {
                    const x =
                      column * 48 + 15;

                    const y =
                      row * 48 + 12;

                    return (
                      <path
                        data-material-line
                        key={`${column}-${row}`}
                        d={`
                          M${x} ${y}
                          l18 12
                          l18 -12
                          v16
                          l-18 12
                          l-18 -12
                          Z
                        `}
                        opacity={
                          (column + row) % 2 === 0
                            ? 0.9
                            : 0.55
                        }
                      />
                    );
                  }
                )
            )}

            <path
              data-material-line
              d="
                M540 14
                L565 32
                V350
                L540 350
                M14 350
                L39 370
                H565
                V350
              "
              opacity="0.6"
            />
          </g>
        )}
      </g>

      {/* Drawing labels */}

      {showGuides && (
        <g
          fill={material.accent}
          fontFamily="monospace"
          fontSize="11"
          letterSpacing="1.5"
        >
          <text x="25" y="25">
            MATERIAL STRUCTURE
          </text>

          <text
            x="775"
            y="25"
            textAnchor="end"
          >
            {material.name.toUpperCase()}
          </text>

          <text x="25" y="480">
            FIELDWORK STUDY
          </text>

          <text
            x="775"
            y="480"
            textAnchor="end"
          >
            CONCEPTUAL / NOT TO SCALE
          </text>
        </g>
      )}
    </svg>
  );
}

export default function MaterialPhilosophy() {
  const rootRef =
    useRef<HTMLElement>(null);

  const drawingRef =
    useRef<HTMLDivElement>(null);

  const [activeId, setActiveId] =
    useState<MaterialId>("willow");

  const [showGuides, setShowGuides] =
    useState(true);

  const [replayKey, setReplayKey] =
    useState(0);

  const material =
    materialStudies.find(
      (item) => item.id === activeId
    ) ?? materialStudies[0];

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
        drawingRef.current?.querySelectorAll<
          SVGGeometryElement
        >("[data-material-line]");

      lines?.forEach((line, index) => {
        const length =
          line.getTotalLength();

        if (!length) return;

        gsap.fromTo(
          line,
          {
            strokeDasharray: length,
            strokeDashoffset: length,
          },
          {
            strokeDashoffset: 0,
            duration: 0.85,
            delay: Math.min(
              index * 0.018,
              0.9
            ),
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

      gsap.fromTo(
        "[data-material-copy]",
        {
          y: 12,
          clipPath:
            "inset(0 0 100% 0)",
        },
        {
          y: 0,
          clipPath:
            "inset(0 0 0% 0)",
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    },
    {
      scope: rootRef,

      dependencies: [
        activeId,
        replayKey,
      ],

      revertOnUpdate: true,
    }
  );

  const controlClass = `
    flex h-10 w-10
    items-center justify-center
    border border-white/25
    text-white transition-colors
    hover:bg-white hover:text-field-green
  `;

  return (
    <section
      ref={rootRef}
      id="material-philosophy"
      className="
        overflow-hidden text-white
        transition-colors duration-700
      "
      style={{
        backgroundColor:
          material.background,
      }}
    >
      <Container>
        <div
          className="
            grid items-end gap-6
            py-12 md:py-16
            lg:grid-cols-[1.2fr_0.8fr]
            lg:gap-20
          "
        >
          <h2
            className="
              font-display
              text-[clamp(3rem,5.5vw,6rem)]
              leading-[1.06]
              tracking-[-0.035em]
            "
          >
            Every material
            has a purpose.
          </h2>

          <p
            className="
              max-w-[460px]
              text-sm leading-[1.9]
              text-white/70
              md:text-base
            "
          >
            Explore the structures and
            characteristics of materials
            used throughout sporting
            and outdoor equipment.
          </p>
        </div>

        {/* Material navigation */}

        <div
          className="
            overflow-x-auto
            border-y border-white/20
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          <div
            className="
              flex w-max min-w-full
              lg:justify-between
            "
          >
            {materialStudies.map((item) => {
              const active =
                activeId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setActiveId(item.id)
                  }
                  className={cn(
                    "relative shrink-0 whitespace-nowrap px-5 py-5 font-interface text-base transition-colors md:px-8 md:py-6 md:text-lg",
                    active
                      ? "text-white"
                      : "text-white/50 hover:text-white"
                  )}
                >
                  {item.name}

                  <span
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-0.5 origin-left transition-transform duration-300",
                      active
                        ? "scale-x-100"
                        : "scale-x-0"
                    )}
                    style={{
                      backgroundColor:
                        material.accent,
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Material studio */}

        <div
          className="
            grid items-start gap-10
            py-10 md:py-14
            lg:grid-cols-[1.2fr_0.8fr]
            lg:gap-14 xl:gap-20
          "
        >
          <div className="min-w-0">
            <div
              className="
                relative isolate
                overflow-hidden
                border border-white/20
              "
            >
              <div
                className="
                  flex items-center
                  justify-between gap-4
                  border-b border-white/15
                  p-3 md:p-4
                "
              >
                <span
                  className="
                    font-interface
                    text-sm
                    md:text-base
                  "
                >
                  {material.name} study
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Toggle drawing guides"
                    aria-pressed={showGuides}
                    onClick={() =>
                      setShowGuides(
                        (value) => !value
                      )
                    }
                    className={cn(
                      controlClass,
                      showGuides &&
                        "bg-white/15"
                    )}
                  >
                    <Ruler size={18} />
                  </button>

                  <button
                    type="button"
                    aria-label="Replay drawing"
                    onClick={() =>
                      setReplayKey(
                        (value) => value + 1
                      )
                    }
                    className={controlClass}
                  >
                    <RotateCcw size={17} />
                  </button>
                </div>
              </div>

              <div
                ref={drawingRef}
                className="
                  h-[clamp(270px,35vw,470px)]
                  p-2 md:p-5
                "
              >
                <MaterialDrawing
                  key={material.id}
                  material={material}
                  showGuides={showGuides}
                />
              </div>
            </div>

            <p
              className="
                mt-4 text-xs
                leading-relaxed
                text-white/55
              "
            >
              Illustrative material studies.
              Not engineering measurements
              or product certification data.
            </p>
          </div>

          {/* Material information */}

          <div className="min-w-0 lg:pt-4">
            <h3
              data-material-copy
              className="
                font-display
                text-[clamp(2.4rem,4vw,4.25rem)]
                leading-[1.1]
                tracking-[-0.03em]
              "
            >
              {material.title}
            </h3>

            <p
              data-material-copy
              className="
                mt-5 text-sm
                leading-[1.9]
                text-white/75
                md:text-base
              "
            >
              {material.description}
            </p>

            <div className="mt-8">
              <h4
                className="
                  mb-3 font-interface
                  text-base font-medium
                "
                style={{
                  color: material.accent,
                }}
              >
                Material characteristics
              </h4>

              <div
                className="
                  divide-y divide-white/15
                  border-y border-white/15
                "
              >
                {material.properties.map(
                  (property) => (
                    <div
                      key={property}
                      className="
                        py-3 font-interface
                        text-sm
                        text-white/85
                      "
                    >
                      {property}
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="mt-7">
              <h4
                className="
                  font-interface
                  text-base font-medium
                "
                style={{
                  color: material.accent,
                }}
              >
                Applications
              </h4>

              <p
                className="
                  mt-3 text-sm
                  leading-relaxed
                  text-white/70
                "
              >
                {material.applications.join(", ")}
              </p>
            </div>

            <Button
              href={material.href}
              variant="secondary"
              className="mt-8"
            >
              Explore equipment
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}