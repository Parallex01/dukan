"use client";

import {
  useId,
  useRef,
  type KeyboardEvent,
} from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import type {
  BallPartId,
  BallView,
} from "@/data/engineering/ball-study";

gsap.registerPlugin(useGSAP);

interface BallTechnicalDrawingProps {
  view: BallView;
  selectedPart: BallPartId;
  showMeasurements: boolean;
  onSelectPart: (part: BallPartId) => void;
}

interface Annotation {
  id: BallPartId;
  label: string;
  x: number;
  y: number;
  endY: number;
}

const exteriorAnnotations: Annotation[] = [
  {
    id: "leather",
    label: "Leather casing",
    x: 340,
    y: 120,
    endY: 90,
  },

  {
    id: "seam",
    label: "Raised seam",
    x: 200,
    y: 240,
    endY: 270,
  },
];

const sectionalAnnotations: Annotation[] = [
  {
    id: "leather",
    label: "Leather casing",
    x: 330,
    y: 90,
    endY: 65,
  },

  {
    id: "yarn",
    label: "Wound fibre",
    x: 340,
    y: 150,
    endY: 140,
  },

  {
    id: "core",
    label: "Central core",
    x: 280,
    y: 195,
    endY: 210,
  },

  {
    id: "seam",
    label: "Raised seam",
    x: 200,
    y: 270,
    endY: 290,
  },
];

