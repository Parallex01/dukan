"use client";

import {
  useRef,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import SportDrawing from
  "@/components/sports/SportDrawing";

import {
  categories,
  type Category,
} from "@/data/categories";

import {
  getCategoryExperience,
  getCategoryGround,
} from "@/data/category-experiences";

import {
  getProductsByCategory,
} from "@/data/products";

import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export default function CategoriesPage() {
  const rootRef = useRef<HTMLElement>(null);

  const [activeCategory, setActiveCategory] =
    useState<Category>(categories[0]);

  const experience = getCategoryExperience(
    activeCategory.slug
  );

  const ground = getCategoryGround(
    activeCategory.slug
  );

  const productCount =
    getProductsByCategory(
      activeCategory.slug
    ).length;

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
        "[data-category-reveal]",
        {
          y: 16,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
        }
      );
    },
    {
      scope: rootRef,
      dependencies: [activeCategory.slug],
      revertOnUpdate: true,
    }
  );

  return (
    <main
      ref={rootRef}
      id="main-content"
      className="min-w-0 bg-white"
    >
      {/* Page introduction */}

      <section className="pb-10 pt-10 md:pb-14 md:pt-16">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="
              mb-8 flex items-center gap-3
              font-interface text-sm text-field-muted
            "
          >
            <Link href="/" className="hover:text-field-green">
              Home
            </Link>

            <span aria-hidden="true">/</span>

            <span aria-current="page">
              Sports
            </span>
          </nav>

          <div
            className="
              grid items-end gap-6
              lg:grid-cols-[1.2fr_0.8fr]
            "
          >
            <h1
              className="
                font-display
                text-[clamp(3.5rem,7vw,7.5rem)]
                leading-[1.02]
                tracking-[-0.04em]
                text-field-green
              "
            >
              Find your pursuit.
            </h1>

            <p
              className="
                max-w-[470px]
                text-sm leading-[1.9]
                text-field-muted md:text-base
                lg:justify-self-end
              "
            >
              Across grounds, courts, training spaces
              and open landscapes, discover equipment
              for the activities that inspire you.
            </p>
          </div>
        </Container>
      </section>

      {/* Interactive sports directory */}

      <section className="pb-16 md:pb-24">
        <Container>
          <div
            className="
              grid border-y border-field-border
              lg:grid-cols-[0.38fr_0.62fr]
            "
          >
            {/* Sports navigation */}

            <div
              className="
                flex overflow-x-auto
                border-b border-field-border
                lg:flex-col lg:overflow-visible
                lg:border-b-0 lg:pr-10
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >
              {categories.map((category) => {
                const isActive =
                  activeCategory.slug === category.slug;

                return (
                  <div
                    key={category.slug}
                    className="
                      flex shrink-0 items-center
                      border-field-border
                      lg:border-b lg:last:border-b-0
                    "
                  >
                    <button
                      type="button"
                      onMouseEnter={() =>
                        setActiveCategory(category)
                      }
                      onFocus={() =>
                        setActiveCategory(category)
                      }
                      onClick={() =>
                        setActiveCategory(category)
                      }
                      aria-pressed={isActive}
                      className={cn(
                        "relative flex min-h-[62px] flex-1 items-center whitespace-nowrap px-4 text-left font-interface text-lg transition-colors lg:min-h-[88px] lg:px-0 lg:text-2xl",
                        isActive
                          ? "font-medium text-field-green"
                          : "text-field-muted hover:text-field-green"
                      )}
                    >
                      <span>{category.name}</span>

                      {isActive && (
                        <span
                          className="
                            absolute inset-x-4 bottom-0
                            h-0.5 bg-field-green
                            lg:inset-x-auto lg:bottom-auto
                            lg:right-0 lg:h-px lg:w-10
                          "
                        />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Dynamic visual */}

            <div
              className="
                min-w-0 overflow-hidden text-white
                transition-colors duration-700
              "
              style={{
                backgroundColor:
                  experience.background,
              }}
            >
              <div
                className="
                  relative h-[300px]
                  overflow-hidden
                  sm:h-[420px]
                  xl:h-[490px]
                "
              >
                {activeCategory.imageReady ? (
                  <Image
                    src={activeCategory.image}
                    alt={activeCategory.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover"
                  />
                ) : (
                  ground && (
                    <div className="absolute inset-0 p-3 md:p-6">
                      <SportDrawing
                        key={ground.id}
                        sport={ground}
                        showGuides
                      />
                    </div>
                  )
                )}
              </div>

              <div
                className="
                  border-t border-white/15
                  px-6 py-8
                  md:px-10 md:py-10
                  xl:px-12
                "
              >
                <div
                  data-category-reveal
                  className="
                    mb-4 font-interface
                    text-sm text-white/60
                  "
                >
                  {productCount} equipment designs
                </div>

                <h2
                  data-category-reveal
                  className="
                    font-display
                    text-[clamp(2.25rem,4vw,4.5rem)]
                    leading-[1.08]
                    tracking-[-0.025em]
                  "
                >
                  {experience.headline}
                </h2>

                <p
                  data-category-reveal
                  className="
                    mt-5 max-w-[550px]
                    text-sm leading-[1.9]
                    text-white/70
                    md:text-base
                  "
                >
                  {experience.introduction}
                </p>

                <div
                  data-category-reveal
                  className="mt-7"
                >
                  <Button
                    href={`/categories/${activeCategory.slug}/`}
                    variant="secondary"
                  >
                    Explore {activeCategory.name}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Permanent photographic sports directory */}

      <section className="pb-20 md:pb-28">
        <Container>
          <div
            className="
              mb-9 flex flex-wrap
              items-end justify-between gap-5
            "
          >
            <h2
              className="
                font-display
                text-[clamp(2.5rem,4.5vw,4.75rem)]
                leading-[1.1] text-field-green
              "
            >
              Explore every discipline.
            </h2>

            <Button href="/shop/" variant="outline">
              Shop all equipment
            </Button>
          </div>

          <div
            className="
              grid grid-cols-1 gap-x-7 gap-y-10
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {categories.map((category) => {
              const sport = getCategoryGround(
                category.slug
              );

              return (
                <Link
                  key={category.slug}
                  href={`/categories/${category.slug}/`}
                  className={cn(
                    "group block",
                    category.slug === "outdoor-adventure" &&
                      "sm:col-span-2 lg:col-span-3"
                  )}
                >
                  <div
                    className={cn(
                      "relative isolate overflow-hidden",
                      category.slug === "outdoor-adventure"
                        ? "aspect-[16/8] lg:aspect-[21/8]"
                        : "aspect-[4/3]"
                    )}
                    style={{
                      backgroundColor: category.color,
                    }}
                  >
                    {category.imageReady ? (
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="
                          object-cover
                          transition-transform duration-700
                          group-hover:scale-[1.045]
                          motion-reduce:transform-none
                        "
                      />
                    ) : (
                      sport && (
                        <div
                          className="
                            absolute inset-0 p-5
                            transition-transform duration-700
                            group-hover:scale-[1.04]
                            motion-reduce:transform-none
                          "
                        >
                          <SportDrawing
                            sport={sport}
                            showGuides={false}
                          />
                        </div>
                      )
                    )}
                  </div>

                  <div
                    className="
                      flex items-start justify-between
                      gap-4 border-b border-field-border
                      pb-5 pt-5
                    "
                  >
                    <div>
                      <h3
                        className="
                          font-display text-3xl
                          text-field-green
                        "
                      >
                        {category.name}
                      </h3>

                      <p
                        className="
                          mt-2 text-sm
                          leading-relaxed text-field-muted
                        "
                      >
                        {category.description}
                      </p>
                    </div>

                    <span
                      className="
                        shrink-0 pt-2 font-interface
                        text-sm text-field-muted
                      "
                    >
                      {
                        getProductsByCategory(
                          category.slug
                        ).length
                      }{" "}
                      products
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </main>
  );
}