"use client";

import { useId } from "react";

import {
  tennisRacketDefinition,
} from "@/data/custom-studio/tennis-racket";

import type {
  DrawingProps,
} from "@/types/customization";

export default function CustomRacket({
  configuration,
  view,
  showGuides,
}: DrawingProps) {
  const uid = useId();

  const gridId = `${uid}-grid`;
  const frameId = `${uid}-frame`;
  const gripId = `${uid}-grip`;
  const stringsId = `${uid}-strings`;

  const dimensions = configuration.dimensions;

  const length = dimensions.length ?? 27;
  const headSize = dimensions.headSize ?? 100;
  const gripSize = dimensions.gripSize ?? 4.375;
  const beamWidth = dimensions.beamWidth ?? 23;
  const tension = dimensions.tension ?? 52;
  const weight = dimensions.weight ?? 300;

  const colour =
    tennisRacketDefinition.colours.find(
      (item) => item.id === configuration.colour
    ) ?? tennisRacketDefinition.colours[0];

  const material =
    tennisRacketDefinition.materials.find(
      (item) => item.id === configuration.material
    ) ?? tennisRacketDefinition.materials[0];

  const centerX = 350;

  const profileScale =
    configuration.profile === "power"
      ? 1.08
      : configuration.profile === "control"
        ? 0.94
        : 1;

  const headScale = Math.sqrt(headSize / 100);

  const radiusX =
    115 * headScale * profileScale;

  const radiusY = 145 * headScale;

  const centerY = 100 + radiusY;

  const totalHeight = length * 21;

  const bottom = 100 + totalHeight;

  const handleWidth = gripSize * 6;

  const handleTop = bottom - 145;

  const frameThickness = beamWidth * 0.55;

  const innerX = radiusX - frameThickness;
  const innerY = radiusY - frameThickness;

  return (
    <svg
      viewBox="0 0 700 760"
      className="block h-full w-full"
      role="img"
      aria-label="Interactive custom tennis racket"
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
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity=".06"
          />
        </pattern>

        <linearGradient id={frameId}>
          <stop
            offset="0%"
            stopColor={material.color}
          />

          <stop
            offset="25%"
            stopColor={colour.value}
          />

          <stop
            offset="80%"
            stopColor={colour.value}
          />

          <stop
            offset="100%"
            stopColor={material.color}
          />
        </linearGradient>

        <pattern
          id={gripId}
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <rect
            width="12"
            height="12"
            fill="#171917"
          />

          <path
            d="M0 0L12 6M0 12L12 18"
            stroke="#FFFFFF"
            strokeOpacity=".2"
          />
        </pattern>

        <clipPath id={stringsId}>
          <ellipse
            cx={centerX}
            cy={centerY}
            rx={innerX}
            ry={innerY}
          />
        </clipPath>
      </defs>

      <rect
        width="700"
        height="760"
        fill={`url(#${gridId})`}
      />

      {view === "front" ? (
        <>
          {/* Racket frame */}

          <ellipse
            cx={centerX}
            cy={centerY}
            rx={radiusX}
            ry={radiusY}
            fill="none"
            stroke={`url(#${frameId})`}
            strokeWidth={frameThickness * 2}
          />

          <ellipse
            cx={centerX}
            cy={centerY}
            rx={radiusX + frameThickness}
            ry={radiusY + frameThickness}
            fill="none"
            stroke="#B49A70"
            strokeWidth=".8"
          />

          {/* String bed */}

          <g
            clipPath={`url(#${stringsId})`}
            stroke="#D8DAD5"
            strokeWidth=".9"
            opacity=".8"
          >
            {Array.from(
              { length: 17 },
              (_, index) => {
                const x =
                  centerX -
                  innerX +
                  (index / 16) * innerX * 2;

                return (
                  <path
                    key={`v-${index}`}
                    d={`
                      M${x} ${centerY - innerY}
                      V${centerY + innerY}
                    `}
                  />
                );
              }
            )}

            {Array.from(
              { length: 20 },
              (_, index) => {
                const y =
                  centerY -
                  innerY +
                  (index / 19) * innerY * 2;

                return (
                  <path
                    key={`h-${index}`}
                    d={`
                      M${centerX - innerX} ${y}
                      H${centerX + innerX}
                    `}
                  />
                );
              }
            )}
          </g>

          {/* Throat geometry */}

          <path
            d={`
              M${centerX - radiusX * 0.58}
                ${centerY + radiusY * 0.82}

              Q${centerX - 40}
                ${handleTop - 35}
                ${centerX - 12}
                ${handleTop}

              H${centerX + 12}

              Q${centerX + 40}
                ${handleTop - 35}
                ${centerX + radiusX * 0.58}
                ${centerY + radiusY * 0.82}
            `}
            fill="none"
            stroke={`url(#${frameId})`}
            strokeWidth={frameThickness * 1.4}
            strokeLinejoin="round"
          />

          <text
            x={centerX}
            y={centerY}
            textAnchor="middle"
            fill="#D8C39D"
            fontSize="26"
            fontWeight="600"
            opacity=".7"
          >
            FW
          </text>
        </>
      ) : (
        <>
          {/* Side frame */}

          <rect
            x={centerX - frameThickness / 2}
            y="100"
            width={frameThickness}
            height={radiusY * 2}
            rx={frameThickness / 2}
            fill={`url(#${frameId})`}
            stroke="#B49A70"
          />

          <path
            d={`
              M${centerX} ${100 + radiusY * 2}
              V${handleTop}
            `}
            stroke={colour.value}
            strokeWidth={frameThickness * 0.85}
          />
        </>
      )}

      {/* Handle */}

      <rect
        x={centerX - handleWidth / 2}
        y={handleTop}
        width={handleWidth}
        height="145"
        rx="5"
        fill={`url(#${gripId})`}
        stroke="#B49A70"
        strokeWidth=".8"
      />

      <rect
        x={centerX - handleWidth / 2 - 3}
        y={bottom - 10}
        width={handleWidth + 6}
        height="10"
        rx="2"
        fill={colour.value}
        stroke="#B49A70"
      />

      {configuration.engraving && (
        <text
          x={centerX + 30}
          y={handleTop + 75}
          transform={`
            rotate(
              -90
              ${centerX + 30}
              ${handleTop + 75}
            )
          `}
          fill="#E5D3AF"
          textAnchor="middle"
          fontSize="11"
        >
          {configuration.engraving}
        </text>
      )}

      {/* Measurements */}

      {showGuides && (
        <g
          fill="#D8C39D"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          <g
            stroke="#B49A70"
            strokeWidth=".8"
            fill="none"
          >
            <path
              d={`
                M145 100V${bottom}
                M135 100H175
                M135 ${bottom}H175
              `}
            />

            <path
              d={`
                M${centerX + radiusX + 20}
                  ${centerY}

                L550 ${centerY - 35}
                H660
              `}
            />

            <path
              d={`
                M${centerX + 25}
                  ${handleTop + 40}

                H550
              `}
            />
          </g>

          <text
            x="125"
            y={(100 + bottom) / 2}
            textAnchor="middle"
            transform={`
              rotate(
                -90
                125
                ${(100 + bottom) / 2}
              )
            `}
          >
            {length} IN OVERALL
          </text>

          <text
            x="660"
            y={centerY - 45}
            textAnchor="end"
          >
            {headSize} INÂ² HEAD
          </text>

          <text
            x="550"
            y={handleTop + 30}
            textAnchor="end"
          >
            {gripSize} IN GRIP
          </text>

          <text x="30" y="35">
            GAMEON RACKET STUDY
          </text>

          <text
            x="670"
            y="35"
            textAnchor="end"
          >
            {view.toUpperCase()} VIEW
          </text>

          <text x="30" y="720">
            TENSION: {tension} LBS
          </text>

          <text
            x="670"
            y="720"
            textAnchor="end"
          >
            TARGET: {weight} G
          </text>

          <text
            x="350"
            y="745"
            textAnchor="middle"
            fontSize="10"
            opacity=".65"
          >
            ILLUSTRATIVE FRAME CONFIGURATION
          </text>
        </g>
      )}
    </svg>
  );
}