export default function BallTechnicalDrawing({
  view,
  selectedPart,
  showMeasurements,
  onSelectPart,
}: BallTechnicalDrawingProps) {
  const uid = useId();

  const svgRef = useRef<SVGSVGElement>(null);

  const isSection = view === "side";

  const annotations = isSection
    ? sectionalAnnotations
    : exteriorAnnotations;

  function id(name: string) {
    return `${uid}-${name}`;
  }

  function paint(name: string) {
    return `url(#${id(name)})`;
  }

  function activeStroke(part: BallPartId) {
    return selectedPart === part
      ? "#ead2a3"
      : "#a88d73";
  }

  function handleSelection(
    event: KeyboardEvent<SVGElement>,
    part: BallPartId
  ) {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      onSelectPart(part);
    }
  }

  function interactive(part: BallPartId) {
    return {
      "data-annotation": true,

      role: "button",

      tabIndex: 0,

      "aria-label": `Inspect ${part}`,

      "aria-pressed": selectedPart === part,

      onClick: () => onSelectPart(part),

      onKeyDown: (
        event: KeyboardEvent<SVGElement>
      ) => handleSelection(event, part),

      className: "cursor-pointer",
    };
  }

  useGSAP(
    () => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      const paths = gsap.utils.toArray<SVGPathElement>(
        "[data-draw-line]"
      );

      paths.forEach((path) => {
        const length = path.getTotalLength();

        gsap.fromTo(
          path,
          {
            strokeDasharray: length,
            strokeDashoffset: length,
          },
          {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: "power2.out",
            clearProps:
              "strokeDasharray,strokeDashoffset",
          }
        );
      });
    },
    {
      scope: svgRef,
      dependencies: [view, showMeasurements],
      revertOnUpdate: true,
    }
  );

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 640 420"
      preserveAspectRatio="xMidYMid meet"
      className="
        block
        h-full
        w-full
        max-w-full
        overflow-visible
      "
      aria-label="Illustrative cricket ball construction"
    >
      <defs>
        {/* Leather shading */}

        <radialGradient
          id={id("leather")}
          cx="29%"
          cy="22%"
          r="86%"
        >
          <stop
            offset="0%"
            stopColor="#b06369"
          />

          <stop
            offset="30%"
            stopColor="#93414d"
          />

          <stop
            offset="70%"
            stopColor="#662331"
          />

          <stop
            offset="100%"
            stopColor="#321019"
          />
        </radialGradient>

        {/* Leather grain */}

        <pattern
          id={id("grain")}
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M1 3L3 1M5 8L8 5M1 7L2 6"
            stroke="#e4b5a0"
            strokeWidth=".5"
            opacity=".18"
          />

          <path
            d="M5 1L7 2M2 5L4 6"
            stroke="#250c13"
            strokeWidth=".7"
            opacity=".25"
          />
        </pattern>

        {/* Wound yarn */}

        <pattern
          id={id("yarn")}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <rect
            width="6"
            height="6"
            fill="#a9936e"
          />

          <path
            d="M0 1H6M0 4H6"
            stroke="#6b5639"
            strokeWidth=".8"
          />

          <path
            d="M0 2H6M0 5H6"
            stroke="#d5c39b"
            strokeWidth=".5"
          />
        </pattern>

        {/* Cork texture */}

        <pattern
          id={id("cork")}
          width="15"
          height="13"
          patternUnits="userSpaceOnUse"
        >
          <rect
            width="15"
            height="13"
            fill="#b88855"
          />

          <path
            d="
              M1 3L4 1L6 4L3 6Z
              M8 9L12 5L14 10L11 12Z
            "
            fill="#805332"
            opacity=".75"
          />

          <path
            d="M7 1L10 3M1 10L4 12"
            stroke="#e2bb83"
            strokeWidth="1.2"
          />
        </pattern>

        <clipPath id={id("ball-clip")}>
          <circle r="145" />
        </clipPath>
      </defs>

      {/* Construction centre lines */}

      <g
        fill="none"
        stroke="#b49a70"
        strokeWidth=".7"
        opacity=".25"
        strokeDasharray="5 7"
      >
        <path d="M65 195H405" />

        <path d="M240 25V365" />
      </g>

      {/* Main cricket ball */}

      <g transform="translate(240 195)">
        <circle
          r="145"
          fill={paint("leather")}
          stroke={activeStroke("leather")}
          strokeWidth={
            selectedPart === "leather" ? 2.5 : 1
          }
          {...interactive("leather")}
        />

        <circle
          r="144"
          fill={paint("grain")}
          pointerEvents="none"
        />

        {/* Curved leather panel lines */}

        <g
          clipPath={paint("ball-clip")}
          pointerEvents="none"
        >
          <path
            d="M-90 -115Q-160 0 -90 115"
            fill="none"
            stroke="#3d1320"
            strokeWidth="1.5"
            opacity=".7"
          />

          {!isSection && (
            <path
              d="M90 -115Q160 0 90 115"
              fill="none"
              stroke="#3d1320"
              strokeWidth="1.5"
              opacity=".7"
            />
          )}
        </g>

        {/* Sectional construction */}

        {isSection && (
          <g>
            <path
              d="
                M0 -132
                A132 132 0 0 1 0 132
                Z
              "
              fill={paint("yarn")}
              stroke={activeStroke("yarn")}
              strokeWidth={
                selectedPart === "yarn" ? 3 : 1
              }
              {...interactive("yarn")}
            />

            {Array.from(
              { length: 9 },
              (_, index) => {
                const radius = 84 + index * 5;

                return (
                  <path
                    key={index}
                    d={`
                      M0 ${-radius}
                      A${radius} ${radius}
                      0 0 1 0 ${radius}
                    `}
                    fill="none"
                    stroke="#665136"
                    strokeWidth=".65"
                    opacity=".5"
                    pointerEvents="none"
                  />
                );
              }
            )}

            <path
              d="
                M0 -79
                A79 79 0 0 1 0 79
                Z
              "
              fill={paint("cork")}
              stroke={activeStroke("core")}
              strokeWidth={
                selectedPart === "core" ? 3 : 1
              }
              {...interactive("core")}
            />

            <path
              d="M0 -145V145"
              fill="none"
              stroke="#d8bd92"
              strokeWidth="1.3"
              pointerEvents="none"
            />
          </g>
        )}

        {/* Raised central seam */}

        <g {...interactive("seam")}>
          <path
            d="
              M-24 -142
              Q-87 0 -24 142
            "
            fill="none"
            stroke="#310d17"
            strokeWidth="11"
            strokeLinecap="round"
          />

          <path
            d="
              M-24 -142
              Q-87 0 -24 142
            "
            fill="none"
            stroke="#9e5961"
            strokeWidth="5"
            strokeLinecap="round"
          />

          <path
            d="
              M-24 -142
              Q-87 0 -24 142
            "
            fill="none"
            stroke="transparent"
            strokeWidth="32"
          />

          {/* Individual stitch rows */}

          {Array.from(
            { length: 37 },
            (_, index) => {
              const t = (index + 1) / 38;

              const y = -142 + t * 284;

              const x =
                -24 - 126 * t * (1 - t);

              return (
                <g key={index}>
                  <path
                    d={`
                      M${x - 13} ${y - 2}
                      l8 4
                    `}
                    fill="none"
                    stroke={
                      selectedPart === "seam"
                        ? "#f2ddbb"
                        : "#cbb494"
                    }
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  <path
                    d={`
                      M${x + 5} ${y - 2}
                      l8 4
                    `}
                    fill="none"
                    stroke={
                      selectedPart === "seam"
                        ? "#f2ddbb"
                        : "#cbb494"
                    }
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>
              );
            }
          )}
        </g>
      </g>

      {/* Technical annotations */}

      {annotations.map((annotation) => {
        const active =
          selectedPart === annotation.id;

        return (
          <g
            key={annotation.id}
            {...interactive(annotation.id)}
          >
            <path
              data-draw-line
              d={`
                M${annotation.x} ${annotation.y}
                H405
                L435 ${annotation.endY}
                H620
              `}
              fill="none"
              stroke={
                active
                  ? "#d8bd92"
                  : "#a88d73"
              }
              strokeWidth={
                active ? 1.5 : .8
              }
              opacity={
                active ? 1 : .65
              }
            />

            <path
              d={`
                M${annotation.x} ${annotation.y}
                H405
                L435 ${annotation.endY}
                H620
              `}
              fill="none"
              stroke="transparent"
              strokeWidth="22"
            />

            <text
              x="440"
              y={annotation.endY - 10}
              fontSize="15"
              fontFamily="Jost, sans-serif"
              fill={
                active
                  ? "#ffffff"
                  : "#b9b0a0"
              }
            >
              {annotation.label}
            </text>
          </g>
        );
      })}

      {/* Measurement guides */}

      {showMeasurements && (
        <g
          fill="none"
          stroke="#b49a70"
          strokeWidth=".9"
        >
          <path
            data-draw-line
            d="
              M95 345V385
              M385 345V385
              M95 375H385
            "
          />

          <path
            d="
              M89 381L101 369
              M379 381L391 369
            "
          />

          <text
            x="240"
            y="399"
            textAnchor="middle"
            fontSize="11"
            letterSpacing="1.3"
            fill="#b49a70"
            stroke="none"
            fontFamily="IBM Plex Mono, monospace"
          >
            BALL DIAMETER
          </text>
        </g>
      )}

      <text
        x="620"
        y="414"
        textAnchor="end"
        fontSize="8"
        fill="#b49a70"
        opacity=".75"
        fontFamily="IBM Plex Mono, monospace"
      >
        ILLUSTRATIVE / NOT TO SCALE
      </text>
    </svg>
  );
}