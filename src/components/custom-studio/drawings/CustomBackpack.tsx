"use client";

import { useId } from "react";

import {
  backpackDefinition,
} from "@/data/custom-studio/backpack";

import type {
  DrawingProps,
} from "@/types/customization";

export default function CustomBackpack({
  configuration,
  view,
  showGuides,
}: DrawingProps) {
  const uid = useId();

  const gridId = `${uid}-grid`;
  const bodyId = `${uid}-body`;
  const fabricId = `${uid}-fabric`;

  const dimensions = configuration.dimensions;

  const capacity = dimensions.capacity ?? 45;
  const torsoLength = dimensions.torsoLength ?? 48;
  const width = dimensions.width ?? 32;
  const depth = dimensions.depth ?? 24;
  const pockets = dimensions.pockets ?? 3;

  const colour =
    backpackDefinition.colours.find(
      (item) => item.id === configuration.colour
    ) ?? backpackDefinition.colours[0];

  const material =
    backpackDefinition.materials.find(
      (item) => item.id === configuration.material
    ) ?? backpackDefinition.materials[0];

  const expedition =
    configuration.profile === "expedition";

  const trekking =
    configuration.profile === "trekking";

  const centerX = 350;

  const packHeight =
    300 + capacity * 2.8;

  const packWidth =
    view === "front"
      ? width * 8
      : depth * 8;

  const left =
    centerX - packWidth / 2;

  const right =
    centerX + packWidth / 2;

  const top =
    380 - packHeight / 2;

  const bottom =
    top + packHeight;

  const pocketWidth =
    packWidth * 0.65;

  const pocketHeight =
    packHeight * 0.28;

  return (
    <svg
      viewBox="0 0 700 760"
      className="block h-full w-full"
      role="img"
      aria-label="Interactive custom expedition backpack"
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

        <linearGradient id={bodyId}>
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
            stopColor="#202A22"
          />
        </linearGradient>

        <pattern
          id={fabricId}
          width={
            configuration.material === "canvas"
              ? 4
              : 8
          }
          height={
            configuration.material === "canvas"
              ? 4
              : 8
          }
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M8 0H0V8"
            stroke="#FFFFFF"
            strokeOpacity=".12"
            fill="none"
            strokeWidth=".6"
          />
        </pattern>
      </defs>

      <rect
        width="700"
        height="760"
        fill={`url(#${gridId})`}
      />

      {/* Carry handle */}

      <path
        d={`
          M${centerX - 30} ${top + 10}
          V${top - 30}

          Q${centerX} ${top - 48}
            ${centerX + 30} ${top - 30}

          V${top + 10}
        `}
        stroke="#171917"
        strokeWidth="13"
        fill="none"
        strokeLinecap="round"
      />

      {/* Side harness */}

      {view === "side" && (
        <g
          fill="none"
          stroke="#171917"
          strokeLinecap="round"
        >
          <path
            d={`
              M${left + 15} ${top + 45}

              Q${left - 100}
                ${top + torsoLength * 3}
                ${left - 25}
                ${bottom - 40}
            `}
            strokeWidth="28"
          />

          <path
            d={`
              M${left + 10}
                ${bottom - 75}

              Q${left - 65}
                ${bottom - 55}
                ${left - 75}
                ${bottom - 10}
            `}
            strokeWidth="35"
          />
        </g>
      )}

      {/* Main body */}

      <rect
        x={left}
        y={top}
        width={packWidth}
        height={packHeight}
        rx="38"
        fill={`url(#${bodyId})`}
        stroke="#B49A70"
        strokeWidth="1.3"
      />

      <rect
        x={left}
        y={top}
        width={packWidth}
        height={packHeight}
        rx="38"
        fill={`url(#${fabricId})`}
      />

      {/* Top compartment */}

      <path
        d={`
          M${left + 8} ${top + 90}

          Q${centerX} ${top + 105}
            ${right - 8} ${top + 90}
        `}
        stroke="#171917"
        strokeWidth="7"
        fill="none"
      />

      <rect
        x={centerX - 5}
        y={top + 95}
        width="10"
        height="25"
        rx="2"
        fill="#B49A70"
      />

      {view === "front" ? (
        <>
          {/* Main external pocket */}

          <rect
            x={centerX - pocketWidth / 2}
            y={bottom - pocketHeight - 45}
            width={pocketWidth}
            height={pocketHeight}
            rx="16"
            fill={colour.value}
            stroke="#B49A70"
            strokeWidth=".8"
          />

          <path
            d={`
              M${centerX - pocketWidth / 2 + 10}
                ${bottom - pocketHeight - 20}

              H${centerX + pocketWidth / 2 - 10}
            `}
            stroke="#171917"
            strokeWidth="5"
          />

          {/* Side storage */}

          {pockets >= 2 && (
            <rect
              x={left - 22}
              y={bottom - 150}
              width="45"
              height="120"
              rx="10"
              fill={colour.value}
              stroke="#B49A70"
              strokeWidth=".7"
            />
          )}

          {pockets >= 3 && (
            <rect
              x={right - 23}
              y={bottom - 150}
              width="45"
              height="120"
              rx="10"
              fill={colour.value}
              stroke="#B49A70"
              strokeWidth=".7"
            />
          )}

          {/* Additional pockets */}

          {pockets >= 4 && (
            <rect
              x={centerX - pocketWidth / 2}
              y={top + 135}
              width={pocketWidth}
              height="45"
              rx="7"
              fill={colour.value}
              stroke="#B49A70"
              strokeWidth=".7"
            />
          )}

          {pockets >= 5 && (
            <rect
              x={centerX - pocketWidth / 2}
              y={top + 190}
              width={pocketWidth}
              height="45"
              rx="7"
              fill={colour.value}
              stroke="#B49A70"
              strokeWidth=".7"
            />
          )}

          {/* Vertical webbing */}

          {[left + 25, right - 25].map(
            (x) => (
              <g key={x}>
                <path
                  d={`
                    M${x} ${top + 30}
                    V${bottom - 20}
                  `}
                  stroke="#171917"
                  strokeWidth="13"
                />

                {Array.from(
                  { length: 7 },
                  (_, index) => (
                    <path
                      key={index}
                      d={`
                        M${x - 5}
                          ${top + 60 + index * 38}

                        H${x + 5}
                      `}
                      stroke="#777D77"
                      strokeWidth="1"
                    />
                  )
                )}
              </g>
            )
          )}
        </>
      ) : (
        <>
          {pockets >= 2 && (
            <rect
              x={left + 15}
              y={bottom - 155}
              width={packWidth * 0.7}
              height="120"
              rx="12"
              fill={colour.value}
              stroke="#B49A70"
              strokeWidth=".8"
            />
          )}

          <path
            d={`
              M${left + 15} ${top + 110}
              V${bottom - 20}
            `}
            stroke="#171917"
            strokeWidth="10"
          />
        </>
      )}

      {/* Compression straps */}

      {(trekking || expedition) && (
        <g>
          {[0.35, 0.72].map((position) => {
            const y =
              top + packHeight * position;

            return (
              <g key={position}>
                <path
                  d={`M${left} ${y}H${right}`}
                  stroke="#171917"
                  strokeWidth="12"
                />

                <rect
                  x={centerX - 13}
                  y={y - 10}
                  width="26"
                  height="20"
                  rx="3"
                  fill="#343934"
                  stroke="#B49A70"
                  strokeWidth=".7"
                />
              </g>
            );
          })}
        </g>
      )}

      {expedition && (
        <path
          d={`
            M${left + 20} ${bottom - 20}

            Q${left - 50}
              ${bottom + 15}
              ${left - 65}
              ${bottom - 35}

            M${right - 20} ${bottom - 20}

            Q${right + 50}
              ${bottom + 15}
              ${right + 65}
              ${bottom - 35}
          `}
          stroke="#171917"
          strokeWidth="20"
          fill="none"
          strokeLinecap="round"
        />
      )}

      {/* Branding patch */}

      <rect
        x={centerX - 52}
        y={top + 28}
        width="104"
        height="38"
        rx="2"
        fill="#171917"
        stroke="#B49A70"
        strokeWidth=".7"
      />

      <text
        x={centerX}
        y={top + 44}
        textAnchor="middle"
        fill="#E5D3AF"
        fontSize="11"
        fontWeight="600"
        letterSpacing="1"
      >
        GAMEON
      </text>

      <text
        x={centerX}
        y={top + 58}
        textAnchor="middle"
        fill="#E5D3AF"
        fontSize="9"
      >
        {configuration.engraving ||
          `${capacity} L`}
      </text>

      {/* Technical annotations */}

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
            <path
              d={`
                M100 ${top}V${bottom}

                M90 ${top}H120
                M90 ${bottom}H120
              `}
            />

            <path
              d={`
                M${left} ${bottom + 20}
                V${bottom + 50}

                M${right} ${bottom + 20}
                V${bottom + 50}

                M${left} ${bottom + 40}
                H${right}
              `}
            />

            <path
              d={`
                M${right + 10} ${top + 50}
                L590 ${top + 15}
                H670
              `}
            />
          </g>

          <text
            x="80"
            y="380"
            transform="rotate(-90 80 380)"
            textAnchor="middle"
          >
            {torsoLength} CM TORSO FIT
          </text>

          <text
            x="350"
            y={bottom + 65}
            textAnchor="middle"
          >
            {view === "front"
              ? `${width} CM WIDTH`
              : `${depth} CM DEPTH`}
          </text>

          <text
            x="670"
            y={top + 5}
            textAnchor="end"
          >
            {capacity} L TARGET
          </text>

          <text x="30" y="35">
            GAMEON EXPEDITION STUDY
          </text>

          <text
            x="670"
            y="35"
            textAnchor="end"
          >
            {view.toUpperCase()} VIEW
          </text>

          <text x="30" y="720">
            POCKETS: {pockets}
          </text>

          <text
            x="670"
            y="720"
            textAnchor="end"
          >
            {configuration.profile.toUpperCase()}
          </text>

          <text
            x="350"
            y="745"
            textAnchor="middle"
            fontSize="10"
            opacity=".65"
          >
            ILLUSTRATIVE STORAGE CONFIGURATION
          </text>
        </g>
      )}
    </svg>
  );
}