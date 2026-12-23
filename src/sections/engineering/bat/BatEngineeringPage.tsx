import Link from "next/link";

import PageShell from
  "@/components/layout/PageShell";

import Container from
  "@/components/ui/Container";

import Heading from
  "@/components/ui/Heading";

import Button from
  "@/components/ui/Button";

import BatExperience from "./BatExperience";

import {
  batParts,
} from "@/data/engineering/cricket-bat";

export default function BatEngineeringPage() {
  return (
    <PageShell>
      {/* Breadcrumb navigation */}

      <div
        className="
          border-b
          border-field-border
          bg-white
        "
      >
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="
              flex
              flex-wrap
              items-center
              gap-3
              py-3
              font-interface
              text-xs
              text-field-muted
              sm:py-4
            "
          >
            <Link
              href="/"
              className="
                transition-colors
                hover:text-field-green
              "
            >
              Home
            </Link>

            <span aria-hidden="true">
              /
            </span>

            <Link
              href="/engineering/"
              className="
                transition-colors
                hover:text-field-green
              "
            >
              Craftsmanship
            </Link>

            <span aria-hidden="true">
              /
            </span>

            <span
              aria-current="page"
              className="text-field-green"
            >
              Cricket bat
            </span>
          </nav>
        </Container>
      </div>

      {/* Compact engineering introduction */}

      <section
        className="
          overflow-hidden
          bg-field-green
          py-8
          text-white
          md:py-12
        "
      >
        <Container>
          <div
            className="
              grid
              items-end
              gap-4
              lg:grid-cols-[1.2fr_0.8fr]
              lg:gap-12
            "
          >
            <Heading
              as="h1"
              size="lg"
              className="
                max-w-[800px]
                leading-[1.05]
              "
            >
              Anatomy of a cricket bat.
            </Heading>

            <p
              className="
                max-w-md
                text-sm
                leading-[1.8]
                text-white/70
              "
            >
              An interactive study of blade
              geometry, traditional materials
              and the construction of the
              cricket bat.
            </p>
          </div>

          {/* Interactive engineering studio */}

          <div className="mt-7">
            <BatExperience />
          </div>
        </Container>
      </section>

      {/* Detailed construction directory */}

      <section
        className="
          bg-white
          py-16
          text-field-green
          md:py-24
          xl:py-28
        "
      >
        <Container>
          <div
            className="
              grid
              items-end
              gap-6
              lg:grid-cols-[1.2fr_0.8fr]
              lg:gap-12
            "
          >
            <Heading
              as="h2"
              size="xl"
            >
              Every detail matters.
            </Heading>

            <p
              className="
                max-w-md
                text-sm
                leading-[1.9]
                text-field-muted
                sm:text-base
              "
            >
              From the handle to the toe,
              each element contributes to
              the construction and character
              of the cricket bat.
            </p>
          </div>

          {/* Material directory */}

          <div
            className="
              mt-10
              border-t
              border-field-border
              lg:mt-14
            "
          >
            {batParts.map((part) => (
              <article
                key={part.id}
                className="
                  grid
                  items-center
                  gap-5
                  border-b
                  border-field-border
                  py-8
                  lg:grid-cols-[0.8fr_1.2fr]
                  lg:gap-16
                  lg:py-12
                "
              >
                {/* Material heading */}

                <div>
                  <Heading
                    as="h3"
                    size="md"
                  >
                    {part.name}
                  </Heading>

                  <p
                    className="
                      mt-3
                      font-interface
                      text-sm
                      text-field-muted
                    "
                  >
                    {part.material}
                  </p>
                </div>

                {/* Construction description */}

                <p
                  className="
                    max-w-xl
                    text-sm
                    leading-[1.9]
                    text-field-muted
                    sm:text-base
                  "
                >
                  {part.description}
                </p>
              </article>
            ))}
          </div>

          {/* Collection link */}

          <Button
            href="/categories/cricket/"
            variant="primary"
            className="mt-10"
          >
            Explore cricket equipment
          </Button>
        </Container>
      </section>
    </PageShell>
  );
}