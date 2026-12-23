"use client";

import {
  useRef,
  useState,
} from "react";

import Link from "next/link";

import {
  RotateCcw,
  Ruler,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import SportDrawing from
  "@/components/sports/SportDrawing";

import {
  sportsGrounds,
  type SportId,
} from "@/data/sports-grounds";

import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export default function SportsCategories() {
  const [selected, setSelected] =
    useState<SportId>("cricket");

  const [showGuides, setShowGuides] =
    useState(true);

  const [replayKey, setReplayKey] =
    useState(0);

  const rootRef =
    useRef<HTMLElement>(null);

  const active =
    sportsGrounds.find(
      (sport) => sport.id === selected
    ) ?? sportsGrounds[0];

  useGSAP(
    () => {
      const reducedMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

      if (reducedMotion) return;

      gsap.fromTo(
        "[data-sport-copy]",
        {
          y: 14,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.55,
          stagger: 0.07,
          ease: "power3.out",
        }
      );
    },
    {
      scope: rootRef,
      dependencies: [selected],
      revertOnUpdate: true,
    }
  );

  function selectSport(id: SportId) {
    setSelected(id);
  }

  return (
    <section
      ref={rootRef}
      id="sports"
      className="
        bg-white
        py-16
        text-field-green
        md:py-20
        xl:py-24
      "
    >
      <Container>
        {/* Section heading */}

        <div
          className="
            mb-9
            flex
            flex-col
            justify-between
            gap-5
            md:flex-row
            md:items-end
          "
        >
          <div>
            <h2
              className="
                font-display
                text-[clamp(2.75rem,5vw,5.25rem)]
                font-normal
                leading-[1.06]
                tracking-[-0.035em]
              "
            >
              Find your field.
            </h2>

            <p
              className="
                mt-4
                max-w-[520px]
                text-[15px]
                leading-[1.8]
                text-field-muted
              "
            >
              Explore the grounds, courts and
              environments that define your
              sporting pursuits.
            </p>
          </div>

          <Link
            href="/categories/"
            className="
              w-fit
              shrink-0
              border-b
              border-field-green
              pb-1
              font-interface
              text-[16px]
              font-medium
              transition-colors
              hover:text-field-burgundy
            "
          >
            Explore all sports
          </Link>
        </div>

        {/* Interactive ground exhibition */}

        <div
          className="
            overflow-hidden
            text-white
            transition-colors
            duration-700
            ease-luxury
          "
          style={{
            backgroundColor: active.background,
          }}
        >
          <div
            className="
              grid
              min-w-0
              lg:grid-cols-[260px_minmax(0,1fr)]
              xl:grid-cols-[300px_minmax(0,1fr)]
            "
          >
            {/* Sport selector */}

            <div
              className="
                border-b
                border-white/15
                lg:border-b-0
                lg:border-r
              "
            >
              <div
                className="
                  hidden
                  border-b
                  border-white/15
                  px-7
                  py-6
                  lg:block
                "
              >
                <p
                  className="
                    font-interface
                    text-sm
                    text-white/55
                  "
                >
                  Sporting disciplines
                </p>
              </div>

              <div
                role="group"
                aria-label="Select a sporting discipline"
                className="
                  flex
                  overflow-x-auto
                  lg:block
                  lg:overflow-visible
                "
              >
                {sportsGrounds.map((sport) => {
                  const isActive =
                    selected === sport.id;

                  return (
                    <button
                      key={sport.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        selectSport(sport.id)
                      }
                      onMouseEnter={() =>
                        selectSport(sport.id)
                      }
                      className={cn(
                        `
                          group
                          relative
                          flex
                          shrink-0
                          items-center
                          justify-between
                          gap-3
                          whitespace-nowrap
                          px-5
                          py-5
                          text-left
                          font-interface
                          text-[16px]
                          transition-colors
                          duration-300
                          lg:w-full
                          lg:border-b
                          lg:border-white/10
                          lg:px-7
                          lg:py-6
                          lg:text-[18px]
                        `,
                        isActive
                          ? "bg-white/[0.08] text-field-brass"
                          : "text-white/65 hover:text-white"
                      )}
                    >
                      {sport.name}

                      <span
                        aria-hidden="true"
                        className={cn(
                          `
                            hidden
                            h-px
                            w-7
                            origin-left
                            bg-field-brass
                            transition-transform
                            duration-300
                            lg:block
                          `,
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0"
                        )}
                      />

                      <span
                        aria-hidden="true"
                        className={cn(
                          `
                            absolute
                            inset-x-0
                            bottom-0
                            h-px
                            bg-field-brass
                            lg:hidden
                          `,
                          isActive
                            ? "opacity-100"
                            : "opacity-0"
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ground drawing stage */}

            <div
              className="
                relative
                isolate
                min-w-0
                overflow-hidden
              "
              style={{
                height:
                  "clamp(320px, 55vw, 560px)",
              }}
            >
              {/* Top drawing toolbar */}

              <div
                className="
                  absolute
                  inset-x-0
                  top-0
                  z-10
                  flex
                  items-center
                  justify-between
                  gap-3
                  px-4
                  py-4
                  sm:px-6
                  sm:py-5
                "
              >
                <div>
                  <p
                    className="
                      font-interface
                      text-sm
                      text-white/55
                    "
                  >
                    FIELDWORK Ground Studies
                  </p>

                  <p
                    className="
                      mt-1
                      font-interface
                      text-base
                      text-white
                      sm:text-lg
                    "
                  >
                    {active.drawingName}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    title="Toggle technical guides"
                    aria-label="Toggle technical guides"
                    aria-pressed={showGuides}
                    onClick={() =>
                      setShowGuides(
                        (current) => !current
                      )
                    }
                    className={cn(
                      `
                        flex
                        size-10
                        items-center
                        justify-center
                        border
                        transition-colors
                        sm:size-11
                      `,
                      showGuides
                        ? "border-field-brass text-field-brass"
                        : "border-white/20 text-white/60 hover:text-white"
                    )}
                  >
                    <Ruler
                      size={19}
                      strokeWidth={1.5}
                    />
                  </button>

                  <button
                    type="button"
                    title="Replay ground drawing"
                    aria-label="Replay ground drawing"
                    onClick={() =>
                      setReplayKey(
                        (current) => current + 1
                      )
                    }
                    className="
                      flex
                      size-10
                      items-center
                      justify-center
                      border
                      border-white/20
                      text-white
                      transition-colors
                      hover:border-field-brass
                      hover:text-field-brass
                      sm:size-11
                    "
                  >
                    <RotateCcw
                      size={18}
                      strokeWidth={1.5}
                    />
                  </button>
                </div>
              </div>

              {/* SVG viewport */}

              <div
                className="
                  absolute
                  inset-0
                  flex
                  items-center
                  justify-center
                  px-2
                  pb-3
                  pt-20
                  sm:px-6
                  sm:pb-5
                  lg:px-8
                "
              >
                <SportDrawing
                  sport={active}
                  showGuides={showGuides}
                  replayKey={replayKey}
                />
              </div>
            </div>
          </div>

          {/* Dynamic equipment information */}

          <div
            className="
              grid
              items-center
              gap-8
              border-t
              border-white/15
              px-6
              py-9
              sm:px-9
              lg:grid-cols-[1.15fr_0.85fr]
              lg:gap-14
              xl:px-12
              xl:py-11
            "
          >
            <div>
              <h3
                data-sport-copy
                className="
                  font-display
                  text-[clamp(2.25rem,3.5vw,4rem)]
                  font-normal
                  leading-[1.08]
                  tracking-[-0.025em]
                "
              >
                {active.title}
              </h3>

              <p
                data-sport-copy
                className="
                  mt-4
                  max-w-[510px]
                  text-[15px]
                  leading-[1.85]
                  text-white/70
                "
              >
                {active.description}
              </p>

              <div
                data-sport-copy
                className="mt-6"
              >
                <Button
                  href={active.href}
                  variant="secondary"
                  size="md"
                >
                  Explore {active.name}
                </Button>
              </div>
            </div>

            <div>
              <p
                className="
                  mb-4
                  font-interface
                  text-sm
                  text-white/50
                "
              >
                Explore equipment
              </p>

              <div
                className="
                  grid
                  grid-cols-2
                  gap-x-6
                "
              >
                {active.equipment.map(
                  (equipment) => (
                    <Link
                      key={equipment}
                      href={active.href}
                      data-sport-copy
                      className="
                        border-b
                        border-white/20
                        py-4
                        font-interface
                        text-[15px]
                        text-white/85
                        transition-colors
                        hover:text-field-brass
                      "
                    >
                      {equipment}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}