
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type StudioId = "ball" | "bat" | "helmet";

interface Studio {
  id: StudioId;
  name: string;
  description: string;
  href: string;
  background: string;
}

const studios: Studio[] = [
  {
    id: "ball",
    name: "Cricket Ball",
    description: "Leather & construction",
    href: "/engineering/cricket-ball/",
    background: "#501c29",
  },
  {
    id: "bat",
    name: "Cricket Bat",
    description: "Willow & geometry",
    href: "/engineering/cricket-bat/",
    background: "#142820",
  },
  {
    id: "helmet",
    name: "Cricket Helmet",
    description: "Shell & structure",
    href: "/engineering/cricket-helmet/",
    background: "#171917",
  },
];

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

/* Equipment illustrations */

function StudioIllustration({
  studio,
}: {
  studio: StudioId;
}) {
  return (
    <svg
      viewBox="0 0 100 80"
      fill="none"
      aria-hidden="true"
      className="
        h-[48px]
        w-[60px]
        shrink-0
        transition-transform
        duration-500
        group-hover:scale-110
        sm:h-[64px]
        sm:w-[80px]
        lg:h-[70px]
        lg:w-[88px]
        motion-reduce:transform-none
      "
    >
      {studio === "ball" && (
        <>
          {/* Construction guides */}

          <g
            stroke="#B49A70"
            strokeWidth=".5"
            strokeDasharray="3 4"
            opacity=".35"
          >
            <path d="M50 3V77" />
            <path d="M13 40H87" />
          </g>

          {/* Leather casing */}

          <circle
            cx="50"
            cy="40"
            r="29"
            fill="#793542"
            stroke="#C2A786"
            strokeWidth="1"
          />

          <path
            d="
              M31 19
              Q15 40 31 61
            "
            stroke="#A9656E"
            strokeWidth="1"
          />

          <path
            d="
              M69 19
              Q85 40 69 61
            "
            stroke="#38121C"
            strokeWidth="1.2"
          />

          {/* Central seam */}

          <path
            d="
              M49 12
              Q29 40 49 68
            "
            stroke="#38121C"
            strokeWidth="6"
            strokeLinecap="round"
          />

          <path
            d="
              M49 12
              Q29 40 49 68
            "
            stroke="#B77A7E"
            strokeWidth="2"
          />

          {/* Individual stitches */}

          {Array.from(
            { length: 15 },
            (_, index) => {
              const t = (index + 1) / 16;

              const y = 12 + t * 56;

              const x =
                49 - 40 * t * (1 - t);

              return (
                <g
                  key={index}
                  stroke="#D8BD92"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                >
                  <path
                    d={`M${x - 6} ${y - 1}l4 2`}
                  />

                  <path
                    d={`M${x + 2} ${y - 1}l4 2`}
                  />
                </g>
              );
            }
          )}

          <path
            d="M32 22Q46 10 60 17"
            stroke="#D59B9F"
            strokeWidth="1.2"
            opacity=".5"
          />
        </>
      )}

      {studio === "bat" && (
        <>
          {/* Construction guides */}

          <g
            stroke="#B49A70"
            strokeWidth=".5"
            strokeDasharray="3 4"
            opacity=".35"
          >
            <path d="M50 3V77" />
            <path d="M13 40H87" />
          </g>

          <g transform="rotate(28 50 40)">
            {/* Willow blade */}

            <path
              d="
                M46 24
                L54 24
                L54 30
                L61 35
                V70
                Q50 75 39 70
                V35
                L46 30
                Z
              "
              fill="#D7BC8C"
              stroke="#F0D9B0"
              strokeWidth=".8"
            />

            {/* Handle */}

            <rect
              x="46"
              y="5"
              width="8"
              height="23"
              rx="1.5"
              fill="#71313E"
              stroke="#AC7580"
              strokeWidth=".8"
            />

            {/* Grip texture */}

            {Array.from(
              { length: 8 },
              (_, index) => (
                <path
                  key={index}
                  d={`
                    M47 ${7 + index * 2.5}
                    L50 ${9 + index * 2.5}
                    L53 ${7 + index * 2.5}
                  `}
                  stroke="#B77C88"
                  strokeWidth=".65"
                />
              )
            )}

            {/* Willow grain */}

            {Array.from(
              { length: 7 },
              (_, index) => {
                const x = 42 + index * 2.5;

                return (
                  <path
                    key={index}
                    d={`
                      M${x} 37
                      Q${x + 1} 52
                      ${x} 69
                    `}
                    stroke="#9B7849"
                    strokeWidth=".65"
                    opacity=".7"
                  />
                );
              }
            )}

            <path
              d="M42 36V68M58 36V68"
              stroke="#F1DEB9"
              strokeWidth="1"
            />

            <path
              d="M39 68Q50 72 61 68"
              stroke="#9B7849"
              strokeWidth=".8"
            />
          </g>
        </>
      )}

      {studio === "helmet" && (
        <>
          {/* Construction guides */}

          <g
            stroke="#B49A70"
            strokeWidth=".5"
            strokeDasharray="3 4"
            opacity=".35"
          >
            <path d="M50 3V77" />
            <path d="M13 40H87" />
          </g>

          {/* Outer shell */}

          <path
            d="
              M20 46
              C12 29 22 12 42 9
              C63 5 80 20 80 39
              L57 39
              L48 48
              L45 60
              L27 60
              Z
            "
            fill="#343A36"
            stroke="#B49A70"
            strokeWidth="1"
          />

          {/* Shell highlight */}

          <path
            d="
              M23 33
              Q26 13 49 13
              Q68 13 75 30
            "
            stroke="#777F79"
            strokeWidth="1.2"
          />

          {/* Peak */}

          <path
            d="
              M55 37
              L86 39
              L86 43
              L54 43
              Z
            "
            fill="#252925"
            stroke="#A2A7A3"
            strokeWidth=".8"
          />

          {/* Ear protection */}

          <path
            d="
              M27 41
              Q38 34 48 42
              L42 57
              H28
              Z
            "
            fill="#222622"
            stroke="#737A74"
            strokeWidth=".8"
          />

          {/* Protective face grille */}

          <g
            stroke="#BFC4BF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="
                M53 44
                L86 46
                L79 68
                L45 68
                L40 57
              "
            />

            <path d="M44 55L83 56" />

            <path d="M49 44L52 68" />

            <path d="M64 45L64 68" />

            <path d="M77 46L74 68" />
          </g>

          <circle
            cx="42"
            cy="48"
            r="2.5"
            fill="#B49A70"
          />
        </>
      )}
    </svg>
  );
}

