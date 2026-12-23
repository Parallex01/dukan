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

import {
  exhibitionItems,
  type ExhibitionId,
} from "@/data/engineering/exhibition";

import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export default function EngineeringProducts() {
  const [expanded, setExpanded] =
    useState<ExhibitionId | null>("ball");

  const rootRef =
    useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reducedMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

      if (reducedMotion || !expanded) {
        return;
      }

      const panel =
        rootRef.current?.querySelector(
          `[data-panel="${expanded}"]`
        );

      if (!panel) return;

      gsap.fromTo(
        panel.querySelectorAll(
          "[data-directory-content]"
        ),
        {
          y: 10,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.45,
          stagger: 0.05,
          ease: "power3.out",
        }
      );
    },
    {
      scope: rootRef,
      dependencies: [expanded],
      revertOnUpdate: true,
    }
  );

  function toggle(id: ExhibitionId) {
    setExpanded((current) =>
      current === id ? null : id
    );
  }

  return (
    <section
      ref={rootRef}
      className="
        bg-white
        py-20
        text-field-green
        md:py-28
        xl:py-32
      "
    >
      <Container>
        <div
          className="
            mb-12
            grid
            items-end
            gap-6
            lg:grid-cols-2
            lg:gap-20
          "
        >
          <h2
            className="
              max-w-[700px]
              font-display
              text-[clamp(2.75rem,4.5vw,5rem)]
              leading-[1.08]
              tracking-[-0.035em]
            "
          >
            Explore the engineering studios.
          </h2>

          <p
            className="
              max-w-[440px]
              text-[15px]
              leading-[1.9]
              text-field-muted
              lg:justify-self-end
            "
          >
            Each studio offers a closer look
            at the construction of sporting
            equipment through interactive
            illustrations and material studies.
          </p>
        </div>

        {/* Editorial directory */}

        <div className="border-t border-field-border">
          {exhibitionItems.map((item) => {
            const isExpanded =
              expanded === item.id;

            return (
              <article
                key={item.id}
                className="
                  border-b
                  border-field-border
                "
              >
                <div
                  className="
                    flex
                    min-w-0
                    items-center
                    justify-between
                    gap-4
                    py-7
                    md:py-10
                  "
                >
                  {/* Direct navigation */}

                  <Link
                    href={item.href}
                    className="
                      group
                      min-w-0
                      flex-1
                    "
                  >
                    <h3
                      className="
                        font-display
                        text-[clamp(2rem,4vw,4rem)]
                        leading-tight
                        tracking-[-0.025em]
                        transition-colors
                        duration-300
                        group-hover:text-field-burgundy
                      "
                    >
                      {item.name}
                    </h3>

                    <p
                      className="
                        mt-2
                        font-interface
                        text-[15px]
                        text-field-muted
                        md:text-lg
                      "
                    >
                      {item.material}
                    </p>
                  </Link>

                  {/* Independent expand control */}

                  <button
                    type="button"
                    onClick={() =>
                      toggle(item.id)
                    }
                    aria-expanded={isExpanded}
                    aria-controls={
                      `engineering-panel-${item.id}`
                    }
                    aria-label={
                      `${isExpanded ? "Collapse" : "Expand"} ${item.name} details`
                    }
                    className={cn(
                      `
                        flex
                        size-12
                        shrink-0
                        items-center
                        justify-center
                        border
                        transition-colors
                        duration-300
                        md:size-14
                      `,
                      isExpanded
                        ? "border-field-green bg-field-green text-white"
                        : "border-field-border hover:border-field-green hover:bg-field-green hover:text-white"
                    )}
                  >
                    {isExpanded ? (
                      <Minus
                        size={22}
                        strokeWidth={1.4}
                      />
                    ) : (
                      <Plus
                        size={22}
                        strokeWidth={1.4}
                      />
                    )}
                  </button>
                </div>

                {/* Expanded construction index */}

                <div
                  id={
                    `engineering-panel-${item.id}`
                  }
                  data-panel={item.id}
                  hidden={!isExpanded}
                >
                  <div
                    className="
                      grid
                      gap-8
                      pb-10
                      lg:grid-cols-2
                      lg:gap-20
                    "
                  >
                    <div>
                      <p
                        data-directory-content
                        className="
                          max-w-[500px]
                          text-[15px]
                          leading-[1.9]
                          text-field-muted
                        "
                      >
                        {item.description}
                      </p>

                      <Link
                        data-directory-content
                        href={item.href}
                        className="
                          mt-6
                          inline-block
                          border-b
                          border-field-green
                          pb-1
                          font-interface
                          text-[16px]
                          font-medium
                          transition-colors
                          hover:border-field-burgundy
                          hover:text-field-burgundy
                        "
                      >
                        Enter the studio
                      </Link>
                    </div>

                    <div>
                      <h4
                        data-directory-content
                        className="
                          mb-4
                          font-interface
                          text-[15px]
                          font-medium
                        "
                      >
                        Construction details
                      </h4>

                      <div
                        className="
                          grid
                          grid-cols-2
                          gap-x-6
                          gap-y-3
                        "
                      >
                        {item.components.map(
                          (component) => (
                            <p
                              key={component}
                              data-directory-content
                              className="
                                border-b
                                border-field-border
                                pb-3
                                font-interface
                                text-[15px]
                                text-field-muted
                              "
                            >
                              {component}
                            </p>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}