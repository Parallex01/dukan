"use client";

import { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import Button from "@/components/ui/Button";
import CampaignImage from
  "@/components/shared/CampaignImage";

import { homeImages } from "@/data/home";

gsap.registerPlugin(
  ScrollTrigger,
  useGSAP
);

export default function OutdoorAdventure() {
  const rootRef =
    useRef<HTMLElement>(null);

  const imageRef =
    useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reducedMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

      if (reducedMotion) return;

      gsap.fromTo(
        imageRef.current,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="
        grid
        min-w-0
        overflow-hidden
        bg-field-green
        text-white
        lg:grid-cols-[1.2fr_0.8fr]
      "
    >
      {/* Outdoor photography */}

      <div
        className="
          relative
          isolate
          min-h-[380px]
          overflow-hidden
          md:min-h-[500px]
          lg:min-h-[650px]
        "
      >
        <div
          ref={imageRef}
          className="
            absolute
            inset-x-0
            -inset-y-[10%]
          "
        >
          <CampaignImage
            src={homeImages.outdoor}
            alt="Outdoor expedition equipment in a mountain landscape"
            background="#35483A"
            className="h-full w-full"
            sizes="
              (max-width: 1023px) 100vw,
              60vw
            "
          />
        </div>
      </div>

      {/* Editorial content */}

      <div
        className="
          flex
          flex-col
          justify-center
          px-6
          py-16
          sm:px-12
          md:py-24
          lg:px-14
          xl:px-20
        "
      >
        <h2
          className="
            max-w-[600px]
            font-display
            text-[clamp(3rem,5.5vw,6.25rem)]
            leading-[1.04]
            tracking-[-0.035em]
          "
        >
          Beyond the boundary.
        </h2>

        <p
          className="
            mt-7
            max-w-[420px]
            text-base
            leading-[1.9]
            text-white/75
          "
        >
          The pursuit doesn&apos;t end at the edge
          of the playing field. Discover
          equipment for the trails, the
          mountains and the journeys in between.
        </p>

        <div
          className="
            mt-8
            border-y
            border-white/20
          "
        >
          {[
            {
              label: "Hiking and trekking",
              search: "hiking",
            },
            {
              label: "Camping essentials",
              search: "camping",
            },
            {
              label: "Backpacks and accessories",
              search: "backpack",
            },
          ].map((item) => (
            <a
              key={item.search}
              href={`
                /shop/?category=outdoor-adventure&search=${item.search}
              `.trim()}
              className="
                block
                border-b
                border-white/15
                py-4
                font-interface
                text-base
                transition-colors
                last:border-b-0
                hover:text-field-brass
              "
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="mt-9">
          <Button
            href="/categories/outdoor-adventure/"
            variant="secondary"
            size="lg"
          >
            Explore outdoor equipment
          </Button>
        </div>
      </div>
    </section>
  );
}