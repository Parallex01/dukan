import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";

import type {
  NavigationItem,
} from "@/data/navigation";

interface MegaMenuProps {
  item: NavigationItem;
  onClose: () => void;
}

const editorialContent: Record<
  string,
  {
    title: string;
    description: string;
    background: string;
  }
> = {
  Cricket: {
    title: "For the love of the game.",
    description:
      "Explore equipment for every innings, from the opening delivery to the final boundary.",
    background: "#501C29",
  },

  Sports: {
    title: "Made for movement.",
    description:
      "Discover equipment for the grounds and courts where your sporting journey unfolds.",
    background: "#142820",
  },

  Outdoor: {
    title: "Beyond the familiar.",
    description:
      "Equipment for the trails, landscapes and experiences waiting beyond the playing field.",
    background: "#243C30",
  },

  Craftsmanship: {
    title: "Every detail matters.",
    description:
      "Explore the materials, construction and engineering behind sporting equipment.",
    background: "#142820",
  },
};

function TechnicalIllustration({
  label,
}: {
  label: string;
}) {
  return (
    <svg
      viewBox="0 0 400 300"
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-0
        h-full
        w-full
        opacity-25
      "
    >
      {/* Technical grid */}

      <g
        stroke="#B49A70"
        strokeWidth=".5"
        opacity=".4"
      >
        {Array.from(
          { length: 21 },
          (_, index) => (
            <path
              key={`vertical-${index}`}
              d={`M${index * 20} 0V300`}
            />
          )
        )}

        {Array.from(
          { length: 16 },
          (_, index) => (
            <path
              key={`horizontal-${index}`}
              d={`M0 ${index * 20}H400`}
            />
          )
        )}
      </g>

      <g
        stroke="#D6C39E"
        strokeWidth="1"
        fill="none"
      >
        {label === "Craftsmanship" ? (
          <>
            <circle cx="310" cy="150" r="105" />

            <circle
              cx="310"
              cy="150"
              r="88"
              strokeDasharray="4 5"
            />

            <circle cx="310" cy="150" r="65" />

            <circle cx="310" cy="150" r="36" />

            <path d="M310 20V280M180 150H440" />

            <path d="M205 45L415 255M205 255L415 45" />

            <path
              d="M205 275H415M205 265V285M415 265V285"
            />
          </>
        ) : label === "Outdoor" ? (
          <>
            {Array.from(
              { length: 10 },
              (_, index) => {
                const rx = 145 - index * 12;
                const ry = 120 - index * 10;

                return (
                  <ellipse
                    key={index}
                    cx="310"
                    cy="155"
                    rx={rx}
                    ry={ry}
                    transform="rotate(-28 310 155)"
                  />
                );
              }
            )}

            <path
              d="M190 280L230 220L215 180L300 155L285 90L360 45"
              strokeDasharray="5 6"
              strokeWidth="2"
            />
          </>
        ) : (
          <>
            <rect
              x="180"
              y="45"
              width="240"
              height="210"
            />

            <path d="M300 45V255" />

            <circle cx="300" cy="150" r="43" />

            <path
              d="M180 95H230V205H180M420 95H370V205H420"
            />

            <path
              d="M180 125H200V175H180M420 125H400V175H420"
            />
          </>
        )}
      </g>
    </svg>
  );
}

