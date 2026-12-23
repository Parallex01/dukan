"use client";

import { useRef } from "react";

import gsap from "gsap";

import { useGSAP } from "@gsap/react";

import { ScrollTrigger } from "gsap/ScrollTrigger";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import CampaignImage from
  "@/components/shared/CampaignImage";

import { aboutContent } from "@/data/about";

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger
);

export default function AboutClosing() {
  const rootRef =
    useRef<HTMLElement>(null);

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
        "[data-closing-image]",
        {
          yPercent: -5,
          scale: 1.12,
        },
        {
          yPercent: 5,
          scale: 1.12,

          ease: "none",

          scrollTrigger: {
            trigger: rootRef.current,

            start: "top bottom",

            end: "bottom top",

            scrub: 1,
          },
        }
      );
    },
    {
      scope: rootRef,
    }
  );

  return (
    <section
      ref={rootRef}
      className="
        relative isolate
        flex min-h-[500px]
        items-center
        overflow-hidden
        bg-field-green
        py-20 text-white
        md:min-h-[620px]
        md:py-28
      "
    >
      <div
        data-closing-image
        className="
          absolute inset-0
          -z-20
        "
      >
        <CampaignImage
          src={aboutContent.closing.image}
          alt={aboutContent.closing.imageAlt}
          background="#142820"
          sizes="100vw"
          className="h-full w-full"
          imageClassName="
            object-[center_55%]
          "
        />
      </div>

      <div
        className="
          absolute inset-0
          -z-10
          bg-black/50
          lg:bg-linear-to-r
          lg:from-black/75
          lg:via-black/45
          lg:to-black/10
        "
      />

      <Container>
        <div className="max-w-[850px]">
          <h2
            className="
              font-display
              text-[clamp(4rem,8vw,8rem)]
              leading-[1.02]
              tracking-[-0.045em]
            "
          >
            Built for
            <span className="block">
              the pursuit.
            </span>
          </h2>

          <p
            className="
              mt-7 max-w-[560px]
              text-base leading-[1.9]
              text-white/80
              md:text-lg
            "
          >
            {aboutContent.closing.description}
          </p>

          <div
            className="
              mt-9 flex flex-wrap
              items-center gap-4
            "
          >
            <Button
              href="/shop/"
              variant="secondary"
              size="lg"
            >
              Explore equipment
            </Button>

            <Button
              href="/collections/"
              variant="light-outline"
              size="lg"
            >
              Discover collections
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}