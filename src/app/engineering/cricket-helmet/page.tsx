import type { Metadata } from "next";

import Container from
  "@/components/ui/Container";

import Button from
  "@/components/ui/Button";

import HelmetExperience from
  "@/sections/engineering/helmet/HelmetExperience";

export const metadata: Metadata = {
  title: "Cricket Helmet Engineering Studio",

  description:
    "Explore the shell, internal liner, face grille and retention system of a cricket helmet through an interactive construction study.",
};

export default function Page() {
  return (
    <main
      id="main-content"
      className="
        bg-field-black
        text-white
      "
    >
      {/* Engineering studio */}

      <section
        className="
          py-10
          md:py-14
          xl:py-16
        "
      >
        <Container>
          <div
            className="
              mb-8
              flex
              flex-col
              justify-between
              gap-5
              lg:flex-row
              lg:items-end
            "
          >
            <h1
              className="
                max-w-[900px]
                font-display
                text-[clamp(2.75rem,5vw,5.5rem)]
                font-normal
                leading-[1.05]
                tracking-[-0.035em]
              "
            >
              Anatomy of a cricket helmet.
            </h1>

            <p
              className="
                max-w-[390px]
                text-sm
                leading-[1.9]
                text-white/70
              "
            >
              Explore the relationship between
              external geometry, internal
              materials and the individual
              components of a cricket helmet.
            </p>
          </div>

          <HelmetExperience />
        </Container>
      </section>

      {/* Material editorial */}

      <section
        className="
          border-t
          border-white/15
          py-20
          md:py-28
        "
      >
        <Container>
          <div
            className="
              grid
              gap-10
              lg:grid-cols-2
              lg:gap-24
            "
          >
            <h2
              className="
                font-display
                text-[clamp(2.5rem,4.5vw,4.75rem)]
                leading-[1.1]
              "
            >
              Every component
              <br />
              has a purpose.
            </h2>

            <div
              className="
                max-w-[550px]
                space-y-6
                text-base
                leading-[1.9]
                text-white/70
              "
            >
              <p>
                A cricket helmet combines
                several distinct construction
                elements. The outer shell,
                internal liner, face grille
                and retention system form
                an interconnected assembly.
              </p>

              <p>
                Materials and geometry vary
                across manufacturers, reflecting
                different approaches to weight,
                fit, ventilation and construction.
              </p>

              <p>
                This interactive study illustrates
                common construction principles.
                It does not represent a certified
                helmet model or provide
                manufacturing specifications.
              </p>

              <p>
                Always follow the manufacturer&apos;s
                fitting, maintenance and replacement
                guidance when selecting and using
                protective sporting equipment.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Continue exploring */}

      <section
        className="
          border-t
          border-white/15
          py-16
          md:py-20
        "
      >
        <Container>
          <div
            className="
              flex
              flex-col
              justify-between
              gap-8
              lg:flex-row
              lg:items-center
            "
          >
            <div>
              <h2
                className="
                  font-display
                  text-4xl
                  leading-tight
                  md:text-5xl
                "
              >
                Discover more craftsmanship.
              </h2>

              <p
                className="
                  mt-4
                  max-w-lg
                  text-sm
                  leading-relaxed
                  text-white/65
                "
              >
                Continue exploring the materials
                and construction behind the game.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                href="/engineering/cricket-ball/"
                variant="light-outline"
              >
                Explore the cricket ball
              </Button>

              <Button
                href="/engineering/cricket-bat/"
                variant="light-outline"
              >
                Explore the cricket bat
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}