export default function MegaMenu({
  item,
  onClose,
}: MegaMenuProps) {
  if (!item.groups?.length) return null;

  const editorial =
    editorialContent[item.label] ?? {
      title: `Explore ${item.label.toLowerCase()}.`,
      description:
        "Discover the FIELDWORK collection.",
      background: "#142820",
    };

  return (
    <div
      id="desktop-mega-menu"
      className="
        absolute
        left-0
        top-full
        z-50
        hidden
        w-full
        border-b
        border-field-border
        bg-white
        text-field-green
        shadow-[0_16px_30px_rgba(0,0,0,0.07)]
        lg:block
      "
    >
      <Container>
        <div
          className="
            grid
            max-h-[calc(100dvh-180px)]
            grid-cols-[minmax(0,1fr)_320px]
            items-stretch
            gap-10
            overflow-y-auto
            py-8
            xl:grid-cols-[minmax(0,1fr)_400px]
            xl:gap-16
          "
        >
          {/* Category directory */}

          <div className="flex min-w-0 flex-col">
            <div
              className="
                grid
                flex-1
                grid-cols-2
                content-start
                gap-x-10
                gap-y-8
              "
            >
              {item.groups.map((group) => (
                <div key={group.title}>
                  <h2
                    className="
                      mb-5
                      font-display
                      text-[25px]
                      font-normal
                      leading-tight
                      tracking-[-0.025em]
                    "
                  >
                    {group.title}
                  </h2>

                  <ul className="space-y-3">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={onClose}
                          className="
                            inline-block
                            font-interface
                            text-[16px]
                            leading-relaxed
                            text-field-muted
                            transition-colors
                            duration-300
                            hover:text-field-burgundy
                            hover:underline
                            hover:underline-offset-4
                          "
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Main category destination */}

            <div
              className="
                mt-8
                border-t
                border-field-border
                pt-5
              "
            >
              <Link
                href={item.href}
                onClick={onClose}
                className="
                  inline-block
                  border-b
                  border-field-brass
                  pb-1
                  font-interface
                  text-[16px]
                  font-medium
                  transition-colors
                  hover:text-field-burgundy
                "
              >
                Explore all {item.label.toLowerCase()}
              </Link>
            </div>
          </div>

          {/* Editorial feature */}

          {item.feature ? (
            <Link
              href={item.feature.href}
              onClick={onClose}
              className="
                group
                block
                min-w-0
              "
            >
              <div
                className="
                  relative
                  aspect-[16/9]
                  overflow-hidden
                  bg-field-burgundy
                "
              >
                <Image
                  src={item.feature.image}
                  alt={item.feature.title}
                  fill
                  sizes="400px"
                  className="
                    object-contain
                    p-5
                    transition-transform
                    duration-700
                    ease-luxury
                    group-hover:scale-105
                  "
                />
              </div>

              <h3
                className="
                  mt-4
                  font-display
                  text-[30px]
                  font-normal
                  leading-[1.12]
                  tracking-[-0.025em]
                "
              >
                {item.feature.title}
              </h3>

              <p
                className="
                  mt-3
                  text-[14px]
                  leading-[1.75]
                  text-field-muted
                "
              >
                {item.feature.description}
              </p>

              <span
                className="
                  mt-4
                  inline-block
                  border-b
                  border-field-brass
                  pb-1
                  font-interface
                  text-[15px]
                  font-medium
                "
              >
                {item.feature.linkLabel}
              </span>
            </Link>
          ) : (
            <Link
              href={item.href}
              onClick={onClose}
              style={{
                backgroundColor:
                  editorial.background,
              }}
              className="
                group
                relative
                isolate
                flex
                min-h-[290px]
                flex-col
                justify-end
                overflow-hidden
                p-8
                text-white
                xl:p-10
              "
            >
              <TechnicalIllustration
                label={item.label}
              />

              <div className="relative z-10">
                <h3
                  className="
                    max-w-[300px]
                    font-display
                    text-[36px]
                    font-normal
                    leading-[1.08]
                    tracking-[-0.025em]
                    xl:text-[42px]
                  "
                >
                  {editorial.title}
                </h3>

                <p
                  className="
                    mt-4
                    max-w-[290px]
                    text-[14px]
                    leading-[1.8]
                    text-white/75
                  "
                >
                  {editorial.description}
                </p>

                <span
                  className="
                    mt-6
                    inline-block
                    border-b
                    border-field-brass
                    pb-1
                    font-interface
                    text-[15px]
                    font-medium
                    transition-colors
                    group-hover:text-field-brass
                  "
                >
                  Discover {item.label.toLowerCase()}
                </span>
              </div>
            </Link>
          )}
        </div>
      </Container>
    </div>
  );
}