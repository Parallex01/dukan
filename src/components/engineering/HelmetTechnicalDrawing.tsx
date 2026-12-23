"use client";

import {
  useId,
  useRef,
  type KeyboardEvent,
} from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import type {
  HelmetPartId,
  HelmetView,
} from "@/data/engineering/helmet-study";

gsap.registerPlugin(useGSAP);

interface HelmetTechnicalDrawingProps {
  view: HelmetView;
  selectedPart: HelmetPartId;
  showMeasurements: boolean;
  onSelectPart: (part: HelmetPartId) => void;
}

const SHELL_PATH = `
  M132 257
  C108 222 106 169 126 128
  C153 72 210 45 276 45
  C344 45 401 76 426 129
  C437 150 441 174 440 196
  L404 208
  L353 209
  L329 244
  L291 244
  L274 278
  L185 278
  Q149 278 132 257
  Z
`;

const PEAK_PATH = `
  M350 199
  Q403 184 440 196
  L504 215
  Q521 223 502 232
  L366 232
  L337 224
  Z
`;

const PADDING_PATH = `
  M145 244
  C126 203 134 149 161 116
  C193 77 246 65 294 73
  C353 81 396 119 411 173
  L388 190
  C374 139 341 112 291 104
  C239 95 194 114 173 154
  Q153 195 173 235
  L158 254
  Z
`;

const annotations: {
  id: HelmetPartId;
  label: string;
  x: number;
  y: number;
  endY: number;
}[] = [
  {
    id: "shell",
    label: "Outer shell",
    x: 355,
    y: 87,
    endY: 48,
  },
  {
    id: "ventilation",
    label: "Ventilation",
    x: 282,
    y: 63,
    endY: 102,
  },
  {
    id: "padding",
    label: "Internal liner",
    x: 379,
    y: 145,
    endY: 157,
  },
  {
    id: "peak",
    label: "Integrated peak",
    x: 485,
    y: 218,
    endY: 214,
  },
  {
    id: "grille",
    label: "Face grille",
    x: 472,
    y: 286,
    endY: 285,
  },
  {
    id: "strap",
    label: "Retention strap",
    x: 263,
    y: 350,
    endY: 355,
  },
];

