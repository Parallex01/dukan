"use client";

import { useId, useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import type {
  SportGround,
} from "@/data/sports-grounds";

gsap.registerPlugin(useGSAP);

interface SportDrawingProps {
  sport: SportGround;
  showGuides?: boolean;
  replayKey?: number;
}

export default function SportDrawing({
  sport,
  showGuides = true,
  replayKey = 0,
}: SportDrawingProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  const uid = useId();

  const gridId = `${uid}-grid`;
  const grassId = `${uid}-grass`;
  const woodId = `${uid}-wood`;
  const terrainId = `${uid}-terrain`;

  useGSAP(
    () => {
      const svg = svgRef.current;

      if (!svg) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      const lines =
        svg.querySelectorAll<SVGGeometryElement>(
          "[data-draw]"
        );

      const timeline = gsap.timeline();

      lines.forEach((line, index) => {
        const length = line.getTotalLength();

        if (!length) return;

        gsap.set(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        timeline.to(
          line,
          {
            strokeDashoffset: 0,
            duration: 0.75,
            ease: "power2.inOut",

            onComplete: () => {
              gsap.set(line, {
                clearProps:
                  "strokeDasharray,strokeDashoffset",
              });
            },
          },
          index * 0.085
        );
      });

      timeline.fromTo(
        "[data-ground-label]",
        {
          y: 7,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.45,
          stagger: 0.06,
        },
        0.65
      );
    },
    {
      scope: svgRef,
      dependencies: [
        sport.id,
        replayKey,
        showGuides,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 900 600"
      preserveAspectRatio="xMidYMid meet"
      className="block h-full w-full"
      role="img"
      aria-label={`${sport.drawingName}, illustrative plan view`}
    >
      <defs>
        {/* Technical grid */}

        <pattern
          id={gridId}
          width="30"
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M30 0H0V30"
            stroke="#FFFFFF"
            strokeOpacity=".055"
            strokeWidth="1"
            fill="none"
          />
        </pattern>

        {/* Grass mowing stripes */}

        <pattern
          id={grassId}
          width="100"
          height="100"
          patternUnits="userSpaceOnUse"
        >
          <rect
            width="50"
            height="100"
            fill="#FFFFFF"
            opacity=".035"
          />

          <rect
            x="50"
            width="50"
            height="100"
            fill="#000000"
            opacity=".045"
          />
        </pattern>

        {/* Basketball hardwood */}

        <pattern
          id={woodId}
          width="120"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="
              M0 0H120
              M0 12H120
              M0 0V12
              M60 12V24
            "
            stroke="#38271A"
            strokeWidth=".65"
            opacity=".25"
            fill="none"
          />

          <path
            d="
              M8 4H100
              M30 8H115
              M4 16H50
              M65 20H115
            "
            stroke="#E9CBA2"
            strokeWidth=".5"
            opacity=".2"
            fill="none"
          />
        </pattern>

        {/* Terrain pattern */}

        <pattern
          id={terrainId}
          width="18"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M2 8L5 5M12 15L15 12"
            stroke="#D6C39E"
            strokeWidth=".5"
            opacity=".18"
          />
        </pattern>
      </defs>

      <rect
        width="900"
        height="600"
        fill={`url(#${gridId})`}
      />

      {/* Construction reference axes */}

      {showGuides && (
        <g
          stroke="#B49A70"
          strokeWidth=".8"
          strokeDasharray="6 8"
          opacity=".35"
          fill="none"
        >
          <path d="M450 30V570" />
          <path d="M35 300H865" />
        </g>
      )}

      <g
        key={sport.id}
        fill="none"
        stroke={sport.lineColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* =================================
            CRICKET GROUND
        ================================= */}

        {sport.id === "cricket" && (
          <>
            <ellipse
              cx="450"
              cy="290"
              rx="350"
              ry="225"
              fill={sport.surface}
              stroke="none"
            />

            <ellipse
              cx="450"
              cy="290"
              rx="350"
              ry="225"
              fill={`url(#${grassId})`}
              stroke="none"
            />

            {/* Boundary rope */}

            <ellipse
              data-draw
              cx="450"
              cy="290"
              rx="350"
              ry="225"
            />

            <ellipse
              cx="450"
              cy="290"
              rx="340"
              ry="215"
              strokeDasharray="3 7"
              opacity=".45"
              strokeWidth="1"
            />

            {/* Inner fielding area */}

            <rect
              x="225"
              y="145"
              width="450"
              height="290"
              rx="145"
              strokeDasharray="5 8"
              strokeWidth="1.6"
              opacity=".8"
            />

            {/* Central pitch */}

            <rect
              x="350"
              y="263"
              width="200"
              height="54"
              fill="#B8A27A"
              stroke="none"
            />

            <rect
              data-draw
              x="350"
              y="263"
              width="200"
              height="54"
              stroke="#E0D0AC"
              strokeWidth="1.3"
            />

            {/* Pitch surface texture */}

            {Array.from(
              { length: 18 },
              (_, index) => (
                <path
                  key={index}
                  d={`
                    M355 ${266 + index * 2.8}
                    H545
                  `}
                  stroke="#665D40"
                  strokeWidth=".6"
                  opacity=".18"
                />
              )
            )}

            {/* Creases */}

            <g stroke="#FFFFFF" strokeWidth="1.8">
              <path
                data-draw
                d="
                  M370 250V330
                  M530 250V330
                "
              />

              <path
                data-draw
                d="
                  M350 270H390
                  M350 310H390
                  M510 270H550
                  M510 310H550
                "
              />

              <path
                data-draw
                d="M357 270V310M543 270V310"
              />
            </g>

            {/* Stumps */}

            {[281, 290, 299].map((y) => (
              <g key={y}>
                <circle
                  cx="357"
                  cy={y}
                  r="2.4"
                  fill="#EADFC8"
                  stroke="none"
                />

                <circle
                  cx="543"
                  cy={y}
                  r="2.4"
                  fill="#EADFC8"
                  stroke="none"
                />
              </g>
            ))}

            {showGuides && (
              <g strokeWidth="1">
                <path
                  data-draw
                  d="M550 263L640 190H755"
                />

                <text
                  data-ground-label
                  x="755"
                  y="178"
                  textAnchor="end"
                  fill={sport.lineColor}
                  stroke="none"
                  fontSize="13"
                >
                  CENTRAL PITCH
                </text>

                <path
                  data-draw
                  d="M170 155L100 90H45"
                />

                <text
                  data-ground-label
                  x="45"
                  y="78"
                  fill={sport.lineColor}
                  stroke="none"
                  fontSize="13"
                >
                  BOUNDARY
                </text>
              </g>
            )}
          </>
        )}

        {/* =================================
            FOOTBALL PITCH
        ================================= */}

        {sport.id === "football" && (
          <>
            <rect
              x="100"
              y="90"
              width="700"
              height="400"
              fill={sport.surface}
              stroke="none"
            />

            <rect
              x="100"
              y="90"
              width="700"
              height="400"
              fill={`url(#${grassId})`}
              stroke="none"
            />

            <rect
              data-draw
              x="100"
              y="90"
              width="700"
              height="400"
            />

            {/* Halfway line */}

            <path
              data-draw
              d="M450 90V490"
            />

            <circle
              data-draw
              cx="450"
              cy="290"
              r="60"
            />

            <circle
              cx="450"
              cy="290"
              r="3"
              fill={sport.lineColor}
              stroke="none"
            />

            {/* Penalty areas */}

            <path
              data-draw
              d="
                M100 175H215V405H100
                M800 175H685V405H800
              "
            />

            {/* Goal areas */}

            <path
              data-draw
              d="
                M100 240H140V340H100
                M800 240H760V340H800
              "
            />

            {/* Penalty arcs */}

            <path
              data-draw
              d="
                M215 245
                A60 60 0 0 1 215 335

                M685 245
                A60 60 0 0 0 685 335
              "
            />

            <circle
              cx="178"
              cy="290"
              r="3"
              fill={sport.lineColor}
              stroke="none"
            />

            <circle
              cx="722"
              cy="290"
              r="3"
              fill={sport.lineColor}
              stroke="none"
            />

            {/* Goals */}

            <path
              data-draw
              d="
                M100 264H75V316H100
                M800 264H825V316H800
              "
            />

            {/* Goal nets */}

            <g
              strokeWidth=".7"
              opacity=".45"
            >
              {[270, 280, 290, 300, 310].map(
                (y) => (
                  <path
                    key={y}
                    d={`M75 ${y}H100M800 ${y}H825`}
                  />
                )
              )}

              <path
                d="
                  M82 264V316
                  M91 264V316
                  M808 264V316
                  M817 264V316
                "
              />
            </g>

            {/* Corner arcs */}

            <path
              data-draw
              d="
                M100 103A13 13 0 0 0 113 90
                M787 90A13 13 0 0 0 800 103
                M100 477A13 13 0 0 1 113 490
                M787 490A13 13 0 0 1 800 477
              "
            />
          </>
        )}

        {/* =================================
            BASKETBALL COURT
        ================================= */}

        {sport.id === "basketball" && (
          <>
            <rect
              x="100"
              y="100"
              width="700"
              height="380"
              fill={sport.surface}
              stroke="none"
            />

            <rect
              x="100"
              y="100"
              width="700"
              height="380"
              fill={`url(#${woodId})`}
              stroke="none"
            />

            <rect
              data-draw
              x="100"
              y="100"
              width="700"
              height="380"
            />

            <path
              data-draw
              d="M450 100V480"
            />

            <circle
              data-draw
              cx="450"
              cy="290"
              r="48"
            />

            {/* Painted key areas */}

            <rect
              x="100"
              y="230"
              width="145"
              height="120"
              fill="#563B28"
              fillOpacity=".5"
              stroke="none"
            />

            <rect
              x="655"
              y="230"
              width="145"
              height="120"
              fill="#563B28"
              fillOpacity=".5"
              stroke="none"
            />

            <path
              data-draw
              d="
                M100 230H245V350H100
                M800 230H655V350H800
              "
            />

            {/* Free throw circles */}

            <circle
              data-draw
              cx="245"
              cy="290"
              r="45"
            />

            <circle
              data-draw
              cx="655"
              cy="290"
              r="45"
            />

            {/* Three-point lines */}

            <path
              data-draw
              d="
                M100 130H170
                A175 175 0 0 1 170 450
                H100

                M800 130H730
                A175 175 0 0 0 730 450
                H800
              "
            />

            {/* Backboards */}

            <path
              data-draw
              d="
                M125 270V310
                M775 270V310
              "
              strokeWidth="3"
            />

            {/* Hoops */}

            <circle
              data-draw
              cx="138"
              cy="290"
              r="9"
              stroke="#E4A16B"
              strokeWidth="3"
            />

            <circle
              data-draw
              cx="762"
              cy="290"
              r="9"
              stroke="#E4A16B"
              strokeWidth="3"
            />

            {/* Restricted areas */}

            <path
              data-draw
              d="
                M138 258
                A32 32 0 0 1 138 322

                M762 258
                A32 32 0 0 0 762 322
              "
            />
          </>
        )}

        {/* =================================
            TENNIS COURT
        ================================= */}

        {sport.id === "tennis" && (
          <>
            <rect
              x="75"
              y="75"
              width="750"
              height="430"
              fill="#243D32"
              stroke="none"
            />

            <rect
              x="140"
              y="145"
              width="620"
              height="290"
              fill={sport.surface}
              stroke="none"
            />

            <rect
              data-draw
              x="140"
              y="145"
              width="620"
              height="290"
            />

            {/* Singles sidelines */}

            <path
              data-draw
              d="
                M140 180H760
                M140 400H760
              "
            />

            {/* Service lines */}

            <path
              data-draw
              d="
                M285 180V400
                M615 180V400
                M285 290H615
              "
            />

            {/* Baseline centre marks */}

            <path
              data-draw
              d="
                M140 290H153
                M747 290H760
              "
            />

            {/* Net */}

            <rect
              x="445"
              y="125"
              width="10"
              height="330"
              fill="#D6D8CE"
              fillOpacity=".15"
              stroke="none"
            />

            <path
              data-draw
              d="M450 125V455"
              strokeWidth="3"
            />

            {Array.from(
              { length: 32 },
              (_, index) => (
                <path
                  key={index}
                  d={`
                    M445 ${130 + index * 10}
                    H455
                  `}
                  strokeWidth=".7"
                  opacity=".6"
                />
              )
            )}

            <circle
              cx="450"
              cy="125"
              r="5"
              fill="#D6D8CE"
              stroke="none"
            />

            <circle
              cx="450"
              cy="455"
              r="5"
              fill="#D6D8CE"
              stroke="none"
            />
          </>
        )}

        {/* =================================
            BADMINTON COURT
        ================================= */}

        {sport.id === "badminton" && (
          <>
            <rect
              x="80"
              y="85"
              width="740"
              height="410"
              fill="#223D46"
              stroke="none"
            />

            <rect
              x="140"
              y="145"
              width="620"
              height="290"
              fill={sport.surface}
              stroke="none"
            />

            <rect
              data-draw
              x="140"
              y="145"
              width="620"
              height="290"
            />

            {/* Singles sidelines */}

            <path
              data-draw
              d="
                M140 167H760
                M140 413H760
              "
            />

            {/* Long service lines */}

            <path
              data-draw
              d="
                M177 145V435
                M723 145V435
              "
            />

            {/* Short service lines */}

            <path
              data-draw
              d="
                M358 145V435
                M542 145V435
              "
            />

            {/* Centre service lines */}

            <path
              data-draw
              d="
                M140 290H358
                M542 290H760
              "
            />

            {/* Net */}

            <path
              data-draw
              d="M450 125V455"
              strokeWidth="3"
            />

            {Array.from(
              { length: 33 },
              (_, index) => (
                <path
                  key={index}
                  d={`
                    M446 ${130 + index * 10}
                    H454
                  `}
                  strokeWidth=".7"
                  opacity=".6"
                />
              )
            )}

            <circle
              cx="450"
              cy="125"
              r="5"
              fill={sport.lineColor}
              stroke="none"
            />

            <circle
              cx="450"
              cy="455"
              r="5"
              fill={sport.lineColor}
              stroke="none"
            />
          </>
        )}

        {/* =================================
            FITNESS TRAINING FACILITY
        ================================= */}

        {sport.id === "fitness" && (
          <>
            <rect
              x="95"
              y="85"
              width="710"
              height="410"
              fill={sport.surface}
              stroke="none"
            />

            <rect
              data-draw
              x="95"
              y="85"
              width="710"
              height="410"
            />

            {/* Strength training area */}

            <rect
              data-draw
              x="115"
              y="105"
              width="210"
              height="215"
            />

            {[155, 215, 275].map((y) => (
              <g key={y}>
                <path
                  data-draw
                  d={`
                    M145 ${y}H295
                    M155 ${y - 15}V${y + 15}
                    M165 ${y - 20}V${y + 20}
                    M275 ${y - 20}V${y + 20}
                    M285 ${y - 15}V${y + 15}
                  `}
                  strokeWidth="3"
                />
              </g>
            ))}

            {/* Conditioning area */}

            <rect
              data-draw
              x="345"
              y="105"
              width="210"
              height="215"
            />

            {[365, 435, 505].map((x) => (
              <g key={x}>
                <rect
                  data-draw
                  x={x}
                  y="135"
                  width="35"
                  height="135"
                  rx="4"
                />

                <path
                  data-draw
                  d={`
                    M${x + 5} 145
                    H${x + 30}
                    V245
                    H${x + 5}
                    Z
                  `}
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Mobility area */}

            <rect
              data-draw
              x="575"
              y="105"
              width="210"
              height="215"
            />

            {[595, 655, 715].map((x) => (
              <rect
                data-draw
                key={x}
                x={x}
                y="140"
                width="45"
                height="130"
                rx="5"
                fill="#FFFFFF"
                fillOpacity=".035"
              />
            ))}

            {/* Training lanes */}

            <rect
              data-draw
              x="115"
              y="340"
              width="670"
              height="135"
            />

            <path
              data-draw
              d="
                M115 385H785
                M115 430H785
              "
            />

            {Array.from(
              { length: 14 },
              (_, index) => (
                <path
                  key={index}
                  d={`
                    M${140 + index * 46} 340
                    V475
                  `}
                  strokeWidth=".8"
                  opacity=".3"
                />
              )
            )}

            <g
              fill={sport.lineColor}
              stroke="none"
              fontSize="12"
              textAnchor="middle"
            >
              <text
                data-ground-label
                x="220"
                y="305"
              >
                STRENGTH
              </text>

              <text
                data-ground-label
                x="450"
                y="305"
              >
                CONDITIONING
              </text>

              <text
                data-ground-label
                x="680"
                y="305"
              >
                MOBILITY
              </text>
            </g>
          </>
        )}

        {/* =================================
            OUTDOOR TOPOGRAPHIC TERRAIN
        ================================= */}

        {sport.id === "outdoor" && (
          <>
            <rect
              x="85"
              y="65"
              width="730"
              height="450"
              fill={sport.surface}
              stroke="none"
            />

            <rect
              x="85"
              y="65"
              width="730"
              height="450"
              fill={`url(#${terrainId})`}
              stroke="none"
            />

            <rect
              data-draw
              x="85"
              y="65"
              width="730"
              height="450"
              strokeWidth="1"
            />

            {/* Procedural contour geometry */}

            {Array.from(
              { length: 12 },
              (_, index) => {
                const rx = 320 - index * 23;
                const ry = 190 - index * 13;

                const points = Array.from(
                  { length: 100 },
                  (_, point) => {
                    const angle =
                      (point / 100) *
                      Math.PI *
                      2;

                    const variation =
                      1 +
                      Math.sin(angle * 3) * 0.08 +
                      Math.cos(angle * 5) * 0.045;

                    const x =
                      450 +
                      Math.cos(angle) *
                        rx *
                        variation;

                    const y =
                      285 +
                      Math.sin(angle) *
                        ry *
                        variation;

                    return `${point === 0 ? "M" : "L"}
                      ${x.toFixed(2)}
                      ${y.toFixed(2)}
                    `;
                  }
                ).join(" ");

                return (
                  <path
                    data-draw
                    key={index}
                    d={`${points}Z`}
                    strokeWidth={
                      index % 3 === 0
                        ? 1.6
                        : 0.8
                    }
                    opacity={
                      index % 3 === 0
                        ? 0.9
                        : 0.55
                    }
                  />
                );
              }
            )}

            {/* Expedition route */}

            <path
              data-draw
              d="
                M150 450
                L240 390
                L215 325
                L345 350
                L400 265
                L510 300
                L575 195
                L660 125
              "
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeDasharray="8 7"
            />

            {/* Campsite */}

            <g
              transform="translate(345 350)"
              stroke="#E5D5B4"
            >
              <path
                data-draw
                d="M-17 12L0 -18L17 12Z"
                fill={sport.background}
              />

              <path d="M0 -18V12" />
            </g>

            {/* Summit marker */}

            <g transform="translate(660 125)">
              <path
                data-draw
                d="M0 0V-30L22 -22L0 -14"
                stroke="#FFFFFF"
              />

              <circle
                r="5"
                fill="#D6C39E"
                stroke="none"
              />
            </g>

            <g
              fill={sport.lineColor}
              stroke="none"
              fontSize="12"
            >
              <text
                data-ground-label
                x="120"
                y="475"
              >
                TRAILHEAD
              </text>

              <text
                data-ground-label
                x="365"
                y="380"
              >
                BASE CAMP
              </text>

              <text
                data-ground-label
                x="685"
                y="120"
              >
                SUMMIT
              </text>
            </g>
          </>
        )}
      </g>

      {/* Shared technical measurements */}

      {showGuides && (
        <g
          stroke="#B49A70"
          strokeWidth=".9"
          fill="none"
          fontFamily="IBM Plex Mono, monospace"
        >
          <path
            data-draw
            d="
              M100 530V555
              M800 530V555
              M100 545H800
              M94 551L106 539
              M794 551L806 539
            "
          />

          <text
            data-ground-label
            x="450"
            y="570"
            textAnchor="middle"
            fontSize="12"
            letterSpacing="2"
            fill="#C7AF86"
            stroke="none"
          >
            {sport.drawingName.toUpperCase()}
          </text>

          <text
            x="35"
            y="35"
            fontSize="10"
            fill="#B49A70"
            stroke="none"
          >
            PLAN VIEW
          </text>

          <text
            x="865"
            y="35"
            textAnchor="end"
            fontSize="10"
            fill="#B49A70"
            stroke="none"
          >
            NOT TO SCALE
          </text>
        </g>
      )}
    </svg>
  );
}