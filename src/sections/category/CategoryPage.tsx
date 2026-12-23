import Link from "next/link";
import Image from "next/image";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import CategoryHero from "./CategoryHero";
import CategoryProducts from "./CategoryProducts";

import {
  categories,
  type Category,
} from "@/data/categories";

import {
  getCategoryExperience,
} from "@/data/category-experiences";

import {
  getProductsByCategory,
} from "@/data/products";

interface CategoryPageProps {
  category: Category;
}

const cricketStudies = [
  {
    name: "The cricket bat",
    description:
      "Willow grain, blade geometry and handle construction.",
    href: "/engineering/cricket-bat/",
    color: "#142820",
    type: "bat",
  },
  {
    name: "The cricket ball",
    description:
      "Leather casing, raised seam and internal construction.",
    href: "/engineering/cricket-ball/",
    color: "#501C29",
    type: "ball",
  },
  {
    name: "The cricket helmet",
    description:
      "Shell geometry, padding and grille construction.",
    href: "/engineering/cricket-helmet/",
    color: "#171917",
    type: "helmet",
  },
] as const;

function EngineeringIllustration({
  type,
}: {
  type: "bat" | "ball" | "helmet";
}) {
  return (
    <svg
      viewBox="0 0 400 260"
      className="h-full w-full"
      aria-hidden="true"
    >
      <g
        stroke="#B49A70"
        strokeWidth="1"
        fill="none"
        opacity="0.18"
      >
        {Array.from(
          { length: 13 },
          (_, index) => (
            <path
              key={`v-${index}`}
              d={`M${20 + index * 30} 0V260`}
            />
          )
        )}

        {Array.from(
          { length: 9 },
          (_, index) => (
            <path
              key={`h-${index}`}
              d={`M0 ${10 + index * 30}H400`}
            />
          )
        )}
      </g>

      <g
        fill="none"
        stroke="#D9C7A4"
        strokeWidth="1.4"
        strokeLinejoin="round"
      >
        {type === "bat" && (
          <g transform="rotate(24 200 130)">
            <path
              d="
                M186 20
                H214
                V87
                L233 111
                V230
                Q200 240 167 230
                V111
                L186 87
                Z
              "
            />

            <path d="M186 87H214M167 111H233" />

            {Array.from(
              { length: 7 },
              (_, index) => (
                <path
                  key={index}
                  d={`
                    M${176 + index * 8} 116
                    Q${174 + index * 8} 170
                    ${176 + index * 8} 225
                  `}
                  opacity="0.45"
                />
              )
            )}

            {Array.from(
              { length: 12 },
              (_, index) => (
                <path
                  key={index}
                  d={`M186 ${25 + index * 5}L214 ${30 + index * 5}`}
                  opacity="0.65"
                />
              )
            )}
          </g>
        )}

        {type === "ball" && (
          <g>
            <circle cx="200" cy="130" r="87" />

            <circle
              cx="200"
              cy="130"
              r="69"
              strokeDasharray="4 5"
              opacity="0.4"
            />

            <g transform="rotate(-32 200 130)">
              <path
                d="
                  M184 45
                  Q218 130 184 215
                  M194 43
                  Q228 130 194 217
                "
              />

              {Array.from(
                { length: 26 },
                (_, index) => {
                  const y = 48 + index * 6.5;

                  const x =
                    184 +
                    Math.sin(
                      (index / 25) * Math.PI
                    ) *
                      17;

                  return (
                    <path
                      key={index}
                      d={`M${x} ${y}l10 0`}
                    />
                  );
                }
              )}
            </g>
          </g>
        )}

        {type === "helmet" && (
          <g>
            <path
              d="
                M93 143
                Q74 51 161 40
                Q253 22 286 115
                L315 133
                L213 145
                L195 181
                L115 177
                Z
              "
            />

            <path
              d="
                M111 136
                Q103 65 170 59
                Q237 48 267 113
              "
              opacity="0.5"
            />

            <path
              d="
                M213 145
                L310 143
                L320 182
                L284 220
                L196 198
                L195 181
                M205 160L314 160
                M200 177L320 178
                M198 194L301 200
                M238 145L234 207
                M271 145L269 216
                M301 145L298 205
              "
            />
          </g>
        )}
      </g>

      <g
        stroke="#B49A70"
        strokeWidth="0.8"
        opacity="0.5"
        fill="none"
      >
        <path
          d="M200 5V255M10 130H390"
          strokeDasharray="3 6"
        />

        <path d="M70 245H330M70 239V251M330 239V251" />
      </g>
    </svg>
  );
}