export default function HelmetTechnicalDrawing({
  view,
  selectedPart,
  showMeasurements,
  onSelectPart,
}: HelmetTechnicalDrawingProps) {
  const uid = useId();

  const svgRef =
    useRef<SVGSVGElement>(null);

  const shellRef =
    useRef<SVGGElement>(null);

  const paddingRef =
    useRef<SVGGElement>(null);

  const grilleRef =
    useRef<SVGGElement>(null);

  const strapRef =
    useRef<SVGGElement>(null);

  const exploded = view === "exploded";

  const sectional = view === "section";

  function id(name: string) {
    return `${uid}-${name}`;
  }

  function paint(name: string) {
    return `url(#${id(name)})`;
  }

  function stroke(
    part: HelmetPartId,
    fallback = "#77847c"
  ) {
    return selectedPart === part
      ? "#e2c99c"
      : fallback;
  }

  function interactive(part: HelmetPartId) {
    return {
      role: "button",
      tabIndex: 0,

      "data-annotation": true,

      "aria-label": `Inspect ${part}`,

      "aria-pressed":
        selectedPart === part,

      className: "cursor-pointer",

      onClick: () =>
        onSelectPart(part),

      onKeyDown: (
        event: KeyboardEvent<SVGElement>
      ) => {
        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          onSelectPart(part);
        }
      },
    };
  }

  /* Animate construction separation */

  useGSAP(
    () => {
      const reducedMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

      const duration =
        reducedMotion ? 0 : 0.75;

      const timeline = gsap.timeline({
        defaults: {
          duration,
          ease: "power3.inOut",
          overwrite: "auto",
        },
      });

      timeline.to(
        shellRef.current,
        {
          x: exploded ? -24 : 0,
          y: exploded ? -42 : 0,
        },
        0
      );

      timeline.to(
        paddingRef.current,
        {
          x: exploded ? -30 : 0,
          y: exploded ? 20 : 0,
          opacity:
            view === "exterior" ? 0 : 1,
        },
        0
      );

      timeline.to(
        grilleRef.current,
        {
          x: exploded ? 45 : 0,
          y: exploded ? 26 : 0,
        },
        0
      );

      timeline.to(
        strapRef.current,
        {
          y: exploded ? 35 : 0,
        },
        0
      );
    },
    {
      scope: svgRef,
      dependencies: [view],
    }
  );

  const visibleAnnotations =
    annotations.filter((annotation) => {
      if (exploded) return false;

      if (
        view === "exterior" &&
        annotation.id === "padding"
      ) {
        return false;
      }

      return true;
    });

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 720 460"
      preserveAspectRatio="xMidYMid meet"
      className="block h-full w-full"
      aria-label="Interactive illustrative cricket helmet construction"
    >
      <defs>
        {/* Shell material */}

        <linearGradient
          id={id("shell")}
          x1="0%"
          y1="0%"
          x2="85%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="#65776a"
          />

          <stop
            offset="28%"
            stopColor="#3d5144"
          />

          <stop
            offset="65%"
            stopColor="#25372c"
          />

          <stop
            offset="100%"
            stopColor="#101c15"
          />
        </linearGradient>

        {/* Subtle shell grain */}

        <pattern
          id={id("shell-grain")}
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M1 2L3 1M4 5L6 4"
            stroke="#d2d9ce"
            strokeWidth=".45"
            opacity=".12"
          />

          <path
            d="M1 6L2 5M5 2L6 3"
            stroke="#000000"
            strokeWidth=".6"
            opacity=".2"
          />
        </pattern>

        {/* Metallic grille */}

        <linearGradient
          id={id("metal")}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="#d9ddd8"
          />

          <stop
            offset="30%"
            stopColor="#929b96"
          />

          <stop
            offset="55%"
            stopColor="#555e59"
          />

          <stop
            offset="78%"
            stopColor="#bcc4bf"
          />

          <stop
            offset="100%"
            stopColor="#515a54"
          />
        </linearGradient>

        {/* Foam and textile texture */}

        <pattern
          id={id("padding")}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <rect
            width="6"
            height="6"
            fill="#41453e"
          />

          <path
            d="M0 0L6 6M6 0L0 6"
            stroke="#757b70"
            strokeWidth=".5"
            opacity=".6"
          />
        </pattern>

        {/* Woven strap */}

        <pattern
          id={id("webbing")}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <rect
            width="4"
            height="4"
            fill="#303630"
          />

          <path
            d="M0 1H4M0 3H4"
            stroke="#73796f"
            strokeWidth=".7"
          />
        </pattern>

        <clipPath id={id("shell-clip")}>
          <path d={SHELL_PATH} />
        </clipPath>
      </defs>

      {/* Technical centre lines */}

      <g
        stroke="#b49a70"
        strokeWidth=".7"
        strokeDasharray="5 7"
        opacity=".22"
        fill="none"
      >
        <path d="M60 220H670" />

        <path d="M280 15V425" />
      </g>

      {/* Retention strap */}

      <g ref={strapRef}>
        <g {...interactive("strap")}>
          <path
            d="
              M181 250
              Q194 308 239 343
              Q265 365 287 345
              L341 270
            "
            fill="none"
            stroke={stroke(
              "strap",
              "#141714"
            )}
            strokeWidth="16"
            strokeLinecap="round"
          />

          <path
            d="
              M181 250
              Q194 308 239 343
              Q265 365 287 345
              L341 270
            "
            fill="none"
            stroke={paint("webbing")}
            strokeWidth="12"
            strokeLinecap="round"
          />

          <rect
            x="249"
            y="340"
            width="32"
            height="18"
            rx="3"
            transform="rotate(-8 265 349)"
            fill="#232823"
            stroke="#a1a79e"
            strokeWidth="1.2"
          />

          <path
            d="M256 343L258 354M272 342L274 353"
            stroke="#a1a79e"
            strokeWidth="1"
          />
        </g>
      </g>

      {/* Outer shell assembly */}

      <g ref={shellRef}>
        <path
          d={SHELL_PATH}
          fill={paint("shell")}
          fillOpacity={
            sectional ? 0.45 : 1
          }
          stroke={stroke("shell")}
          strokeWidth={
            selectedPart === "shell"
              ? 2.4
              : 1.2
          }
          {...interactive("shell")}
        />

        <path
          d={SHELL_PATH}
          fill={paint("shell-grain")}
          pointerEvents="none"
        />

        {/* Shell curvature details */}

        <g
          clipPath={paint("shell-clip")}
          fill="none"
          pointerEvents="none"
        >
          <path
            d="
              M139 160
              C170 83 243 58 310 70
            "
            stroke="#c6d1c6"
            strokeWidth="2"
            opacity=".25"
          />

          <path
            d="
              M127 235
              Q201 269 281 249
              Q316 242 348 209
            "
            stroke="#0d1810"
            strokeWidth="3"
            opacity=".8"
          />

          <path
            d="
              M129 230
              Q201 263 280 244
              Q318 235 348 204
            "
            stroke="#819084"
            strokeWidth="1"
            opacity=".6"
          />
        </g>

        {/* Ventilation openings */}

        <g {...interactive("ventilation")}>
          {Array.from(
            { length: 4 },
            (_, index) => (
              <g
                key={index}
                transform={`
                  translate(
                    ${218 + index * 30}
                    ${62 + index * 2}
                  )
                `}
              >
                <path
                  d="
                    M0 0
                    Q10 -5 24 0
                    L19 10
                    Q8 7 -3 11
                    Z
                  "
                  fill="#101a13"
                  stroke={stroke(
                    "ventilation",
                    "#697b6d"
                  )}
                  strokeWidth="1"
                />

                <path
                  d="M0 1Q10 -3 22 1"
                  stroke="#9eada1"
                  strokeWidth=".7"
                  fill="none"
                  opacity=".6"
                />
              </g>
            )
          )}
        </g>

        {/* Integrated peak */}

        <g {...interactive("peak")}>
          <path
            d={PEAK_PATH}
            fill={paint("shell")}
            stroke={stroke("peak")}
            strokeWidth={
              selectedPart === "peak"
                ? 2.4
                : 1
            }
          />

          <path
            d="
              M349 221
              Q425 224 502 224
            "
            stroke="#879589"
            strokeWidth="1.2"
            fill="none"
            opacity=".7"
          />

          <path
            d="
              M368 232
              H501
            "
            stroke="#101a13"
            strokeWidth="3"
          />
        </g>

        {/* Side mounting plates */}

        <g pointerEvents="none">
          <path
            d="
              M281 206
              L327 208
              L330 244
              L306 262
              L281 244
              Z
            "
            fill="#1a251d"
            stroke="#67776b"
            strokeWidth="1"
          />

          {[220, 242].map((y) => (
            <g key={y}>
              <circle
                cx="306"
                cy={y}
                r="7"
                fill={paint("metal")}
                stroke="#18231b"
                strokeWidth="1.5"
              />

              <path
                d={`M302 ${y}H310`}
                stroke="#303831"
                strokeWidth="1.5"
              />
            </g>
          ))}
        </g>
      </g>

      {/* Internal liner */}

      <g
        ref={paddingRef}
        opacity={
          view === "exterior" ? 0 : 1
        }
        pointerEvents={
          view === "exterior"
            ? "none"
            : "auto"
        }
        aria-hidden={view === "exterior"}
      >
        <g
          {...interactive("padding")}
          tabIndex={
            view === "exterior" ? -1 : 0
          }
        >
          <path
            d={PADDING_PATH}
            fill={paint("padding")}
            stroke={stroke(
              "padding",
              "#858d80"
            )}
            strokeWidth={
              selectedPart === "padding"
                ? 2.5
                : 1.2
            }
          />

          <g
            fill="none"
            stroke="#a0a69b"
            strokeWidth="2.5"
            strokeDasharray="3 4"
            opacity=".65"
          >
            <path
              d="
                M153 220
                Q134 164 186 116
              "
            />

            <path
              d="
                M205 100
                Q250 76 296 89
              "
            />

            <path
              d="
                M315 95
                Q373 115 393 165
              "
            />
          </g>

          <path
            d="
              M168 235
              Q191 256 227 250
              L270 238
              L275 260
              Q215 285 170 259
              Z
            "
            fill={paint("padding")}
            stroke="#828a7e"
            strokeWidth="1"
          />
        </g>
      </g>

      {/* Face grille */}

      <g ref={grilleRef}>
        <g {...interactive("grille")}>
          <g
            fill="none"
            stroke="#111511"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="
                M306 220
                L403 233
                L492 258
                L481 312
                L409 342
                L321 291
                L306 220
              "
            />

            <path
              d="
                M314 251
                L405 263
                L488 279
                M320 277
                L408 294
                L484 302
                M403 233
                L409 342
                M450 246
                L447 326
              "
            />
          </g>

          <g
            fill="none"
            stroke={
              selectedPart === "grille"
                ? "#d9c49f"
                : paint("metal")
            }
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="
                M306 220
                L403 233
                L492 258
                L481 312
                L409 342
                L321 291
                L306 220
              "
            />

            <path
              d="
                M314 251
                L405 263
                L488 279
                M320 277
                L408 294
                L484 302
                M403 233
                L409 342
                M450 246
                L447 326
              "
            />
          </g>

          {/* Metallic highlights */}

          <g
            fill="none"
            stroke="#f1f3ed"
            strokeWidth="1"
            opacity=".55"
            pointerEvents="none"
          >
            <path
              d="
                M310 219
                L403 230
                L490 255
              "
            />

            <path
              d="
                M316 249
                L404 260
                L486 276
              "
            />

            <path
              d="
                M323 275
                L408 291
                L482 299
              "
            />
          </g>
        </g>
      </g>

      {/* Technical annotation lines */}

      {visibleAnnotations.map(
        (annotation) => {
          const active =
            selectedPart === annotation.id;

          return (
            <g
              key={annotation.id}
              {...interactive(annotation.id)}
            >
              <path
                d={`
                  M${annotation.x} ${annotation.y}
                  H520
                  L545 ${annotation.endY}
                  H705
                `}
                fill="none"
                stroke={
                  active
                    ? "#e2c99c"
                    : "#9c927d"
                }
                strokeWidth={
                  active ? 1.5 : 0.8
                }
                opacity={
                  active ? 1 : 0.65
                }
              />

              <path
                d={`
                  M${annotation.x} ${annotation.y}
                  H520
                  L545 ${annotation.endY}
                  H705
                `}
                fill="none"
                stroke="transparent"
                strokeWidth="20"
              />

              <text
                x="550"
                y={annotation.endY - 8}
                fontSize="14"
                fontFamily="Jost, sans-serif"
                fill={
                  active
                    ? "#ffffff"
                    : "#b8bdb4"
                }
              >
                {annotation.label}
              </text>
            </g>
          );
        }
      )}

      {/* Exploded construction guides */}

      {exploded && (
        <g
          fill="none"
          stroke="#b49a70"
          strokeWidth=".8"
          strokeDasharray="4 6"
          opacity=".55"
          pointerEvents="none"
        >
          <path d="M250 215V305" />

          <path d="M328 250L410 300" />

          <path d="M220 315V395" />
        </g>
      )}

      {/* Measurement guides */}

      {showMeasurements && !exploded && (
        <g
          stroke="#b49a70"
          strokeWidth=".9"
          fill="none"
          pointerEvents="none"
        >
          <path
            d="
              M110 370V410
              M510 370V410
              M110 400H510
              M104 406L116 394
              M504 406L516 394
            "
          />

          <text
            x="310"
            y="420"
            textAnchor="middle"
            fontSize="10"
            letterSpacing="1"
            fill="#b49a70"
            stroke="none"
            fontFamily="IBM Plex Mono, monospace"
          >
            OVERALL PROFILE
          </text>

          <path
            d="
              M80 45H105
              M80 342H105
              M90 45V342
              M84 51L96 39
              M84 348L96 336
            "
          />

          <text
            x="75"
            y="193"
            transform="rotate(-90 75 193)"
            textAnchor="middle"
            fontSize="10"
            fill="#b49a70"
            stroke="none"
            fontFamily="IBM Plex Mono, monospace"
          >
            PROFILE HEIGHT
          </text>
        </g>
      )}

      <text
        x="705"
        y="450"
        textAnchor="end"
        fontSize="9"
        fill="#b49a70"
        fontFamily="IBM Plex Mono, monospace"
        opacity=".7"
      >
        ILLUSTRATIVE / NOT TO SCALE
      </text>
    </svg>
  );
}