
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import EngineeringHero from "./EngineeringHero";
import EngineeringExhibition from "./EngineeringExhibition";

export default function EngineeringPage() {
  return (
    <main
      id="main-content"
      className="min-w-0 bg-white"
    >
      <EngineeringHero />

      <EngineeringExhibition />

      {/* Material philosophy */}

      <section
        className="
          bg-field-green
          py-20
          text-white
          md:py-28
          xl:py-36
        "
      >
        <Container>
          <div
            className="
              grid
              items-start
              gap-10
              lg:grid-cols-[1.1fr_0.9fr]
              lg:gap-24
            "
          >
            <h2
              className="
                font-display
                text-[clamp(3rem,5.5vw,6rem)]
                leading-[1.05]
                tracking-[-0.035em]
              "
            >
              Made with purpose.
              <br />
              Understood through detail.
            </h2>

            <div
              className="
                max-w-[500px]
                space-y-6
                text-[15px]
                leading-[1.95]
                text-white/75
                md:text-base
              "
            >
              <p>
                Every piece of sporting equipment
                begins with a series of decisions
                about materials, proportions and
                construction.
              </p>

              <p>
                FIELDWORK brings those decisions
                into focus. Our engineering studios
                are designed to make equipment
                construction more accessible through
                interactive visual exploration.
              </p>

              <p>
                The illustrations are educational
                representations of common equipment
                designs, rather than manufacturing
                specifications or certified product
                models.
              </p>

              <div className="pt-3">
                <Button
                  href="/shop/"
                  variant="light-outline"
                  size="lg"
                >
                  Explore the equipment
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
