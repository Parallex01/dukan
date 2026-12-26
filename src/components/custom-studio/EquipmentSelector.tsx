import Link from "next/link";

import { cn } from "@/lib/utils";

import {
  customEquipment,
} from "@/data/custom-studio/equipment";

import type {
  EquipmentSlug,
} from "@/types/customization";

interface EquipmentSelectorProps {
  active?: EquipmentSlug;
}

const studioItems = [
  {
    slug: "cricket-bat",
    name: "Cricket Bat",
    description: "Willow, geometry and balance",
    background: "#142820",
  },
  {
    slug: "cricket-helmet",
    name: "Cricket Helmet",
    description: "Fit, shell and finish",
    background: "#171917",
  },
  {
    slug: "tennis-racket",
    name: "Tennis Racket",
    description: "Frame, grip and tension",
    background: "#501C29",
  },
  {
    slug: "backpack",
    name: "Expedition Backpack",
    description: "Capacity, fit and storage",
    background: "#35443B",
  },
] as const;

function EquipmentIllustration({
  slug,
}: {
  slug: EquipmentSlug;
}) {
  return (
    <svg
      viewBox="0 0 200 180"
      className="h-full w-full"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="#D8C39D"
        strokeWidth="1.2"
        strokeLinejoin="round"
      >
        {slug === "cricket-bat" && (
          <>
            <rect
              x="92"
              y="15"
              width="16"
              height="55"
              rx="4"
              fill="#501C29"
            />

            <path
              d="
                M94 70
                Q90 78 77 85
                Q70 90 70 105
                V155
                Q100 163 130 155
                V105
                Q130 90 123 85
                Q110 78 106 70Z
              "
              fill="#D8C39D"
              fillOpacity=".15"
            />

            {[80, 90, 100, 110, 120].map(
              (x) => (
                <path
                  key={x}
                  d={`M${x} 95V154`}
                  opacity=".35"
                />
              )
            )}

            <path
              d="M50 15V160M45 15H65M45 160H65"
              opacity=".6"
            />
          </>
        )}

        {slug === "cricket-helmet" && (
          <>
            <path
              d="
                M40 100
                C20 30 95 5 145 40
                Q175 65 160 105
                H105
                L85 135
                H55Z
              "
              fill="#D8C39D"
              fillOpacity=".08"
            />

            <path
              d="
                M105 105H175
                L160 155H95Z
                M115 105L110 155
                M135 105L130 155
                M155 105L150 155
                M102 125H168
                M98 140H164
              "
            />

            <circle cx="75" cy="100" r="12" />
          </>
        )}

        {slug === "tennis-racket" && (
          <>
            <ellipse
              cx="100"
              cy="60"
              rx="42"
              ry="49"
            />

            <ellipse
              cx="100"
              cy="60"
              rx="35"
              ry="42"
            />

            <path
              d="
                M70 96L95 128
                H105L130 96
              "
            />

            <rect
              x="94"
              y="128"
              width="12"
              height="42"
              rx="3"
            />

            {[80, 90, 100, 110, 120].map(
              (x) => (
                <path
                  key={x}
                  d={`M${x} 26V94`}
                  opacity=".45"
                />
              )
            )}

            {[35, 45, 55, 65, 75, 85].map(
              (y) => (
                <path
                  key={y}
                  d={`M73 ${y}H127`}
                  opacity=".45"
                />
              )
            )}
          </>
        )}

        {slug === "backpack" && (
          <>
            <rect
              x="57"
              y="30"
              width="86"
              height="130"
              rx="18"
              fill="#D8C39D"
              fillOpacity=".08"
            />

            <path
              d="
                M85 30V18H115V30
                M57 60H143
                M70 45V150
                M130 45V150
              "
            />

            <rect
              x="75"
              y="95"
              width="50"
              height="48"
              rx="8"
            />

            <path
              d="
                M45 95H57V145H45Z
                M143 95H155V145H143Z
              "
            />
          </>
        )}
      </g>
    </svg>
  );
}

export default function EquipmentSelector({
  active,
}: EquipmentSelectorProps) {
  return (
    <div
      className="
        grid grid-cols-2 gap-3
        lg:grid-cols-4 lg:gap-5
      "
    >
      {studioItems.map((item) => {
        const available =
          customEquipment.some(
            (equipment) =>
              equipment.slug === item.slug
          );

        const isActive =
          active === item.slug;

        const content = (
          <>
            <div
              className="
                h-[130px] overflow-hidden
                sm:h-[180px]
              "
              style={{
                backgroundColor:
                  item.background,
              }}
            >
              <div
                className="
                  h-full w-full
                  transition-transform
                  duration-700
                  group-hover:scale-105
                  motion-reduce:transition-none
                "
              >
                <EquipmentIllustration
                  slug={item.slug}
                />
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <h3
                className="
                  font-interface
                  text-base font-medium
                  text-field-green
                  sm:text-lg
                "
              >
                {item.name}
              </h3>

              <p
                className="
                  mt-2 text-xs
                  leading-relaxed
                  text-field-muted
                  sm:text-sm
                "
              >
                {item.description}
              </p>

              <p
                className="
                  mt-4 font-interface
                  text-xs font-medium
                  sm:text-sm
                "
              >
                {isActive
                  ? "Current studio"
                  : available
                    ? "Configure equipment"
                    : "Coming soon"}
              </p>
            </div>
          </>
        );

        const className = cn(
          `
            group block overflow-hidden
            border transition-colors
          `,
          isActive
            ? "border-field-green"
            : "border-field-border",

          available
            ? "hover:border-field-green"
            : "opacity-60"
        );

        return available ? (
          <Link
            key={item.slug}
            href={`/custom-studio/${item.slug}/`}
            aria-current={
              isActive ? "page" : undefined
            }
            className={className}
          >
            {content}
          </Link>
        ) : (
          <article
            key={item.slug}
            className={className}
          >
            {content}
          </article>
        );
      })}
    </div>
  );
}