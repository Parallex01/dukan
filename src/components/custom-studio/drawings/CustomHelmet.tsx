"use client";

import { useId } from "react";

import {
  cricketHelmetDefinition,
} from "@/data/custom-studio/cricket-helmet";

import type {
  DrawingProps,
} from "@/types/customization";

export default function CustomHelmet({
  configuration,
  view,
  showGuides,
}: DrawingProps) {
  const uid = useId();

  const gridId = `${uid}-grid`;
  const shellId = `${uid}-shell`;
  const steelId = `${uid}-steel`;
  const textureId = `${uid}-texture`;

  const dimensions = configuration.dimensions;

  const circumference =
    dimensions.circumference ?? 58;

  const shellWidth =
    dimensions.shellWidth ?? 200;

  const padding =
    dimensions.padding ?? 15;

  const weight =
    dimensions.weight ?? 850;

  const colour =
    cricketHelmetDefinition.colours.find(
      (item) => item.id === configuration.colour
    ) ?? cricketHelmetDefinition.colours[0];

  const material =
    cricketHelmetDefinition.materials.find(
      (item) => item.id === configuration.material
    ) ?? cricketHelmetDefinition.materials[0];

  const performance =
    configuration.profile === "performance";

  const scaleX = shellWidth / 200;
  const scaleY = circumference / 58;

  const frontShell = `
    M155 345
    C120 220 180 125 350 120
    C520 125 580 220 545 345
    Q350 310 155 345Z
  `;

  const sideShell = `
    M145 365
    C85 200 190 105 345 120
    Q480 130 515 255
    L500 320
    L395 330
    L335 405
    L175 405Z
  `;

  const shellPath =
    view === "front"
      ? frontShell
      : sideShell;

  return (
    <svg
      viewBox="0 0 700 760"
      className="block h-full w-full"
      role="img"
      aria-label="Custom cricket helmet preview"
    >
      <defs>
        <pattern
          id={gridId}
          width="30"
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M30 0H0V30"
            stroke="#FFFFFF"
            strokeOpacity=".06"
            fill="none"
          />
        </pattern>

        <linearGradient
          id={shellId}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor={material.color}
          />

          <stop
            offset="35%"
            stopColor={colour.value}
          />

          <stop
            offset="100%"
            stopColor={colour.value}
          />
        </linearGradient>

        <linearGradient id={steelId}>
          <stop
            offset="0%"
            stopColor="#737A76"
          />
          <stop
            offset="45%"
            stopColor="#DDE1DE"
          />
          <stop
            offset="100%"
            stopColor="#818984"
          />
        </linearGradient>

        <pattern
          id={textureId}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0L8 8M8 0L0 8"
            stroke="#FFFFFF"
            strokeOpacity=".12"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect
        width="700"
        height="760"
        fill={`url(#${gridId})`}
      />

      <g
        transform={`
          translate(350 350)
          scale(${scaleX} ${scaleY})
          translate(-350 -350)
        `}
      >
        {/* Helmet shell */}

        <path
          d={shellPath}
          fill={`url(#${shellId})`}
          stroke="#B49A70"
          strokeWidth="1.4"
        />

        {configuration.material === "carbon" && (
          <path
            d={shellPath}
            fill={`url(#${textureId})`}
          />
        )}

        {view === "front" ? (
          <>
            {/* Padding */}

            <path
              d="M175 333Q350 295 525 333"
              stroke="#101210"
              strokeWidth={padding * 1.5}
              fill="none"
            />

            {/* Peak */}

            <path
              d="
                M155 345
                Q350 305 545 345
                L570 365
                Q350 342 130 365Z
              "
              fill={colour.value}
              stroke="#B49A70"
            />

            {/* Grille */}

            <g
              fill="none"
              stroke={`url(#${steelId})`}
              strokeWidth="7"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path
                d="
                  M170 365
                  L195 525
                  Q350 565 505 525
                  L530 365
                "
              />

              <path d="M185 410Q350 445 515 410" />
              <path d="M190 465Q350 500 510 465" />

              {[230, 290, 350, 410, 470].map(
                (x) => (
                  <path
                    key={x}
                    d={`
                      M${x} 365
                      L${350 + (x - 350) * 0.85} 540
                    `}
                  />
                )
              )}
            </g>

            {/* Shell ventilation */}

            {performance && (
              <g fill="#101210">
                <rect
                  x="260"
                  y="175"
                  width="12"
                  height="40"
                  rx="6"
                />

                <rect
                  x="344"
                  y="160"
                  width="12"
                  height="40"
                  rx="6"
                />

                <rect
                  x="428"
                  y="175"
                  width="12"
                  height="40"
                  rx="6"
                />
              </g>
            )}

            <text
              x="350"
              y="270"
              textAnchor="middle"
              fill="#E5D3AF"
              fontSize="17"
              fontWeight="600"
              letterSpacing="2"
            >
              GAMEON
            </text>

            <text
              x="350"
              y="295"
              textAnchor="middle"
              fill="#E5D3AF"
              fontSize="13"
            >
              {configuration.engraving}
            </text>
          </>
        ) : (
          <>
            {/* Side padding */}

            <path
              d="M160 390H325L385 325"
              stroke="#101210"
              strokeWidth={padding * 1.5}
              fill="none"
            />

            {/* Peak */}

            <path
              d="
                M395 315
                L590 340
                L580 365
                L385 345Z
              "
              fill={colour.value}
              stroke="#B49A70"
            />

            {/* Side grille */}

            <g
              fill="none"
              stroke={`url(#${steelId})`}
              strokeWidth="7"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path
                d="
                  M385 365H580
                  L540 530H310Z
                "
              />

              <path d="M360 420H565" />
              <path d="M335 475H552" />

              <path d="M430 365L380 530" />
              <path d="M485 365L440 530" />
              <path d="M540 365L500 530" />
            </g>

            {/* Ear protection */}

            <circle
              cx="250"
              cy="350"
              r="44"
              fill="#171917"
              stroke="#B49A70"
              strokeWidth="2"
            />

            <circle
              cx="250"
              cy="350"
              r="25"
              fill="#343934"
            />

            {performance && (
              <g
                stroke="#101210"
                strokeWidth="12"
                strokeLinecap="round"
              >
                <path d="M205 195L195 225" />
                <path d="M240 180L230 210" />
                <path d="M275 175L265 205" />
              </g>
            )}

            <text
              x="300"
              y="265"
              textAnchor="middle"
              fill="#E5D3AF"
              fontSize="15"
              fontWeight="600"
            >
              GAMEON
            </text>

            <text
              x="300"
              y="287"
              textAnchor="middle"
              fill="#E5D3AF"
              fontSize="12"
            >
              {configuration.engraving}
            </text>
          </>
        )}
      </g>

      {/* Technical measurements */}

      {showGuides && (
        <g
          fontFamily="IBM Plex Mono, monospace"
          fontSize="12"
          fill="#D8C39D"
        >
          <g
            stroke="#B49A70"
            strokeWidth=".8"
            fill="none"
          >
            <path d="M95 110V580M85 110H110M85 580H110" />

            <path
              d="
                M140 605V630
                M560 605V630
                M140 620H560
              "
            />

            <path d="M500 180L570 110H660" />
          </g>

          <text
            x="75"
            y="345"
            textAnchor="middle"
            transform="rotate(-90 75 345)"
          >
            {circumference} CM HEAD FIT
          </text>

          <text
            x="350"
            y="650"
            textAnchor="middle"
          >
            {shellWidth} MM REQUESTED WIDTH
          </text>

          <text
            x="660"
            y="100"
            textAnchor="end"
          >
            COMPOSITE SHELL
          </text>

          <text x="30" y="35">
            GAMEON HELMET STUDY
          </text>

          <text
            x="670"
            y="35"
            textAnchor="end"
          >
            {view.toUpperCase()} VIEW
          </text>

          <text x="30" y="705">
            PADDING: {padding} MM
          </text>

          <text
            x="670"
            y="705"
            textAnchor="end"
          >
            TARGET: {weight} G
          </text>

          <text
            x="350"
            y="740"
            textAnchor="middle"
            fontSize="10"
            opacity=".65"
          >
            CONCEPT ONLY â€” PROTECTIVE PERFORMANCE NOT VALIDATED
          </text>
        </g>
      )}
    </svg>
  );
}