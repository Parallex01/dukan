"use client";

import {
  useId,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

import {
  exhibitionItems,
  type ExhibitionId,
} from "@/data/engineering/exhibition";

import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface EquipmentDrawingProps {
  equipment: ExhibitionId;
}

/* Procedural exhibition illustrations */

function EquipmentDrawing({
  equipment,
}: EquipmentDrawingProps) {
  const uid = useId();

  const id = (name: string) =>
    `${uid}-${name}`;

  const paint = (name: string) =>
    `url(#${id(name)})`;

  return (
    <svg
      viewBox="0 0 600 560"
      preserveAspectRatio="xMidYMid meet"
      className="block h-full w-full"
      aria-hidden="true"
    >
      <defs>
        {/* Leather material */}

        <radialGradient
          id={id("leather")}
          cx="32%"
          cy="25%"
          r="85%"
        >
          <stop
            offset="0%"
            stopColor="#B75A54"
          />

          <stop
            offset="38%"
            stopColor="#943C3D"
          />

          <stop
            offset="75%"
            stopColor="#69232C"
          />

          <stop
            offset="100%"
            stopColor="#301017"
          />
        </radialGradient>

        <pattern
          id={id("leather-grain")}
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M1 2L3 1M4 5L6 4"
            stroke="#E6B4A5"
            strokeWidth=".6"
            opacity=".2"
          />

          <path
            d="M1 5L3 6M5 1L6 2"
            stroke="#23090E"
            strokeWidth=".6"
            opacity=".35"
          />
        </pattern>

        {/* Willow material */}

        <linearGradient
          id={id("willow")}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            stopColor="#9C7B4B"
          />

          <stop
            offset="20%"
            stopColor="#D6BD8C"
          />

          <stop
            offset="48%"
            stopColor="#EAD8B3"
          />

          <stop
            offset="80%"
            stopColor="#D6BE91"
          />

          <stop
            offset="100%"
            stopColor="#A98A58"
          />
        </linearGradient>

        {/* Rubber grip */}

        <linearGradient
          id={id("grip")}
        >
          <stop
            offset="0%"
            stopColor="#30101A"
          />

          <stop
            offset="45%"
            stopColor="#783746"
          />

          <stop
            offset="100%"
            stopColor="#431A26"
          />
        </linearGradient>

        <pattern
          id={id("grip-texture")}
          width="12"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0L6 4L12 0"
            stroke="#C99AA1"
            strokeWidth=".8"
            fill="none"
            opacity=".45"
          />
        </pattern>

        {/* Helmet shell */}

        <linearGradient
          id={id("helmet-shell")}
          x1="10%"
          y1="0%"
          x2="90%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="#697B70"
          />

          <stop
            offset="40%"
            stopColor="#405448"
          />

          <stop
            offset="75%"
            stopColor="#26382D"
          />

          <stop
            offset="100%"
            stopColor="#101C15"
          />
        </linearGradient>

        {/* Grille metal */}

        <linearGradient
          id={id("metal")}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="#E2E5E0"
          />

          <stop
            offset="35%"
            stopColor="#8E9992"
          />

          <stop
            offset="65%"
            stopColor="#CBD0CB"
          />

          <stop
            offset="100%"
            stopColor="#505B53"
          />
        </linearGradient>

        <clipPath id={id("blade-clip")}>
          <path
            d="
              M277 172
              L245 205
              L236 478
              Q236 493 250 496
              Q300 506 350 496
              Q364 493 364 478
              L355 205
              L323 172
              Z
            "
          />
        </clipPath>
      </defs>

      {/* Fixed engineering guides */}

      <g
        stroke="#B49A70"
        strokeWidth=".8"
        strokeDasharray="5 8"
        opacity=".25"
        fill="none"
      >
        <path d="M300 20V540" />
        <path d="M30 280H570" />
      </g>

      {/* Cricket ball */}

      {equipment === "ball" && (
        <g data-equipment-object>
          <circle
            cx="300"
            cy="275"
            r="181"
            fill={paint("leather")}
            stroke="#B67B72"
            strokeWidth="1.2"
          />

          <circle
            cx="300"
            cy="275"
            r="180"
            fill={paint("leather-grain")}
          />

          <g
            transform="rotate(-28 300 275)"
          >
            {/* Central leather seam */}

            <path
              d="
                M282 95
                Q219 275 282 455
                L318 455
                Q255 275 318 95
                Z
              "
              fill="#57212A"
              opacity=".65"
            />

            <path
              d="
                M282 95
                Q219 275 282 455
                M318 95
                Q255 275 318 455
              "
              fill="none"
              stroke="#351019"
              strokeWidth="3"
            />

            {/* Individual stitches */}

            {Array.from(
              { length: 39 },
              (_, index) => {
                const t = index / 38;

                const y = 101 + t * 348;

                const curve =
                  126 * t * (1 - t);

                const x = 282 - curve;

                return (
                  <g key={index}>
                    <path
                      d={`
                        M${x - 5} ${y}
                        l13 5
                        M${x + 23} ${y}
                        l13 5
                      `}
                      stroke="#321018"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                    />

                    <path
                      d={`
                        M${x - 5} ${y - 1}
                        l13 5
                        M${x + 23} ${y - 1}
                        l13 5
                      `}
                      stroke="#D8C4A4"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>
                );
              }
            )}
          </g>

          {/* Subtle leather highlights */}

          <path
            d="
              M160 227
              C180 154 234 116 300 115
            "
            fill="none"
            stroke="#F0B4A6"
            strokeWidth="2"
            opacity=".18"
          />

          {/* Measurement guides */}

          <g
            stroke="#B49A70"
            strokeWidth=".8"
            fill="none"
          >
            <path
              data-drawing-line
              d="
                M119 470V510
                M481 470V510
                M119 500H481
                M113 506L125 494
                M475 506L487 494
              "
            />

            <path
              data-drawing-line
              d="M425 143L495 80H570"
            />
          </g>

          <g
            fill="#C8AE84"
            fontSize="12"
            fontFamily="IBM Plex Mono, monospace"
          >
            <text
              x="300"
              y="525"
              textAnchor="middle"
            >
              SPHERICAL PROFILE
            </text>

            <text
              x="570"
              y="70"
              textAnchor="end"
            >
              LEATHER CASING
            </text>
          </g>
        </g>
      )}

      {/* Cricket bat */}

      {equipment === "bat" && (
        <g data-equipment-object>
          {/* Blade */}

          <path
            d="
              M277 172
              L245 205
              L236 478
              Q236 493 250 496
              Q300 506 350 496
              Q364 493 364 478
              L355 205
              L323 172
              Z
            "
            fill={paint("willow")}
            stroke="#DDC8A1"
            strokeWidth="1.2"
          />

          {/* Procedural willow grain */}

          <g
            clipPath={paint("blade-clip")}
            fill="none"
          >
            {Array.from(
              { length: 29 },
              (_, index) => {
                const x = 235 + index * 4.7;

                const curve =
                  Math.sin(index * 1.7) * 6;

                return (
                  <path
                    key={index}
                    d={`
                      M${x} 170
                      C${x + curve} 270
                      ${x - curve} 390
                      ${x + 2} 505
                    `}
                    stroke="#8C7046"
                    strokeWidth={
                      index % 4 === 0
                        ? 1.3
                        : 0.55
                    }
                    opacity={
                      index % 4 === 0
                        ? 0.65
                        : 0.28
                    }
                  />
                );
              }
            )}
          </g>

          {/* Blade shoulders */}

          <path
            d="
              M277 172L245 205L236 478
              M323 172L355 205L364 478
            "
            stroke="#F0DEB9"
            strokeWidth="2"
            fill="none"
            opacity=".7"
          />

          {/* Handle */}

          <rect
            x="278"
            y="40"
            width="44"
            height="143"
            rx="7"
            fill={paint("grip")}
            stroke="#9E6572"
          />

          <rect
            x="279"
            y="43"
            width="42"
            height="137"
            rx="6"
            fill={paint("grip-texture")}
          />

          <rect
            x="275"
            y="35"
            width="50"
            height="13"
            rx="3"
            fill="#421923"
            stroke="#A26D77"
          />

          {/* Brand marking */}

          <text
            x="300"
            y="248"
            textAnchor="middle"
            fontFamily="Jost, sans-serif"
            fontSize="13"
            letterSpacing="2"
            fill="#142820"
            transform="rotate(90 300 248)"
          >
            FIELDWORK
          </text>

          {/* Technical dimensions */}

          <g
            fill="none"
            stroke="#B49A70"
            strokeWidth=".8"
          >
            <path
              data-drawing-line
              d="
                M185 35H225
                M185 500H225
                M200 35V500
                M194 41L206 29
                M194 506L206 494
              "
            />

            <path
              data-drawing-line
              d="M323 100H410L435 75H560"
            />

            <path
              data-drawing-line
              d="M364 340H445L470 315H560"
            />

            <path
              data-drawing-line
              d="M236 520H364M236 510V530M364 510V530"
            />
          </g>

          <g
            fill="#C8AE84"
            fontSize="12"
            fontFamily="IBM Plex Mono, monospace"
          >
            <text
              x="185"
              y="268"
              textAnchor="middle"
              transform="rotate(-90 185 268)"
            >
              FRONT ELEVATION
            </text>

            <text
              x="560"
              y="65"
              textAnchor="end"
            >
              HANDLE ASSEMBLY
            </text>

            <text
              x="560"
              y="305"
              textAnchor="end"
            >
              WILLOW BLADE
            </text>
          </g>
        </g>
      )}

      {/* Cricket helmet */}

      {equipment === "helmet" && (
        <g data-equipment-object>
          {/* Retention strap */}

          <path
            d="
              M159 323
              Q184 417 264 450
              Q296 461 329 388
            "
            fill="none"
            stroke="#0B100C"
            strokeWidth="18"
            strokeLinecap="round"
          />

          <path
            d="
              M159 323
              Q184 417 264 450
              Q296 461 329 388
            "
            fill="none"
            stroke="#666E64"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="2 1"
          />

          <rect
            x="250"
            y="439"
            width="33"
            height="20"
            rx="3"
            fill="#252B25"
            stroke="#9CA499"
          />

          {/* Outer shell */}

          <path
            d="
              M100 310
              C68 257 79 174 120 125
              C161 76 225 63 285 74
              C355 87 405 139 415 210
              L415 238
              L374 251
              L335 251
              L310 294
              L276 294
              L257 335
              L160 335
              Q119 335 100 310
              Z
            "
            fill={paint("helmet-shell")}
            stroke="#87968B"
            strokeWidth="1.5"
          />

          {/* Shell curvature */}

          <path
            d="
              M107 204
              C137 125 220 88 294 101
            "
            stroke="#D5DFD3"
            strokeWidth="2"
            opacity=".22"
            fill="none"
          />

          <path
            d="
              M101 293
              Q188 331 273 302
              Q310 288 337 249
            "
            stroke="#0D1911"
            strokeWidth="3"
            fill="none"
          />

          {/* Ventilation openings */}

          {Array.from(
            { length: 4 },
            (_, index) => (
              <path
                key={index}
                d="
                  M0 0
                  Q12 -5 25 0
                  L20 10
                  Q8 7 -3 11
                  Z
                "
                transform={`
                  translate(
                    ${210 + index * 29}
                    ${91 + index * 3}
                  )
                `}
                fill="#101B13"
                stroke="#7B8A7D"
                strokeWidth=".8"
              />
            )
          )}

          {/* Peak */}

          <path
            d="
              M335 244
              Q380 223 415 238
              L490 261
              Q505 269 487 278
              L351 278
              L323 264
              Z
            "
            fill={paint("helmet-shell")}
            stroke="#87968B"
            strokeWidth="1.2"
          />

          {/* Mounting plate */}

          <path
            d="
              M275 249
              L318 249
              L322 290
              L298 309
              L275 288
              Z
            "
            fill="#19251C"
            stroke="#748176"
          />

          {[263, 285].map((y) => (
            <g key={y}>
              <circle
                cx="298"
                cy={y}
                r="7"
                fill={paint("metal")}
                stroke="#101810"
              />

              <path
                d={`M294 ${y}H302`}
                stroke="#303830"
                strokeWidth="1.5"
              />
            </g>
          ))}

          {/* Face grille */}

          <g
            fill="none"
            stroke="#101510"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="
                M298 263
                L389 281
                L487 305
                L475 369
                L400 408
                L316 350
                Z
              "
            />

            <path
              d="
                M307 298L392 314L482 330
                M313 326L396 347L478 353
                M389 281L400 408
                M442 294L440 387
              "
            />
          </g>

          <g
            fill="none"
            stroke={paint("metal")}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="
                M298 263
                L389 281
                L487 305
                L475 369
                L400 408
                L316 350
                Z
              "
            />

            <path
              d="
                M307 298L392 314L482 330
                M313 326L396 347L478 353
                M389 281L400 408
                M442 294L440 387
              "
            />
          </g>

          {/* Engineering annotations */}

          <g
            stroke="#B49A70"
            strokeWidth=".8"
            fill="none"
          >
            <path
              data-drawing-line
              d="M345 118L430 55H565"
            />

            <path
              data-drawing-line
              d="M475 350H565"
            />

            <path
              data-drawing-line
              d="
                M80 470V510
                M490 470V510
                M80 500H490
                M74 506L86 494
                M484 506L496 494
              "
            />
          </g>

          <g
            fill="#C8AE84"
            fontSize="12"
            fontFamily="IBM Plex Mono, monospace"
          >
            <text
              x="565"
              y="45"
              textAnchor="end"
            >
              OUTER SHELL
            </text>

            <text
              x="565"
              y="340"
              textAnchor="end"
            >
              FACE GRILLE
            </text>

            <text
              x="285"
              y="525"
              textAnchor="middle"
            >
              SIDE ELEVATION
            </text>
          </g>
        </g>
      )}
    </svg>
  );
}

/* Main exhibition */

export default function EngineeringExhibition() {
  const [selected, setSelected] =
    useState<ExhibitionId>("ball");

  const rootRef =
    useRef<HTMLElement>(null);

  const drawingRef =
    useRef<HTMLDivElement>(null);

  const copyRef =
    useRef<HTMLDivElement>(null);

  const active =
    exhibitionItems.find(
      (item) => item.id === selected
    ) ?? exhibitionItems[0];

  /* Animate equipment changes */

  useGSAP(
    () => {
      const reducedMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

      if (reducedMotion) return;

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline.fromTo(
        drawingRef.current,
        {
          scale: 0.91,
          x: 24,
        },
        {
          scale: 1,
          x: 0,
          duration: 0.85,
        },
        0
      );

      timeline.fromTo(
        "[data-exhibition-copy]",
        {
          y: 22,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.65,
          stagger: 0.07,
        },
        0
      );

      const lines =
        drawingRef.current?.querySelectorAll<
          SVGPathElement
        >("[data-drawing-line]");

      lines?.forEach((line, index) => {
        const length =
          line.getTotalLength();

        gsap.set(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        timeline.to(
          line,
          {
            strokeDashoffset: 0,
            duration: 0.85,
          },
          0.2 + index * 0.07
        );
      });
    },
    {
      scope: rootRef,
      dependencies: [selected],
      revertOnUpdate: true,
    }
  );

  /* Restrained pointer-driven perspective */

  useGSAP(
    () => {
      const root = rootRef.current;

      const drawing = drawingRef.current;

      if (!root || !drawing) return;

      const finePointer =
        window.matchMedia(
          "(pointer: fine)"
        ).matches;

      const reducedMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

      if (!finePointer || reducedMotion) {
        return;
      }

      const moveX = gsap.quickTo(
        drawing,
        "rotationY",
        {
          duration: 0.7,
          ease: "power3.out",
        }
      );

      const moveY = gsap.quickTo(
        drawing,
        "rotationX",
        {
          duration: 0.7,
          ease: "power3.out",
        }
      );

      function handleMove(
        event: PointerEvent
      ) {
        if (!root) return;

        const rect =
          root.getBoundingClientRect();

        const x =
          (event.clientX - rect.left) /
            rect.width -
          0.5;

        const y =
          (event.clientY - rect.top) /
            rect.height -
          0.5;

        moveX(x * 7);
        moveY(y * -7);
      }

      function handleLeave() {
        moveX(0);
        moveY(0);
      }

      root.addEventListener(
        "pointermove",
        handleMove
      );

      root.addEventListener(
        "pointerleave",
        handleLeave
      );

      return () => {
        root.removeEventListener(
          "pointermove",
          handleMove
        );

        root.removeEventListener(
          "pointerleave",
          handleLeave
        );
      };
    },
    {
      scope: rootRef,
    }
  );

  return (
    <section
      ref={rootRef}
      id="equipment-exhibition"
      aria-label="Equipment exhibition"
      className="
        relative
        isolate
        overflow-hidden
        text-white
        transition-colors
        duration-700
        ease-luxury
      "
      style={{
        backgroundColor:
          active.background,
      }}
    >
      <Container>
        <div
          className="
            grid
            min-w-0
            items-center
            gap-8
            py-12
            md:py-16
            lg:min-h-[540px]
            lg:grid-cols-[0.85fr_1.15fr]
            lg:gap-14
            xl:min-h-[620px]
          "
        >
          {/* Exhibition description */}

          <div
            ref={copyRef}
            className="
              relative
              z-10
              min-w-0
              max-w-[560px]
            "
          >
            <div className="overflow-hidden">
              <h2
                data-exhibition-copy
                className="
                  font-display
                  text-[clamp(3rem,5.5vw,6.25rem)]
                  font-normal
                  leading-[1.03]
                  tracking-[-0.04em]
                  text-balance
                "
              >
                {active.title}
              </h2>
            </div>

            <div className="mt-6 overflow-hidden">
              <p
                data-exhibition-copy
                className="
                  max-w-[440px]
                  text-[15px]
                  leading-[1.9]
                  text-white/75
                  md:text-base
                "
              >
                {active.description}
              </p>
            </div>

            <div
              data-exhibition-copy
              className="
                mt-8
                border-t
                border-white/20
                pt-5
              "
            >
              <p
                className="
                  font-interface
                  text-sm
                  text-white/50
                "
              >
                Principal materials
              </p>

              <p
                className="
                  mt-2
                  font-interface
                  text-lg
                  text-field-brass
                "
              >
                {active.material}
              </p>
            </div>

            <div
              data-exhibition-copy
              className="mt-9"
            >
              <Button
                href={active.href}
                variant="secondary"
                size="lg"
              >
                Enter the engineering studio
              </Button>
            </div>
          </div>

          {/* Technical drawing stage */}

          <div
            className="
              relative
              isolate
              min-w-0
              overflow-hidden
              border
              border-white/15
              transition-colors
              duration-700
            "
            style={{
              height:
                "clamp(320px, 53svh, 520px)",

              backgroundColor:
                active.surface,

              perspective: "1200px",
            }}
          >
            {/* Technical grid */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                inset-0
              "
              style={{
                backgroundImage: `
                  linear-gradient(
                    to right,
                    rgba(255,255,255,.035) 1px,
                    transparent 1px
                  ),
                  linear-gradient(
                    to bottom,
                    rgba(255,255,255,.035) 1px,
                    transparent 1px
                  )
                `,

                backgroundSize:
                  "32px 32px",
              }}
            />

            {/* Drawing information */}

            <div
              className="
                pointer-events-none
                absolute
                left-4
                top-4
                z-10
                sm:left-6
                sm:top-5
              "
            >
              <p
                className="
                  font-mono
                  text-[10px]
                  tracking-[0.08em]
                  text-field-brass
                "
              >
                FIELDWORK ENGINEERING
              </p>

              <p
                className="
                  mt-1
                  font-interface
                  text-sm
                  text-white/55
                "
              >
                {active.name}
              </p>
            </div>

            {/* Procedural equipment */}

            <div
              ref={drawingRef}
              className="
                absolute
                inset-0
                flex
                items-center
                justify-center
                px-2
                pb-5
                pt-7
                sm:px-6
              "
              style={{
                transformStyle:
                  "preserve-3d",
              }}
            >
              <EquipmentDrawing
                equipment={selected}
              />
            </div>

            <div
              className="
                pointer-events-none
                absolute
                bottom-3
                right-4
                font-mono
                text-[9px]
                text-white/35
              "
            >
              ILLUSTRATIVE / NOT TO SCALE
            </div>
          </div>
        </div>

        {/* Equipment selector */}

        <div
          role="group"
          aria-label="Select equipment"
          className="
            grid
            grid-cols-3
            border-t
            border-white/20
          "
        >
          {exhibitionItems.map(
            (item, index) => {
              const isActive =
                item.id === selected;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() =>
                    setSelected(item.id)
                  }
                  className={cn(
                    `
                      group
                      relative
                      min-w-0
                      overflow-hidden
                      px-3
                      py-6
                      text-left
                      transition-colors
                      duration-300
                      sm:px-6
                      sm:py-8
                      lg:px-8
                    `,
                    index !== 0 &&
                      "border-l border-white/20",

                    isActive
                      ? "bg-white/[0.07]"
                      : "hover:bg-white/[0.04]"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      `
                        absolute
                        inset-x-0
                        top-0
                        h-[2px]
                        origin-left
                        bg-field-brass
                        transition-transform
                        duration-500
                        ease-luxury
                      `,
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />

                  <span
                    className={cn(
                      `
                        block
                        font-interface
                        text-[15px]
                        leading-tight
                        transition-colors
                        sm:text-xl
                        lg:text-2xl
                      `,
                      isActive
                        ? "text-white"
                        : "text-white/60 group-hover:text-white"
                    )}
                  >
                    {item.name}
                  </span>

                  <span
                    className="
                      mt-2
                      hidden
                      font-interface
                      text-sm
                      text-white/45
                      lg:block
                    "
                  >
                    {item.material}
                  </span>
                </button>
              );
            }
          )}
        </div>
      </Container>
    </section>
  );
}