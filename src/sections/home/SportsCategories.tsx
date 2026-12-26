
"use client";

import { useState } from "react";
import Link from "next/link";

import Container from "@/components/ui/Container";
import CampaignImage from "@/components/shared/CampaignImage";

import { homeCategories } from "@/data/home";
import { cn } from "@/lib/utils";

export default function SportsCategories() {
  const [active, setActive] = useState(
    homeCategories[0].id
  );

  return (
    <section
      id="sports"
      className="
        overflow-hidden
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
              Discover equipment for the sports
              you love and the pursuits that
              take you further.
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

        {/* Retractable sports cards */}

        <div
          className="
            flex
            flex-col
            gap-3
            lg:h-[520px]
            lg:flex-row
            lg:gap-4
            xl:h-[580px]
            2xl:h-[640px]
          "
        >
          {homeCategories.map((category) => {
            const isActive =
              active === category.id;

            return (
              <article
                key={category.id}
                onMouseEnter={() =>
                  setActive(category.id)
                }
                onFocusCapture={() =>
                  setActive(category.id)
                }
                className={cn(
                  `
                    group
                    relative
                    isolate
                    min-w-0
                    overflow-hidden
                    text-white
                    transition-[height,flex-grow]
                    duration-700
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    motion-reduce:transition-none
                    lg:h-full
                    lg:basis-0
                  `,
                  isActive
                    ? "h-[360px] sm:h-[420px] lg:grow-[3.2]"
                    : "h-[112px] sm:h-[140px] lg:grow"
                )}
                style={{
                  backgroundColor:
                    category.background,
                }}
              >
                {/* Full-bleed photograph */}

                <CampaignImage
                  src={category.image}
                  alt={`${category.name} sporting environment`}
                  background={category.background}
                  fit="cover"
                  className="
                    absolute
                    inset-0
                    h-full
                    w-full
                  "
                  imageClassName={cn(
                    `
                      object-center
                      transition-transform
                      duration-[1100ms]
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      motion-reduce:transition-none
                    `,
                    isActive
                      ? "scale-100"
                      : "scale-[1.08]"
                  )}
                  sizes="
                    (max-width: 1023px) 100vw,
                    55vw
                  "
                />

                {/* Image contrast */}

                <div
                  aria-hidden="true"
                  className={cn(
                    `
                      pointer-events-none
                      absolute
                      inset-0
                      bg-black
                      transition-opacity
                      duration-700
                    `,
                    isActive
                      ? "opacity-10"
                      : "opacity-30"
                  )}
                />

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-linear-to-t
                    from-black/85
                    via-black/15
                    to-transparent
                  "
                />

                {/* Card selection surface */}

                <button
                  type="button"
                  aria-label={`Expand ${category.name}`}
                  aria-expanded={isActive}
                  aria-controls={`sport-content-${category.id}`}
                  onClick={() =>
                    setActive(category.id)
                  }
                  className="
                    absolute
                    inset-0
                    z-10
                    cursor-pointer
                    focus-visible:outline-2
                    focus-visible:-outline-offset-4
                    focus-visible:outline-white
                  "
                />

                {/* Category information */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-x-0
                    bottom-0
                    z-20
                    p-5
                    sm:p-7
                    lg:p-5
                    xl:p-8
                  "
                >
                  <h3
                    className={cn(
                      `
                        font-display
                        font-normal
                        leading-none
                        tracking-[-0.025em]
                        text-white
                        transition-[font-size]
                        duration-500
                        motion-reduce:transition-none
                      `,
                      isActive
                        ? "text-[clamp(2.75rem,4.5vw,5rem)]"
                        : "text-3xl lg:text-[clamp(1.25rem,2.1vw,2.5rem)]"
                    )}
                  >
                    {category.name}
                  </h3>

                  {/* Expanded content */}

                  <div
                    id={`sport-content-${category.id}`}
                    aria-hidden={!isActive}
                    inert={!isActive}
                    className={cn(
                      `
                        grid
                        transition-[grid-template-rows,opacity]
                        duration-500
                        ease-out
                        motion-reduce:transition-none
                      `,
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p
                        className="
                          mt-4
                          max-w-[340px]
                          text-[15px]
                          leading-relaxed
                          text-white/85
                          sm:text-base
                        "
                      >
                        {category.description}
                      </p>

                      <Link
                        href={category.href}
                        tabIndex={isActive ? 0 : -1}
                        className={cn(
                          `
                            mt-6
                            inline-flex
                            min-h-12
                            items-center
                            justify-center
                            whitespace-nowrap
                            border
                            border-white
                            px-6
                            py-3
                            font-interface
                            text-sm
                            font-medium
                            text-white
                            transition-colors
                            duration-300
                            hover:bg-white
                            hover:text-field-green
                            sm:px-8
                          `,
                          isActive
                            ? "pointer-events-auto"
                            : "pointer-events-none"
                        )}
                      >
                        Explore {category.name}
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interaction instruction */}

        <p
          className="
            mt-5
            font-interface
            text-sm
            text-field-muted
          "
        >
          <span className="hidden lg:inline">
            Hover over a sport to explore.
          </span>

          <span className="lg:hidden">
            Tap a sport to explore.
          </span>
        </p>
      </Container>
    </section>
  );
}
