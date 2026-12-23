"use client";

import {
  useRef,
  useLayoutEffect,
} from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import CampaignImage from
  "@/components/shared/CampaignImage";

import { homeImages } from "@/data/home";

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const rootRef =
    useRef<HTMLElement>(null);

  const imageRef =
    useRef<HTMLDivElement>(null);

  /*
    Measure the available viewport instead of
    assuming a fixed navbar height.
  */

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    function updateHeroHeight() {
      if (!root) return;

      const top =
        root.getBoundingClientRect().top +
        window.scrollY;

      root.style.setProperty(
        "--hero-offset",
        `${Math.max(0, top)}px`
      );
    }

    updateHeroHeight();

    const observer =
      new ResizeObserver(updateHeroHeight);

    observer.observe(document.body);

    const header =
      document.querySelector("header");

    if (header) {
      observer.observe(header);
    }

    window.addEventListener(
      "resize",
      updateHeroHeight
    );

    return () => {
      observer.disconnect();

      window.removeEventListener(
        "resize",
        updateHeroHeight
      );
    };
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      const image = imageRef.current;

      if (!root || !image) return;

      const reducedMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

      if (reducedMotion) return;

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline.fromTo(
        "[data-hero-line]",
        {
          yPercent: 110,
        },
        {
          yPercent: 0,
          duration: 1,
          stagger: 0.1,
        }
      );

      timeline.fromTo(
        "[data-hero-copy]",
        {
          y: 18,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.65,
          stagger: 0.1,
        },
        0.4
      );

      const finePointer =
        window.matchMedia(
          "(pointer: fine)"
        ).matches;

      if (!finePointer) return;

      const moveX = gsap.quickTo(
        image,
        "x",
        {
          duration: 1,
          ease: "power3.out",
        }
      );

      const moveY = gsap.quickTo(
        image,
        "y",
        {
          duration: 1,
          ease: "power3.out",
        }
      );

      function handleMove(
        event: PointerEvent
      ) {
        if (!root) return;

        const rect =
          root.getBoundingClientRect();

        const x =
          (event.clientX - rect.left) /
            rect.width -
          0.5;

        const y =
          (event.clientY - rect.top) /
            rect.height -
          0.5;

        moveX(x * -12);
        moveY(y * -8);
      }

      function handleLeave() {
        moveX(0);
        moveY(0);
      }

      root.addEventListener(
        "pointermove",
        handleMove
      );

      root.addEventListener(
        "pointerleave",
        handleLeave
      );

      return () => {
        root.removeEventListener(
          "pointermove",
          handleMove
        );

        root.removeEventListener(
          "pointerleave",
          handleLeave
        );
      };
    },
    {
      scope: rootRef,
    }
  );

  return (
    <section
      ref={rootRef}
      className="
        relative
        isolate
        flex
        min-h-[560px]
        items-center
        overflow-hidden
        bg-field-green
        text-white
        sm:min-h-[580px]
        lg:min-h-[max(520px,calc(100svh-var(--hero-offset,165px)))]
      "
    >
      {/* Existing campaign photograph */}

      <div
        ref={imageRef}
        className="
          pointer-events-none
          absolute
          inset-[-10px]
          -z-20
        "
      >
        <CampaignImage
          src={homeImages.hero}
          alt="Heritage cricket equipment beside a traditional cricket pavilion"
          background="#142820"
          className="h-full w-full"
          imageClassName="
            object-[65%_center]
            lg:object-[center_58%]
          "
          priority
          placeholderLabel="FIELDWORK"
        />
      </div>

      {/* Desktop readability overlay */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          -z-10
          hidden
          bg-linear-to-r
          from-[#0C1B14]/90
          via-[#0C1B14]/40
          to-transparent
          lg:block
        "
      />

      {/* Mobile readability overlay */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          -z-10
          bg-[#0C1B14]/65
          lg:hidden
        "
      />

      <Container>
        <div
          className="
            max-w-[680px]
            py-16
            sm:py-20
            lg:py-12
          "
        >
          {/* Main headline */}

          <h1
            className="
              font-display
              text-[clamp(3rem,8vw,4.25rem)]
              font-normal
              leading-[1.02]
              tracking-[-0.04em]
              lg:text-[clamp(4.75rem,6.4vw,7rem)]
            "
          >
            <span
              className="
                block
                overflow-hidden
                pb-[0.06em]
              "
            >
              <span
                data-hero-line
                className="block"
              >
                Built for
              </span>
            </span>

            <span
              className="
                block
                overflow-hidden
                pb-[0.12em]
              "
            >
              <span
                data-hero-line
                className="block"
              >
                the pursuit.
              </span>
            </span>
          </h1>

          {/* Supporting copy */}

          <p
            data-hero-copy
            className="
              mt-5
              max-w-[450px]
              font-body
              text-[15px]
              font-normal
              leading-[1.85]
              text-white/85
              sm:text-[16px]
              lg:text-[17px]
            "
          >
            Equipment for the game you love,
            the ground you train on and the
            places you have yet to discover.
          </p>

          {/* Primary navigation */}

          <div
            data-hero-copy
            className="
              mt-8
              flex
              flex-wrap
              items-center
              gap-3
              sm:gap-4
            "
          >
            <Button
              href="/shop/"
              variant="secondary"
              size="md"
              className="
                min-h-[52px]
                px-7
                font-interface
                text-[15px]
                font-medium
                tracking-[0.015em]
                sm:px-9
              "
            >
              Explore the collection
            </Button>

            <Button
              href="/#sports"
              variant="light-outline"
              size="md"
              className="
                min-h-[52px]
                px-7
                font-interface
                text-[15px]
                font-medium
                tracking-[0.015em]
                sm:px-9
              "
            >
              Shop by sport
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}