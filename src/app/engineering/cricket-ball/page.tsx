import type { Metadata } from "next";

import Container from "@/components/ui/Container";

import BallExperience from
  "@/sections/engineering/ball/BallExperience";

export const metadata: Metadata = {
  title: "Cricket Ball Engineering Studio",

  description:
    "An interactive study of the materials and construction of a traditional cricket ball.",
};

export default function Page() {
  return (
    <main
      id="main-content"
      className="
        bg-field-burgundy
        text-white
      "
    >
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
                max-w-[950px]
                font-display
                text-[clamp(2.75rem,5vw,5.5rem)]
                font-normal
                leading-[1.05]
                tracking-[-0.035em]
              "
            >
              Anatomy of a cricket ball.
            </h1>

            <p
              className="
                max-w-[390px]
                text-sm
                leading-[1.9]
                text-white/75
              "
            >
              An interactive study of the leather,
              stitching and internal materials
              that form a traditional cricket ball.
            </p>
          </div>

          <BallExperience />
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
              A familiar object.
              <br />
              An intricate construction.
            </h2>

            <div
              className="
                max-w-[520px]
                space-y-6
                text-base
                leading-[1.9]
                text-white/75
              "
            >
              <p>
                The cricket ball brings together
                leather, stitching and internal
                materials in a compact spherical form.
              </p>

              <p>
                Each layer contributes to its
                construction. From the raised seam
                to the central core, the ball reflects
                a combination of material selection
                and manufacturing techniques.
              </p>

              <p>
                This engineering study illustrates
                common traditional construction
                methods. Individual ball designs
                and materials may vary.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}