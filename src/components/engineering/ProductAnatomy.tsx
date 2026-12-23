"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";
import gsap from "gsap";

import type {
  AnatomyProduct,
} from "@/types/engineering";

import {
  createCricketBallAnimation,
} from "@/animations/cricket-ball.animation";

import { cn } from "@/lib/utils";

interface ProductAnatomyProps {
  product: AnatomyProduct;
}

export default function ProductAnatomy({
  product,
}: ProductAnatomyProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  const completeRef = useRef<HTMLDivElement>(null);

  const timelineRef =
    useRef<gsap.core.Timeline | null>(null);

  const progressRef = useRef(0);

  const [progress, setProgress] = useState(0);

  const [selectedLayer, setSelectedLayer] =
    useState<string | null>(null);

  const activeLayer = product.layers.find(
    (layer) => layer.id === selectedLayer
  );

  useEffect(() => {
    const root = rootRef.current;
    const complete = completeRef.current;

    if (!root || !complete) return;

    const context = gsap.context(() => {
      const layerElements =
        gsap.utils.toArray<HTMLElement>(
          "[data-anatomy-layer]",
          root
        );

      const timeline =
        createCricketBallAnimation({
          complete,
          layerElements,
          layers: product.layers,
        });

      timelineRef.current = timeline;

      timeline.progress(progressRef.current);
    }, root);

    return () => {
      gsap.killTweensOf(progressRef);

      timelineRef.current = null;

      context.revert();
    };
  }, [product]);

  function updateProgress(
    value: number,
    animate = false
  ) {
    const next = gsap.utils.clamp(0, 1, value);

    gsap.killTweensOf(progressRef);

    if (next < 0.8) {
      setSelectedLayer(null);
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!animate || reducedMotion) {
      progressRef.current = next;

      timelineRef.current?.progress(next);

      setProgress(next);

      return;
    }

    gsap.to(progressRef, {
      current: next,
      duration: 1.2,
      ease: "power3.inOut",

      onUpdate: () => {
        const current = progressRef.current;

        timelineRef.current?.progress(current);

        setProgress(current);
      },
    });
  }

  function selectLayer(id: string) {
    if (selectedLayer === id) {
      setSelectedLayer(null);
      return;
    }

    updateProgress(1, true);
    setSelectedLayer(id);
  }

  return (
    <div
      ref={rootRef}
      className="
        relative
        isolate
        w-full
        text-white
      "
    >
      {/* Product visualisation */}

      <div
        className="
          relative
          flex
          min-h-[300px]
          items-center
          justify-center
          overflow-hidden
          sm:min-h-[420px]
          lg:min-h-[490px]
          xl:min-h-[560px]
        "
      >
        {/* Complete product */}

        <div
          ref={completeRef}
          className="
            pointer-events-none
            absolute
            left-1/2
            top-1/2
            z-20
            aspect-square
            w-[75%]
            max-w-[510px]
            -translate-x-1/2
            -translate-y-1/2
          "
        >
          <Image
            src={product.completeImage}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 75vw, 510px"
            className="object-contain"
          />
        </div>

        {/* Individual product layers */}

        <div
          className="
            pointer-events-none
            absolute
            left-1/2
            top-1/2
            aspect-square
            w-[30%]
            max-w-[340px]
            -translate-x-1/2
            -translate-y-1/2
          "
        >
          {product.layers.map((layer) => (
            <div
              key={layer.id}
              data-anatomy-layer
              className="
                invisible
                absolute inset-0
                opacity-0
                will-change-transform
              "
              style={{
                zIndex: layer.zIndex,
              }}
            >
              <div
                className={cn(
                  `
                    relative
                    h-full w-full
                    transition-opacity
                    duration-500
                  `,
                  selectedLayer &&
                    selectedLayer !== layer.id
                    ? "opacity-25"
                    : "opacity-100"
                )}
              >
                <Image
                  src={layer.image}
                  alt={layer.name}
                  fill
                  sizes="
                    (max-width: 768px) 30vw,
                    340px
                  "
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive controls */}

      <div
        className="
          mx-auto
          max-w-[850px]
          px-2
          sm:px-6
        "
      >
        <div
          className="
            flex
            items-center
            justify-between
            gap-5
            font-interface
            text-xs
            text-white/70
            sm:text-sm
          "
        >
          <span>Assembled</span>

          <span>Exploded view</span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(progress * 100)}
          aria-label="Product separation"
          onChange={(event) =>
            updateProgress(
              Number(event.target.value) / 100
            )
          }
          className="
            mt-4
            block
            h-1
            w-full
            cursor-ew-resize
            accent-field-brass
          "
        />

        <div
          className="
            mt-8
            flex
            flex-wrap
            justify-center
            gap-3
          "
        >
          <button
            type="button"
            onClick={() =>
              updateProgress(0, true)
            }
            className="
              min-h-12
              border
              border-white/35
              px-7
              font-interface
              text-sm
              transition-colors
              duration-300
              hover:bg-white
              hover:text-field-burgundy
            "
          >
            Assemble
          </button>

          <button
            type="button"
            onClick={() =>
              updateProgress(1, true)
            }
            className="
              min-h-12
              border
              border-white
              bg-white
              px-7
              font-interface
              text-sm
              text-field-burgundy
              transition-colors
              duration-300
              hover:border-field-brass
              hover:bg-field-brass
              hover:text-field-black
            "
          >
            Disassemble
          </button>
        </div>
      </div>

      {/* Material inspection */}

      <div
        className="
          mt-14
          border-t
          border-white/20
          pt-8
          lg:mt-20
        "
      >
        <div
          className="
            flex
            flex-wrap
            justify-center
            gap-x-7
            gap-y-4
          "
        >
          {product.layers.map((layer) => (
            <button
              key={layer.id}
              type="button"
              aria-pressed={
                selectedLayer === layer.id
              }
              onClick={() =>
                selectLayer(layer.id)
              }
              className={cn(
                `
                  border-b
                  pb-2
                  font-interface
                  text-sm
                  transition-colors
                  duration-300
                `,
                selectedLayer === layer.id
                  ? `
                    border-field-brass
                    text-white
                  `
                  : `
                    border-transparent
                    text-white/65
                    hover:text-white
                  `
              )}
            >
              {layer.name}
            </button>
          ))}
        </div>

        <div
          aria-live="polite"
          className="
            mx-auto
            mt-7
            min-h-[100px]
            max-w-xl
            text-center
          "
        >
          {activeLayer ? (
            <>
              <h3
                className="
                  font-display
                  text-3xl
                  sm:text-4xl
                "
              >
                {activeLayer.name}
              </h3>

              <p
                className="
                  mt-3
                  text-sm
                  leading-relaxed
                  text-white/75
                "
              >
                {activeLayer.description}
              </p>
            </>
          ) : (
            <p
              className="
                text-sm
                leading-relaxed
                text-white/65
              "
            >
              Select a material to explore its
              role in the construction.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}