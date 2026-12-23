"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import CampaignImage from
  "@/components/shared/CampaignImage";

import { approachStages } from "@/data/about";

import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export default function OurApproach() {
  const rootRef =
    useRef<HTMLElement>(null);

  const stageRefs =
    useRef<(HTMLElement | null)[]>([]);

  const [activeIndex, setActiveIndex] =
    useState(0);

  const activeStage =
    approachStages[activeIndex];

  useEffect(() => {
    let frameId = 0;

    function updateActiveStage() {
      frameId = 0;

      const targetY =
        window.innerHeight * 0.52;

      let closestIndex = 0;
      let closestDistance = Infinity;

      stageRefs.current.forEach(
        (element, index) => {
          if (!element) return;

          const bounds =
            element.getBoundingClientRect();

          const center =
            bounds.top +
            bounds.height / 2;

          const distance =
            Math.abs(center - targetY);

          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        }
      );

      setActiveIndex(closestIndex);
    }

    function scheduleUpdate() {
      if (frameId) return;

      frameId =
        requestAnimationFrame(
          updateActiveStage
        );
    }

    updateActiveStage();

    window.addEventListener(
      "scroll",
      scheduleUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      scheduleUpdate
    );

    return () => {
      window.removeEventListener(
        "scroll",
        scheduleUpdate
      );

      window.removeEventListener(
        "resize",
        scheduleUpdate
      );

      if (frameId) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  useGSAP(
    () => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      gsap.fromTo(
        "[data-approach-image]",
        {
          clipPath:
            "inset(100% 0 0 0)",
        },
        {
          clipPath:
            "inset(0% 0 0 0)",
          duration: 0.8,
          ease: "power3.inOut",
        }
      );

      gsap.fromTo(
        "[data-approach-image-inner]",
        {
          scale: 1.08,
        },
        {
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
        }
      );
    },
    {
      scope: rootRef,

      dependencies: [activeIndex],

      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={rootRef}
      className="
        bg-white py-16
        md:py-24 xl:py-32
      "
    >
      <Container>
        {/* Section heading */}

        <div
          className="
            mb-12 grid
            items-end gap-6
            lg:mb-16
            lg:grid-cols-[1fr_0.7fr]
            lg:gap-20
          "
        >
          <h2
            className="
              font-display
              text-[clamp(3rem,5.5vw,6rem)]
              leading-[1.06]
              tracking-[-0.035em]
              text-field-green
            "
          >
            Our approach to sport.
          </h2>

          <p
            className="
              max-w-[440px]
              text-sm leading-[1.9]
              text-field-muted
              md:text-base
            "
          >
            From understanding the discipline
            to exploring the outdoors,
            our approach begins with
            the experience itself.
          </p>
        </div>

        <div
          className="
            grid items-start gap-12
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-16 xl:gap-24
          "
        >
          {/* Desktop sticky photography */}

          <div
            className="
              hidden min-w-0
              lg:sticky lg:top-[155px]
              lg:block
            "
          >
            <div
              className="
                relative isolate
                h-[clamp(320px,55svh,560px)]
                overflow-hidden
                bg-field-green
              "
            >
              {/* Previous/background image */}

              <div className="absolute inset-0">
                <CampaignImage
                  src={
                    approachStages[
                      activeIndex === 0
                        ? 0
                        : activeIndex - 1
                    ].image
                  }
                  alt=""
                  background="#142820"
                  sizes="50vw"
                  className="h-full w-full"
                />
              </div>

              {/* Active photograph */}

              <div
                key={activeStage.id}
                data-approach-image
                className="absolute inset-0"
              >
                <div
                  data-approach-image-inner
                  className="absolute inset-0"
                >
                  <CampaignImage
                    src={activeStage.image}
                    alt={activeStage.imageAlt}
                    background="#142820"
                    sizes="50vw"
                    className="h-full w-full"
                  />
                </div>
              </div>
            </div>

            <div
              className="
                mt-5 flex items-center
                justify-between gap-5
              "
            >
              <span
                className="
                  font-interface text-sm
                  text-field-green
                "
              >
                {activeStage.title}
              </span>

              <div className="flex gap-1.5">
                {approachStages.map(
                  (stage, index) => (
                    <button
                      key={stage.id}
                      type="button"
                      aria-label={`Go to ${stage.title}`}
                      aria-pressed={
                        index === activeIndex
                      }
                      onClick={() => {
                        const reducedMotion =
                          window.matchMedia(
                            "(prefers-reduced-motion: reduce)"
                          ).matches;

                        stageRefs.current[
                          index
                        ]?.scrollIntoView({
                          behavior:
                            reducedMotion
                              ? "auto"
                              : "smooth",
                          block: "center",
                        });
                      }}
                      className={cn(
                        "flex h-8 w-9 items-center",
                        "focus-visible:outline-field-green"
                      )}
                    >
                      <span
                        className={cn(
                          "block h-0.5 w-full transition-colors",
                          index === activeIndex
                            ? "bg-field-green"
                            : "bg-field-border"
                        )}
                      />
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Scrollable story chapters */}

          <div className="min-w-0">
            {approachStages.map(
              (stage, index) => (
                <article
                  key={stage.id}
                  ref={(element) => {
                    stageRefs.current[index] =
                      element;
                  }}
                  className="
                    flex min-w-0 flex-col
                    justify-center
                    border-t border-field-border
                    py-10
                    lg:min-h-[380px]
                    lg:py-16
                    last:border-b
                  "
                >
                  {/* Mobile photography */}

                  <div
                    className="
                      relative mb-8
                      aspect-[5/3]
                      overflow-hidden
                      bg-field-silver
                      lg:hidden
                    "
                  >
                    <CampaignImage
                      src={stage.image}
                      alt={stage.imageAlt}
                      sizes="100vw"
                      className="h-full w-full"
                    />
                  </div>

                  <h3
                    className="
                      max-w-[600px]
                      font-display
                      text-[clamp(2.4rem,4vw,4.25rem)]
                      leading-[1.1]
                      tracking-[-0.03em]
                      text-field-green
                    "
                  >
                    {stage.title}
                  </h3>

                  <p
                    className="
                      mt-6 max-w-[520px]
                      text-sm leading-[1.95]
                      text-field-muted
                      md:text-base
                    "
                  >
                    {stage.description}
                  </p>

                  <div className="mt-7">
                    <Button
                      href={stage.href}
                      variant="outline"
                    >
                      {stage.linkLabel}
                    </Button>
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}