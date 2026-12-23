"use client";

import {
  useRef,
  useState,
} from "react";

import Link from "next/link";

import {
  Plus,
  Minus,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Container from "@/components/ui/Container";
import CampaignImage from
  "@/components/shared/CampaignImage";

import { homeActivities } from "@/data/home";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export default function ShopByActivity() {
  const [active, setActive] = useState(0);

  const rootRef =
    useRef<HTMLElement>(null);

  const imageRef =
    useRef<HTMLDivElement>(null);

  const selected = homeActivities[active];

  useGSAP(
    () => {
      const reducedMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

      if (reducedMotion) return;

      gsap.fromTo(
        imageRef.current,
        {
          clipPath: "inset(0 100% 0 0)",
          scale: 1.04,
        },
        {
          clipPath: "inset(0 0% 0 0)",
          scale: 1,
          duration: 0.75,
          ease: "power3.inOut",
        }
      );

      gsap.fromTo(
        "[data-activity-content]",
        {
          y: 12,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
        }
      );
    },
    {
      scope: rootRef,
      dependencies: [active],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={rootRef}
      className="
        bg-white
        py-20
        text-field-green
        md:py-28
        xl:py-36
      "
    >
      <Container>
        <h2
          className="
            mb-12
            max-w-[850px]
            font-display
            text-[clamp(3rem,5.5vw,6rem)]
            leading-[1.05]
            tracking-[-0.04em]
          "
        >
          Made for the way you move.
        </h2>

        <div
          className="
            grid
            min-w-0
            items-center
            gap-10
            lg:grid-cols-2
            lg:gap-20
            xl:gap-28
          "
        >
          {/* Stable photographic viewport */}

          <div
            className="
              relative
              isolate
              aspect-[4/3]
              overflow-hidden
              bg-field-silver
              lg:aspect-[4/5]
              xl:aspect-[5/4]
            "
          >
            <div
              ref={imageRef}
              className="absolute inset-0"
            >
              <CampaignImage
                src={selected.image}
                alt={selected.title}
                background={selected.background}
                className="
                  h-full
                  w-full
                  text-white
                "
                sizes="
                  (max-width: 1023px) 100vw,
                  50vw
                "
              />
            </div>
          </div>

          {/* Activity directory */}

          <div className="min-w-0">
            <div
              className="
                border-t
                border-field-border
              "
            >
              {homeActivities.map(
                (activity, index) => {
                  const isActive =
                    index === active;

                  return (
                    <article
                      key={activity.id}
                      className="
                        border-b
                        border-field-border
                      "
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActive(index)
                        }
                        aria-expanded={isActive}
                        aria-controls={`
                          home-activity-${activity.id}
                        `.trim()}
                        className={cn(
                          `
                            flex
                            w-full
                            items-center
                            justify-between
                            gap-4
                            py-7
                            text-left
                            transition-colors
                            duration-300
                          `,
                          isActive
                            ? "text-field-green"
                            : "text-field-muted hover:text-field-green"
                        )}
                      >
                        <span
                          className="
                            font-display
                            text-[clamp(1.9rem,3vw,3.25rem)]
                            leading-tight
                          "
                        >
                          {activity.title}
                        </span>

                        {isActive ? (
                          <Minus
                            size={24}
                            strokeWidth={1.4}
                            className="shrink-0"
                          />
                        ) : (
                          <Plus
                            size={24}
                            strokeWidth={1.4}
                            className="shrink-0"
                          />
                        )}
                      </button>

                      <div
                        id={`
                          home-activity-${activity.id}
                        `.trim()}
                        hidden={!isActive}
                      >
                        {isActive && (
                          <div className="pb-8">
                            <p
                              data-activity-content
                              className="
                                max-w-[450px]
                                text-[15px]
                                leading-[1.9]
                                text-field-muted
                              "
                            >
                              {activity.description}
                            </p>

                            <div
                              data-activity-content
                              className="
                                mt-6
                                grid
                                grid-cols-2
                                gap-3
                              "
                            >
                              {activity.disciplines.map(
                                (discipline) => (
                                  <span
                                    key={discipline}
                                    className="
                                      border-b
                                      border-field-border
                                      pb-3
                                      font-interface
                                      text-sm
                                    "
                                  >
                                    {discipline}
                                  </span>
                                )
                              )}
                            </div>

                            <Link
                              data-activity-content
                              href={activity.href}
                              className="
                                mt-7
                                inline-block
                                border-b
                                border-field-green
                                pb-1
                                font-interface
                                text-base
                                hover:text-field-burgundy
                              "
                            >
                              {activity.linkLabel}
                            </Link>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}