/* Shared engineering studio navigation */

export default function StudioNavigation() {
  const pathname = usePathname();

  const currentPath = normalizePath(pathname);

  const activeStudio = studios.find(
    (studio) =>
      normalizePath(studio.href) === currentPath
  );

  /*
    Do not display this navigation on the
    main Craftsmanship landing page.

    Only show it inside the three studios.
  */

  if (!activeStudio) {
    return null;
  }

  return (
    <div
      className="
        relative
        border-b
        border-white/15
        bg-field-green-deep
        text-white
      "
    >
      <Container>
        <div
          className="
            flex
            items-center
            justify-between
            gap-4
            pb-3
            pt-4
            sm:pb-4
            sm:pt-5
          "
        >
          <p
            className="
              font-interface
              text-base
              font-medium
              sm:text-lg
            "
          >
            Engineering Studio
          </p>

          <Link
            href="/engineering/"
            className="
              shrink-0
              border-b
              border-field-brass/50
              pb-0.5
              font-interface
              text-xs
              text-field-brass
              transition-colors
              duration-200
              hover:border-white
              hover:text-white
              sm:text-sm
            "
          >
            All studios
          </Link>
        </div>

        <nav
          aria-label="Engineering studio navigation"
          className="
            grid
            grid-cols-3
            gap-2
            pb-4
            sm:gap-3
            sm:pb-5
          "
        >
          {studios.map((studio) => {
            const isActive =
              studio.id === activeStudio.id;

            return (
              <Link
                key={studio.id}
                href={studio.href}
                aria-current={
                  isActive ? "page" : undefined
                }
                style={{
                  backgroundColor:
                    studio.background,
                }}
                className={cn(
                  `
                    group
                    relative
                    flex
                    min-w-0
                    flex-col
                    items-center
                    justify-center
                    overflow-hidden
                    border
                    px-1
                    py-2
                    text-center
                    transition-colors
                    duration-300
                    sm:px-3
                    sm:py-2.5
                    lg:flex-row
                    lg:justify-start
                    lg:gap-4
                    lg:px-5
                    lg:text-left
                    xl:gap-6
                    xl:px-7
                  `,
                  isActive
                    ? "border-field-brass"
                    : `
                        border-white/15
                        hover:border-field-brass/70
                      `
                )}
              >
                <StudioIllustration
                  studio={studio.id}
                />

                <div className="min-w-0">
                  <span
                    className={cn(
                      `
                        block
                        font-interface
                        text-[12px]
                        font-medium
                        leading-tight
                        transition-colors
                        sm:text-base
                        lg:text-lg
                        xl:text-xl
                      `,
                      isActive
                        ? "text-white"
                        : `
                            text-white/75
                            group-hover:text-white
                          `
                    )}
                  >
                    {studio.name}
                  </span>

                  <span
                    className="
                      mt-1
                      hidden
                      font-interface
                      text-xs
                      leading-relaxed
                      text-white/50
                      sm:block
                      xl:text-sm
                    "
                  >
                    {studio.description}
                  </span>
                </div>

                {/* Active studio indicator */}

                <span
                  aria-hidden="true"
                  className={cn(
                    `
                      absolute
                      inset-x-0
                      bottom-0
                      h-[2px]
                      origin-center
                      bg-field-brass
                      transition-transform
                      duration-300
                      motion-reduce:transition-none
                    `,
                    isActive
                      ? "scale-x-100"
                      : `
                          scale-x-0
                          group-hover:scale-x-100
                        `
                  )}
                />
              </Link>
            );
          })}
        </nav>
      </Container>
    </div>
  );
}