function CricketCraftsmanship() {
  return (
    <section
      className="
        bg-field-surface
        py-16 md:py-24
      "
    >
      <Container>
        <div
          className="
            mb-10 grid items-end gap-6
            lg:grid-cols-[1.15fr_0.85fr]
          "
        >
          <h2
            className="
              max-w-[800px]
              font-display
              text-[clamp(2.75rem,5vw,5rem)]
              leading-[1.08]
              tracking-[-0.03em]
              text-field-green
            "
          >
            Understand the equipment.
          </h2>

          <p
            className="
              max-w-[480px]
              text-sm leading-[1.9]
              text-field-muted md:text-base
              lg:justify-self-end
            "
          >
            Go beyond the exterior. Explore the
            materials, geometry and construction
            behind the bat, ball and helmet through
            our interactive engineering experiences.
          </p>
        </div>

        <div
          className="
            grid gap-8
            md:grid-cols-3
          "
        >
          {cricketStudies.map((study) => (
            <Link
              key={study.type}
              href={study.href}
              className="group block"
            >
              <div
                className="
                  relative aspect-[4/3]
                  overflow-hidden
                "
                style={{
                  backgroundColor: study.color,
                }}
              >
                <div
                  className="
                    absolute inset-0 p-4
                    transition-transform duration-700
                    group-hover:scale-[1.07]
                    motion-reduce:transform-none
                  "
                >
                  <EngineeringIllustration
                    type={study.type}
                  />
                </div>
              </div>

              <div
                className="
                  border-b border-field-border
                  pb-6 pt-6
                "
              >
                <h3
                  className="
                    font-display text-3xl
                    text-field-green
                  "
                >
                  {study.name}
                </h3>

                <p
                  className="
                    mt-3 min-h-[48px]
                    text-sm leading-relaxed
                    text-field-muted
                  "
                >
                  {study.description}
                </p>

                <span
                  className="
                    mt-5 inline-block
                    font-interface text-base
                    text-field-green
                    underline underline-offset-4
                  "
                >
                  Explore construction
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

function CategoryEditorial({
  category,
}: CategoryPageProps) {
  const experience =
    getCategoryExperience(category.slug);

  return (
    <section
      className="
        overflow-hidden text-white
      "
      style={{
        backgroundColor: experience.background,
      }}
    >
      <Container>
        <div
          className="
            grid items-center gap-12
            py-16 md:py-24
            lg:grid-cols-2 lg:gap-20
          "
        >
          <div>
            <h2
              className="
                font-display
                text-[clamp(2.75rem,4.5vw,5rem)]
                leading-[1.08]
                tracking-[-0.025em]
              "
            >
              {experience.editorialTitle}
            </h2>

            <p
              className="
                mt-6 max-w-[520px]
                text-sm leading-[1.9]
                text-white/70 md:text-base
              "
            >
              {experience.editorialDescription}
            </p>

            <div className="mt-8">
              <Button
                href={`/shop/?category=${category.slug}`}
                variant="secondary"
              >
                Discover the equipment
              </Button>
            </div>
          </div>

          <div>
            {category.imageReady ? (
              <div
                className="
                  relative aspect-[4/3]
                  overflow-hidden
                "
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="border-t border-white/20">
                {experience.activities.map(
                  (activity) => (
                    <div
                      key={activity}
                      className="
                        border-b border-white/20
                        py-6 font-display
                        text-[clamp(1.75rem,3vw,3rem)]
                      "
                      style={{
                        color: experience.accent,
                      }}
                    >
                      {activity}
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

function ExploreOtherSports({
  category,
}: CategoryPageProps) {
  const otherCategories = categories
    .filter(
      (item) => item.slug !== category.slug
    )
    .slice(0, 3);

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <div
          className="
            mb-9 flex flex-wrap
            items-end justify-between gap-6
          "
        >
          <h2
            className="
              font-display
              text-[clamp(2.5rem,4.5vw,4.75rem)]
              leading-[1.08]
              text-field-green
            "
          >
            Explore beyond your game.
          </h2>

          <Button
            href="/categories/"
            variant="outline"
          >
            View all sports
          </Button>
        </div>

        <div
          className="
            grid gap-6
            sm:grid-cols-2 lg:grid-cols-3
          "
        >
          {otherCategories.map((item) => (
            <Link
              key={item.slug}
              href={`/categories/${item.slug}/`}
              className="
                group block overflow-hidden
                text-white
              "
              style={{
                backgroundColor: item.color,
              }}
            >
              <div
                className="
                  relative flex min-h-[260px]
                  flex-col justify-end
                  overflow-hidden p-7
                  md:min-h-[320px] md:p-9
                "
              >
                {item.imageReady && (
                  <>
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="
                        object-cover
                        transition-transform duration-700
                        group-hover:scale-[1.06]
                        motion-reduce:transform-none
                      "
                    />

                    <div
                      className="
                        absolute inset-0
                        bg-gradient-to-t
                        from-black/75
                        to-transparent
                      "
                    />
                  </>
                )}

                <div className="relative z-10">
                  <h3
                    className="
                      font-display
                      text-4xl md:text-5xl
                    "
                  >
                    {item.name}
                  </h3>

                  <p
                    className="
                      mt-3 max-w-[300px]
                      text-sm leading-relaxed
                      text-white/70
                    "
                  >
                    {item.description}
                  </p>

                  <span
                    className="
                      mt-6 inline-block
                      font-interface text-sm
                      underline underline-offset-4
                    "
                  >
                    Explore equipment
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default function CategoryPage({
  category,
}: CategoryPageProps) {
  const products = getProductsByCategory(
    category.slug
  );

  return (
    <main
      id="main-content"
      className="min-w-0 bg-white"
    >
      <CategoryHero
        category={category}
        productCount={products.length}
      />

      <CategoryProducts
        category={category}
        products={products}
      />

      {category.slug === "cricket" ? (
        <CricketCraftsmanship />
      ) : (
        <CategoryEditorial category={category} />
      )}

      <ExploreOtherSports category={category} />
    </main>
  );
}