"use client";

import { useId } from "react";

import {
  cricketBatDefinition,
} from "@/data/custom-studio/cricket-bat";

import type {
  DrawingProps,
} from "@/types/customization";

export default function CustomBat({
  configuration,
  view,
  showGuides,
}: DrawingProps) {
  const uid = useId();

  const woodId = `${uid}-wood`;
  const gripId = `${uid}-grip`;
  const textureId = `${uid}-texture`;
  const gridId = `${uid}-grid`;
  const bladeClipId = `${uid}-blade`;

  const dimensions =
    configuration.dimensions;

  const length =
    dimensions.length ?? 85;

  const bladeWidth =
    dimensions.bladeWidth ?? 106;

  const handleLength =
    dimensions.handleLength ?? 28;

  const edgeThickness =
    dimensions.edgeThickness ?? 36;

  const weight =
    dimensions.weight ?? 1180;

  const material =
    cricketBatDefinition.materials.find(
      (item) =>
        item.id === configuration.material
    ) ?? cricketBatDefinition.materials[0];

  const colour =
    cricketBatDefinition.colours.find(
      (item) =>
        item.id === configuration.colour
    ) ?? cricketBatDefinition.colours[0];

  const profile =
    configuration.profile;

  const scale = 6;

  const centerX = 350;

  const totalHeight = length * scale;

  const top =
    (720 - totalHeight) / 2;

  const bottom =
    top + totalHeight;

  const handleBottom =
    top + handleLength * scale;

  const halfWidth =
    bladeWidth * 0.6;

  const shoulderY =
    handleBottom + 55;

  const left =
    centerX - halfWidth;

  const right =
    centerX + halfWidth;

  const edge =
    edgeThickness * 1.2;

  const profileDepth =
    profile === "power"
      ? 35
      : profile === "lightweight"
        ? 12
        : 23;

  const bladePath =
    view === "front"
      ? `
        M ${centerX - 12} ${handleBottom - 5}

        Q ${centerX - 15} ${handleBottom + 15}
          ${left + 15} ${shoulderY - 12}

        Q ${left} ${shoulderY}
          ${left} ${shoulderY + 28}

        L ${left + 3} ${bottom - 14}

        Q ${centerX} ${bottom + 8}
          ${right - 3} ${bottom - 14}

        L ${right} ${shoulderY + 28}

        Q ${right} ${shoulderY}
          ${right - 15} ${shoulderY - 12}

        Q ${centerX + 15} ${handleBottom + 15}
          ${centerX + 12} ${handleBottom - 5}

        Z
      `
      : `
        M ${centerX - 10} ${handleBottom - 5}

        L ${centerX - 10} ${bottom - 8}

        Q ${centerX + edge / 2} ${bottom + 5}
          ${centerX + edge} ${bottom - 10}

        Q ${centerX + edge + profileDepth}
          ${bottom - 110}
          ${centerX + edge + profileDepth}
          ${shoulderY + 90}

        Q ${centerX + edge}
          ${shoulderY}
          ${centerX + 10}
          ${handleBottom - 5}

        Z
      `;

  return (
    <svg
      viewBox="0 0 700 760"
      className="block h-full w-full"
      role="img"
      aria-label="Interactive custom cricket bat drawing"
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
            strokeOpacity=".065"
            strokeWidth=".8"
          />
        </pattern>

        <linearGradient
          id={woodId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            stopColor="#A98A5C"
          />

          <stop
            offset="18%"
            stopColor={material.color}
          />

          <stop
            offset="48%"
            stopColor="#EBD6B1"
          />

          <stop
            offset="82%"
            stopColor={material.color}
          />

          <stop
            offset="100%"
            stopColor="#B79768"
          />
        </linearGradient>

        <linearGradient id={gripId}>
          <stop
            offset="0%"
            stopColor={colour.value}
          />

          <stop
            offset="50%"
            stopColor={colour.value}
          />

          <stop
            offset="100%"
            stopColor="#111111"
            stopOpacity=".75"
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
            strokeOpacity=".18"
            strokeWidth=".7"
          />
        </pattern>

        <clipPath id={bladeClipId}>
          <path d={bladePath} />
        </clipPath>
      </defs>

      {/* Technical background */}

      <rect
        width="700"
        height="760"
        fill={`url(#${gridId})`}
      />

      {showGuides && (
        <path
          d="M350 30V700"
          stroke="#B49A70"
          strokeOpacity=".3"
          strokeDasharray="6 8"
          fill="none"
        />
      )}

      {/* Handle */}

      <g>
        <rect
          x={centerX - 11}
          y={top}
          width="22"
          height={handleLength * scale + 20}
          rx="7"
          fill="#BDA47D"
        />

        <rect
          x={centerX - 17}
          y={top}
          width="34"
          height={handleLength * scale - 12}
          rx="8"
          fill={`url(#${gripId})`}
          stroke="#C6B08A"
          strokeWidth=".8"
        />

        <rect
          x={centerX - 17}
          y={top}
          width="34"
          height={handleLength * scale - 12}
          rx="8"
          fill={`url(#${textureId})`}
        />

        <rect
          x={centerX - 18}
          y={top}
          width="36"
          height="9"
          rx="3"
          fill={colour.value}
          stroke="#B49A70"
          strokeWidth=".6"
        />
      </g>

      {/* Dynamic blade geometry */}

      <path
        d={bladePath}
        fill={`url(#${woodId})`}
        stroke="#E8D3AD"
        strokeWidth="1.5"
      />

      {/* Natural willow grain */}

      <g clipPath={`url(#${bladeClipId})`}>
        {Array.from(
          { length: 18 },
          (_, index) => {
            const x =
              centerX - 85 + index * 10;

            return (
              <path
                key={index}
                d={`
                  M ${x} ${handleBottom}

                  Q ${x + Math.sin(index) * 5}
                    ${(handleBottom + bottom) / 2}
                    ${x + Math.cos(index) * 3}
                    ${bottom + 10}
                `}
                stroke="#8C693E"
                strokeWidth={
                  index % 3 === 0 ? 1 : 0.5
                }
                opacity=".35"
                fill="none"
              />
            );
          }
        )}
      </g>

      {/* Branding */}

      {view === "front" && (
        <g>
          <path
            d={`
              M ${centerX - 40} ${shoulderY + 18}
              H ${centerX + 40}
              L ${centerX + 31} ${shoulderY + 76}
              H ${centerX - 31}
              Z
            `}
            fill="#142820"
            stroke="#B49A70"
            strokeWidth="1"
          />

          <text
            x={centerX}
            y={shoulderY + 39}
            fill="#E5D3AF"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            letterSpacing="1"
          >
            GAMEON
          </text>

          <text
            x={centerX}
            y={shoulderY + 55}
            fill="#E5D3AF"
            textAnchor="middle"
            fontSize="7"
            letterSpacing="2"
          >
            CUSTOM
          </text>

          {configuration.engraving && (
            <text
              x={centerX}
              y={bottom - 40}
              fill="#501C29"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              letterSpacing=".5"
              textLength={
                configuration.engraving.length > 12
                  ? halfWidth * 1.6
                  : undefined
              }
              lengthAdjust="spacingAndGlyphs"
            >
              {configuration.engraving.slice(
                0,
                18
              )}
            </text>
          )}
        </g>
      )}

      {/* Measurement guides */}

      {showGuides && (
        <g
          fontFamily="IBM Plex Mono, monospace"
          fontSize="12"
        >
          <g
            stroke="#B49A70"
            strokeWidth=".9"
            fill="none"
          >
            {/* Overall length */}

            <path
              d={`
                M 145 ${top}
                H ${centerX - 30}

                M 145 ${bottom}
                H ${left - 10}

                M 155 ${top}
                V ${bottom}

                M 150 ${top + 5}
                L 160 ${top - 5}

                M 150 ${bottom + 5}
                L 160 ${bottom - 5}
              `}
            />

            {/* Handle measurement */}

            <path
              d={`
                M ${centerX + 25} ${top}
                H 480

                M ${centerX + 25} ${handleBottom}
                H 480

                M 470 ${top}
                V ${handleBottom}
              `}
              strokeDasharray="4 4"
            />

            {/* Blade width */}

            {view === "front" && (
              <path
                d={`
                  M ${left} ${bottom + 12}
                  V ${bottom + 48}

                  M ${right} ${bottom + 12}
                  V ${bottom + 48}

                  M ${left} ${bottom + 38}
                  H ${right}
                `}
              />
            )}

            {/* Side profile */}

            {view === "side" && (
              <path
                d={`
                  M ${centerX - 10}
                    ${bottom + 35}

                  H ${centerX + edge}
                `}
              />
            )}
          </g>

          <g fill="#D8C39D">
            <text
              x="137"
              y={(top + bottom) / 2}
              textAnchor="middle"
              transform={`
                rotate(
                  -90
                  137
                  ${(top + bottom) / 2}
                )
              `}
            >
              {length} CM OVERALL
            </text>

            <text
              x="485"
              y={(top + handleBottom) / 2}
            >
              {handleLength} CM
            </text>

            {view === "front" ? (
              <text
                x={centerX}
                y={bottom + 60}
                textAnchor="middle"
              >
                {bladeWidth} MM
              </text>
            ) : (
              <text
                x={centerX + edge / 2}
                y={bottom + 55}
                textAnchor="middle"
              >
                {edgeThickness} MM EDGE
              </text>
            )}

            <text
              x="35"
              y="35"
              fontSize="11"
              letterSpacing="1"
            >
              GAMEON CUSTOM STUDIO
            </text>

            <text
              x="665"
              y="35"
              textAnchor="end"
              fontSize="11"
            >
              {view.toUpperCase()} VIEW
            </text>

            <text x="35" y="715">
              TARGET WEIGHT: {weight} G
            </text>

            <text
              x="665"
              y="715"
              textAnchor="end"
            >
              {profile.toUpperCase()} PROFILE
            </text>

            <text
              x="350"
              y="742"
              textAnchor="middle"
              fontSize="10"
              opacity=".65"
            >
              ILLUSTRATIVE CONFIGURATION
            </text>
          </g>
        </g>
      )}
    </svg>
  );
}