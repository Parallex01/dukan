"use client";

import {
  useId,
  useLayoutEffect,
  useRef,
} from "react";

import gsap from "gsap";

import {
  batParts,
  type BatPartId,
  type BatView,
} from "@/data/engineering/cricket-bat";

interface BatTechnicalDrawingProps {
  view: BatView;
  selectedPart: BatPartId;
  showMeasurements: boolean;
  onSelectPart: (part: BatPartId) => void;
}

const FRONT_OUTLINE = `
  M274 130
  Q300 120 326 130
  L326 270
  Q326 289 350 304
  Q368 315 370 344
  L370 660
  Q370 681 300 685
  Q230 681 230 660
  L230 344
  Q232 315 250 304
  Q274 289 274 270
  Z
`;

const SIDE_OUTLINE = `
  M278 130
  L318 130
  L318 270
  Q320 300 338 330
  C380 390 396 455 390 515
  Q382 585 339 660
  L328 685
  L278 685
  Z
`;

export default function BatTechnicalDrawing({
  view,
  selectedPart,
  showMeasurements,
  onSelectPart,
}: BatTechnicalDrawingProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  const highlightRef =
    useRef<SVGRectElement>(null);

  const uid = useId().replace(/:/g, "");

  const ids = {
    wood: `${uid}-wood`,
    sideWood: `${uid}-side-wood`,
    grip: `${uid}-grip`,
    gripTexture: `${uid}-grip-texture`,
    grain: `${uid}-grain`,
    clip: `${uid}-clip`,
    edge: `${uid}-edge`,
  };

  const isFront = view === "front";

  const outline = isFront
    ? FRONT_OUTLINE
    : SIDE_OUTLINE;

  const activePart =
    batParts.find(
      (part) => part.id === selectedPart
    ) ?? batParts[2];

  /* Technical drawing animation */

  useLayoutEffect(() => {
    const svg = svgRef.current;

    if (!svg) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const context = gsap.context(() => {
      const paths =
        svg.querySelectorAll<SVGGeometryElement>(
          "[data-draw]"
        );

      paths.forEach((path, index) => {
        const length = path.getTotalLength();

        if (!length) return;

        gsap.fromTo(
          path,
          {
            strokeDasharray: length,
            strokeDashoffset: length,
          },
          {
            strokeDashoffset: 0,
            duration: 0.85,
            delay: Math.min(
              index * 0.035,
              0.3
            ),
            ease: "power2.inOut",
            clearProps:
              "strokeDasharray,strokeDashoffset",
          }
        );
      });
    }, svg);

    return () => context.revert();
  }, [view, showMeasurements]);

  /* Animated construction highlight */

  useLayoutEffect(() => {
    if (!highlightRef.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const tween = gsap.to(
      highlightRef.current,
      {
        attr: {
          x: isFront ? 218 : 266,
          y: activePart.y,
          width: isFront ? 164 : 136,
          height: activePart.height,
        },
        duration: reducedMotion ? 0 : 0.45,
        ease: "power3.inOut",
        overwrite: true,
      }
    );

    return () => {
      tween.kill();
    };
  }, [activePart, isFront]);

  return (
    <svg
      ref={svgRef}
      viewBox="70 95 555 640"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="group"
      aria-label="Interactive cricket bat construction illustration"
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        maxHeight: "100%",
        overflow: "hidden",
      }}
    >
      <defs>
        {/* Willow material */}

        <linearGradient
          id={ids.wood}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            stopColor="#9D7745"
          />

          <stop
            offset="8%"
            stopColor="#C7A775"
          />

          <stop
            offset="22%"
            stopColor="#DFC89D"
          />

          <stop
            offset="48%"
            stopColor="#EAD8B4"
          />

          <stop
            offset="75%"
            stopColor="#DCC297"
          />

          <stop
            offset="92%"
            stopColor="#C5A16E"
          />

          <stop
            offset="100%"
            stopColor="#947043"
          />
        </linearGradient>

        {/* Side profile shading */}

        <linearGradient
          id={ids.sideWood}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            stopColor="#E3CBA0"
          />

          <stop
            offset="25%"
            stopColor="#D7B985"
          />

          <stop
            offset="65%"
            stopColor="#AD8958"
          />

          <stop
            offset="100%"
            stopColor="#755331"
          />
        </linearGradient>

        {/* Rubber grip shading */}

        <linearGradient
          id={ids.grip}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            stopColor="#260C13"
          />

          <stop
            offset="25%"
            stopColor="#652735"
          />

          <stop
            offset="50%"
            stopColor="#803D49"
          />

          <stop
            offset="80%"
            stopColor="#501C29"
          />

          <stop
            offset="100%"
            stopColor="#260C13"
          />
        </linearGradient>

        {/* Procedural rubber grip pattern */}

        <pattern
          id={ids.gripTexture}
          width="9"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-2 0L4 5L10 0"
            stroke="#C28C95"
            strokeOpacity=".4"
            strokeWidth="1.2"
          />

          <path
            d="M-2 3L4 8L10 3"
            stroke="#1C080E"
            strokeOpacity=".75"
            strokeWidth="1.6"
          />

          <path
            d="M0 10H9"
            stroke="#200A11"
            strokeOpacity=".3"
            strokeWidth=".5"
          />
        </pattern>

        {/* Fine wood surface texture */}

        <filter
          id={ids.grain}
          x="0%"
          y="0%"
          width="100%"
          height="100%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".18 .008"
            numOctaves="3"
            seed="12"
            result="noise"
          />

          <feColorMatrix
            in="noise"
            type="saturate"
            values="0"
            result="grayNoise"
          />

          <feComponentTransfer
            in="grayNoise"
            result="softNoise"
          >
            <feFuncA
              type="linear"
              slope=".14"
            />
          </feComponentTransfer>

          <feBlend
            in="SourceGraphic"
            in2="softNoise"
            mode="multiply"
          />
        </filter>

        {/* Restrict texture to bat silhouette */}

        <clipPath id={ids.clip}>
          <path d={outline} />
        </clipPath>

        {/* Edge highlight */}

        <linearGradient
          id={ids.edge}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            stopColor="#F6E6C6"
            stopOpacity=".7"
          />

          <stop
            offset="50%"
            stopColor="#F6E6C6"
            stopOpacity=".1"
          />

          <stop
            offset="100%"
            stopColor="#F6E6C6"
            stopOpacity=".5"
          />
        </linearGradient>
      </defs>

      {/* Technical centre axis */}

      <path
        d="M300 105V704"
        stroke="#B49A70"
        strokeDasharray="4 7"
        opacity=".22"
      />

      {/* Bat body */}

      <g key={view}>
        <path
          d={outline}
          fill={
            isFront
              ? `url(#${ids.wood})`
              : `url(#${ids.sideWood})`
          }
          stroke="#D7C29A"
          strokeWidth="1.8"
        />

        {/* Procedural willow grain */}

        <g clipPath={`url(#${ids.clip})`}>
          <rect
            x="225"
            y="275"
            width="180"
            height="420"
            fill="#D8BD8D"
            opacity=".18"
            filter={`url(#${ids.grain})`}
          />

          {Array.from(
            { length: 34 },
            (_, index) => {
              const x = 232 + index * 5;

              const wave =
                Math.sin(index * 1.7) * 4;

              return (
                <path
                  key={index}
                  d={`
                    M${x} 280
                    C${x + wave} 390
                     ${x - wave} 490
                     ${x + wave * 0.5} 690
                  `}
                  stroke={
                    index % 4 === 0
                      ? "#89653B"
                      : "#A17E4E"
                  }
                  strokeWidth={
                    index % 4 === 0
                      ? 1.25
                      : 0.45
                  }
                  opacity={
                    index % 4 === 0
                      ? 0.48
                      : 0.25
                  }
                />
              );
            }
          )}

          {/* Fine secondary grain */}

          {Array.from(
            { length: 45 },
            (_, index) => {
              const x = 230 + index * 3.7;

              return (
                <path
                  key={index}
                  d={`
                    M${x} 310
                    Q${x + 1.5} 480
                     ${x - 1} 680
                  `}
                  stroke="#F4E3BF"
                  strokeWidth=".5"
                  opacity=".24"
                />
              );
            }
          )}
        </g>

        {/* Polished blade edges */}

        <path
          d={outline}
          stroke={`url(#${ids.edge})`}
          strokeWidth="3"
        />

        {isFront ? (
          <>
            {/* Blade shoulders */}

            <path
              d="M274 275L300 350L326 275"
              stroke="#967244"
              strokeWidth="1.3"
              opacity=".75"
            />

            {/* Blade edge details */}

            <path
              d="
                M240 350V652
                Q240 666 300 672
                Q360 666 360 652
                V350
              "
              stroke="#F3DFB8"
              strokeWidth="1.3"
              opacity=".65"
            />

            {/* Toe profile */}

            <path
              d="M230 650Q300 669 370 650"
              stroke="#927045"
              strokeWidth="1.5"
              opacity=".7"
            />

            {/* Restrained branding */}

            <text
              x="300"
              y="397"
              textAnchor="middle"
              fill="#501C29"
              fontSize="13"
              letterSpacing="1.6"
              fontFamily="Georgia, serif"
            >
              FIELDWORK
            </text>
          </>
        ) : (
          <>
            {/* Flat striking face */}

            <path
              d="M278 320V680"
              stroke="#F1DDB6"
              strokeWidth="3"
            />

            {/* Raised spine */}

            <path
              d="
                M318 320
                C350 390 370 450 365 515
                Q357 585 320 660
              "
              stroke="#77542E"
              strokeWidth="1.8"
              opacity=".75"
            />

            <path
              d="
                M311 325
                C342 410 357 470 350 530
                Q341 590 310 660
              "
              stroke="#F3DDB4"
              strokeWidth="1.2"
              opacity=".65"
            />
          </>
        )}

        {/* Grip material */}

        <rect
          x={isFront ? 274 : 278}
          y="130"
          width={isFront ? 52 : 40}
          height="145"
          rx="5"
          fill={`url(#${ids.grip})`}
          stroke="#A6757F"
          strokeWidth="1"
        />

        <rect
          x={isFront ? 274 : 278}
          y="130"
          width={isFront ? 52 : 40}
          height="145"
          rx="5"
          fill={`url(#${ids.gripTexture})`}
        />

        {/* Grip end cap */}

        <rect
          x={isFront ? 272 : 276}
          y="127"
          width={isFront ? 56 : 44}
          height="8"
          rx="3"
          fill="#38121C"
          stroke="#91616C"
          strokeWidth=".8"
        />

        {/* Grip lower band */}

        <rect
          x={isFront ? 274 : 278}
          y="265"
          width={isFront ? 52 : 40}
          height="10"
          rx="2"
          fill="#38121C"
          stroke="#91616C"
          strokeWidth=".6"
        />

        {/* Illustrative striking region */}

        {isFront &&
          selectedPart === "sweet-spot" && (
            <g>
              <ellipse
                cx="300"
                cy="530"
                rx="53"
                ry="65"
                fill="#501C29"
                fillOpacity=".12"
                stroke="#501C29"
                strokeWidth="1.8"
                strokeDasharray="6 5"
              />

              <ellipse
                cx="300"
                cy="530"
                rx="30"
                ry="40"
                stroke="#501C29"
                strokeWidth="1.2"
                strokeDasharray="3 5"
              />
            </g>
          )}
      </g>

      {/* Measurement system */}

      {showMeasurements && (
        <g
          stroke="#B49A70"
          strokeWidth="1.2"
        >
          {/* Overall length */}

          <path
            data-draw
            d="
              M215 130H155
              M215 685H155
              M170 130V685
              M164 136L176 124
              M164 691L176 679
            "
          />

          <text
            x="149"
            y="407"
            transform="rotate(-90 149 407)"
            textAnchor="middle"
            fill="#D6C09A"
            stroke="none"
            fontSize="16"
            letterSpacing="1.2"
          >
            OVERALL LENGTH
          </text>

          {/* Handle length */}

          <path
            data-draw
            d="
              M335 130H395
              M335 275H395
              M385 130V275
              M379 136L391 124
              M379 281L391 269
            "
          />

          <text
            x="406"
            y="202"
            transform="rotate(-90 406 202)"
            textAnchor="middle"
            fill="#D6C09A"
            stroke="none"
            fontSize="14"
          >
            HANDLE
          </text>

          {/* Width and depth */}

          <path
            data-draw
            d={
              isFront
                ? `
                  M230 693V715
                  M370 693V715
                  M230 705H370
                `
                : `
                  M278 693V715
                  M390 520V715
                  M278 705H390
                `
            }
          />

          <text
            x={isFront ? 300 : 334}
            y="730"
            textAnchor="middle"
            fill="#D6C09A"
            stroke="none"
            fontSize="14"
          >
            {isFront
              ? "BLADE WIDTH"
              : "PROFILE DEPTH"}
          </text>
        </g>
      )}

      {/* Selected construction region */}

      <rect
        ref={highlightRef}
        x="218"
        y="350"
        width="164"
        height="220"
        rx="2"
        fill="#B49A70"
        fillOpacity=".045"
        stroke="#E5C99A"
        strokeWidth="1.5"
        strokeDasharray="6 5"
        pointerEvents="none"
      />

      {/* Interactive annotation system */}

      {batParts.map((part) => {
        const selected =
          selectedPart === part.id;

        const startX = isFront ? 380 : 400;

        return (
          <g
            key={part.id}
            role="button"
            tabIndex={0}
            aria-label={part.name}
            aria-pressed={selected}
            data-annotation="true"
            onClick={() =>
              onSelectPart(part.id)
            }
            onKeyDown={(event) => {
              if (
                event.key === "Enter" ||
                event.key === " "
              ) {
                event.preventDefault();

                onSelectPart(part.id);
              }
            }}
            className="
              cursor-pointer
              outline-none
              transition-opacity
              duration-200
              hover:opacity-100
              focus-visible:opacity-100
            "
            opacity={selected ? 1 : 0.75}
          >
            <rect
              x={startX}
              y={part.centerY - 30}
              width={610 - startX}
              height="60"
              fill="transparent"
            />

            <path
              d={`
                M${startX} ${part.centerY}
                H445
                L462 ${part.centerY - 14}
                H605
              `}
              stroke={
                selected
                  ? "#E5C99A"
                  : "#A28E6B"
              }
              strokeWidth={
                selected ? 1.8 : 1
              }
            />

            <text
              x="605"
              y={part.centerY - 24}
              fill={
                selected
                  ? "#F5DEB8"
                  : "#E1E6E2"
              }
              fontSize="18"
              fontWeight={
                selected ? 500 : 400
              }
              textAnchor="end"
              className="font-interface"
            >
              {part.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}