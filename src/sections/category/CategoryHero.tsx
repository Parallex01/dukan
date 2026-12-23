"use client";

import { useState } from "react";

import Link from "next/link";
import Image from "next/image";

import {
  RotateCcw,
  Ruler,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import SportDrawing from
  "@/components/sports/SportDrawing";

import type { Category } from "@/data/categories";

import {
  getCategoryExperience,
  getCategoryGround,
} from "@/data/category-experiences";

import { cn } from "@/lib/utils";

interface CategoryHeroProps {
  category: Category;
  productCount: number;
}

type VisualMode = "drawing" | "photograph";

export default function CategoryHero({
  category,
  productCount,
}: CategoryHeroProps) {
  const [showGuides, setShowGuides] =
    useState(true);

  const [replayKey, setReplayKey] =
    useState(0);

  const [visualMode, setVisualMode] =
    useState<VisualMode>("drawing");

  const experience =
    getCategoryExperience(category.slug);

  const ground =
    getCategoryGround(category.slug);

  return (
    <section
      className="relative overflow-hidden text-white"
      style={{
        backgroundColor: experience.background,
      }}
    >
      <Container>
        {/* Breadcrumb */}

        <nav
          aria-label="Breadcrumb"
          className="
            flex flex-wrap items-center gap-3
            border-b border-white/15
            py-5 font-interface text-sm
            text-white/65
          "
        >
          <Link href="/" className="hover:text-white">
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href="/categories/"
            className="hover:text-white"
          >
            Sports
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="text-white"
          >
            {category.name}
          </span>
        </nav>

        {/* Main hero */}

        <div
          className="
            grid items-center gap-10
            py-12
            md:py-16
            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-12
            xl:gap-20 xl:py-20
          "
        >
          <div>
            <h1
              className="
                font-display
                text-[clamp(3rem,5.7vw,6.5rem)]
                leading-[1.03]
                tracking-[-0.04em]
              "
            >
              {experience.headline}
            </h1>

            <p
              className="
                mt-6 max-w-[510px]
                text-sm leading-[1.9]
                text-white/70
                md:text-base
              "
            >
              {experience.introduction}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href="#category-equipment"
                variant="secondary"
                size="lg"
              >
                Explore equipment
              </Button>

              <Button
                href="/categories/"
                variant="light-outline"
                size="lg"
              >
                All sports
              </Button>
            </div>

            <p
              className="
                mt-6 font-interface
                text-sm text-white/55
              "
            >
              {productCount} equipment designs
            </p>
          </div>

          {/* Interactive drawing viewport */}

          <div
            className="
              min-w-0 border border-white/15
            "
          >
            <div
              className="
                flex flex-wrap items-center
                justify-between gap-3
                border-b border-white/15
                px-4 py-3 md:px-5
              "
            >
              <span
                className="
                  font-interface text-sm
                  text-white/75
                "
              >
                {visualMode === "drawing"
                  ? ground?.drawingName ?? category.name
                  : category.name}
              </span>

              {visualMode === "drawing" && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    title="Toggle construction guides"
                    aria-label="Toggle construction guides"
                    aria-pressed={showGuides}
                    onClick={() =>
                      setShowGuides(
                        (previous) => !previous
                      )
                    }
                    className={cn(
                      "flex h-10 w-10 items-center justify-center border transition-colors",
                      showGuides
                        ? "border-white bg-white text-field-green"
                        : "border-white/25 text-white hover:border-white"
                    )}
                  >
                    <Ruler
                      size={18}
                      strokeWidth={1.5}
                    />
                  </button>

                  <button
                    type="button"
                    title="Replay drawing"
                    aria-label="Replay drawing animation"
                    onClick={() =>
                      setReplayKey(
                        (previous) => previous + 1
                      )
                    }
                    className="
                      flex h-10 w-10
                      items-center justify-center
                      border border-white/25
                      text-white
                      transition-colors
                      hover:border-white
                      hover:bg-white/10
                    "
                  >
                    <RotateCcw
                      size={18}
                      strokeWidth={1.5}
                    />
                  </button>
                </div>
              )}
            </div>

            <div
              className="
                relative
                h-[clamp(270px,36vw,460px)]
                overflow-hidden
              "
            >
              {visualMode === "photograph" &&
              category.imageReady ? (
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
              ) : (
                ground && (
                  <div
                    className="
                      absolute inset-0
                      p-2 sm:p-5
                    "
                  >
                    <SportDrawing
                      sport={ground}
                      showGuides={showGuides}
                      replayKey={replayKey}
                    />
                  </div>
                )
              )}
            </div>

            <div
              className="
                flex flex-wrap items-center
                justify-between gap-3
                border-t border-white/15
                px-4 py-4 md:px-5
              "
            >
              <span
                className="
                  font-mono text-[10px]
                  tracking-wider text-white/45
                  sm:text-xs
                "
              >
                {visualMode === "drawing"
                  ? "ILLUSTRATIVE PLAN VIEW"
                  : "FIELDWORK / SPORTS"}
              </span>

              {category.imageReady && (
                <div
                  className="
                    flex items-center
                    gap-4 font-interface text-sm
                  "
                >
                  <button
                    type="button"
                    aria-pressed={
                      visualMode === "drawing"
                    }
                    onClick={() =>
                      setVisualMode("drawing")
                    }
                    className={cn(
                      visualMode === "drawing"
                        ? "text-white underline underline-offset-4"
                        : "text-white/50 hover:text-white"
                    )}
                  >
                    Drawing
                  </button>

                  <button
                    type="button"
                    aria-pressed={
                      visualMode === "photograph"
                    }
                    onClick={() =>
                      setVisualMode("photograph")
                    }
                    className={cn(
                      visualMode === "photograph"
                        ? "text-white underline underline-offset-4"
                        : "text-white/50 hover:text-white"
                    )}
                  >
                    Photograph
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Activity directory */}

        <div
          className="
            flex flex-wrap justify-between
            gap-x-8 gap-y-4
            border-t border-white/15
            py-6
          "
        >
          {experience.activities.map((activity) => (
            <span
              key={activity}
              className="
                font-interface
                text-sm md:text-base
              "
              style={{
                color: experience.accent,
              }}
            >
              {activity}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}