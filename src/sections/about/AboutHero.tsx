"use client";

import { useRef } from "react";

import Link from "next/link";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import CampaignImage from
  "@/components/shared/CampaignImage";

import { aboutContent } from "@/data/about";

gsap.registerPlugin(useGSAP);

export default function AboutHero() {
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

      const timeline = gsap.timeline();

      timeline.fromTo(
        "[data-about-title]",
        {
          yPercent: 110,
        },
        {
          yPercent: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: "power4.out",
        }
      );

      timeline.fromTo(
        "[data-about-copy]",
        {
          y: 15,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
        },
        0.4
      );

      timeline.fromTo(
        "[data-about-photo]",
        {
          clipPath: "inset(0 0 0 100%)",
        },
        {
          clipPath: "inset(0 0 0 0%)",
          duration: 1.2,
          ease: "power3.inOut",
        },
        0
      );

      timeline.fromTo(
        "[data-about-photo-inner]",
        {
          scale: 1.12,
        },
        {
          scale: 1,
          duration: 1.6,
          ease: "power3.out",
        },
        0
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
        overflow-hidden
        bg-field-green
        text-white
      "
    >
      <Container>
        <nav
          aria-label="Breadcrumb"
          className="
            flex items-center gap-3
            border-b border-white/15
            py-5 font-interface
            text-sm text-white/65
          "
        >
          <Link
            href="/"
            className="hover:text-white"
          >
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="text-white"
          >
            Our Story
          </span>
        </nav>

        <div
          className="
            grid items-center gap-10
            py-12 md:py-16
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-16 xl:gap-24
          "
        >
          <div className="min-w-0">
            <h1
              className="
                font-display
                text-[clamp(3.75rem,7vw,7.75rem)]
                leading-[1.03]
                tracking-[-0.045em]
              "
            >
              <span className="block overflow-hidden">
                <span
                  data-about-title
                  className="block"
                >
                  For the love
                </span>
              </span>

              <span className="block overflow-hidden">
                <span
                  data-about-title
                  className="block"
                >
                  of the game.
                </span>
              </span>
            </h1>

            <div
              className="
                my-8 h-px w-20
                bg-field-brass
              "
            />

            <p
              data-about-copy
              className="
                max-w-[520px]
                text-base leading-[1.9]
                text-white/75
                md:text-lg
              "
            >
              {aboutContent.hero.description}
            </p>

            <div
              data-about-copy
              className="
                mt-9 flex flex-wrap
                gap-4
              "
            >
              <Button
                href="#our-philosophy"
                variant="secondary"
                size="lg"
              >
                Our philosophy
              </Button>

              <Button
                href="/engineering/"
                variant="light-outline"
                size="lg"
              >
                Craftsmanship
              </Button>
            </div>
          </div>

          <div className="min-w-0">
            <div
              data-about-photo
              className="
                relative
                aspect-[5/4]
                overflow-hidden
                bg-field-green-light
                lg:aspect-[4/4.2]
                lg:max-h-[560px]
              "
            >
              <div
                data-about-photo-inner
                className="absolute inset-0"
              >
                <CampaignImage
                  src={aboutContent.hero.image}
                  alt={aboutContent.hero.imageAlt}
                  background="#294638"
                  priority
                  sizes="
                    (max-width: 1024px)
                    100vw, 50vw
                  "
                  className="h-full w-full"
                  imageClassName="
                    object-[center_55%]
                  "
                />
              </div>
            </div>

            <div
              className="
                mt-4 flex items-center
                justify-between gap-4
                font-interface text-xs
                text-white/55
                md:text-sm
              "
            >
              <span>
                Sporting culture
              </span>

              <span>
                FIELDWORK
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}