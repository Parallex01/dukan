import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import CustomStudioHero from "./CustomStudioHero";

import EquipmentSelector from
  "@/components/custom-studio/EquipmentSelector";

export default function CustomStudioPage() {
  return (
    <main
      id="main-content"
      className="
        min-w-0 overflow-x-clip
        bg-white text-field-green
      "
    >
      <CustomStudioHero />

      {/* Equipment directory */}

      <section
        id="available-studios"
        className="
          scroll-mt-40
          py-16 lg:py-24
        "
      >
        <Container>
          <div
            className="
              mb-10 flex flex-col
              justify-between gap-5
              md:flex-row md:items-end
            "
          >
            <h2
              className="
                font-display
                text-[clamp(2.75rem,5vw,5rem)]
                leading-[1.05]
              "
            >
              Choose your equipment.
            </h2>

            <p
              className="
                max-w-[410px]
                text-sm leading-relaxed
                text-field-muted
                sm:text-base
              "
            >
              Enter a dedicated configuration
              studio to explore available
              materials, dimensions and
              personalization options.
            </p>
          </div>

          <EquipmentSelector />
        </Container>
      </section>

      {/* Custom order process */}

      <section
        className="
          border-y border-field-border
          py-16 lg:py-24
        "
      >
        <Container>
          <div
            className="
              grid gap-12
              lg:grid-cols-[0.9fr_1.1fr]
              lg:gap-20
            "
          >
            <div>
              <h2
                className="
                  font-display
                  text-[clamp(2.75rem,5vw,5rem)]
                  leading-[1.05]
                "
              >
                From specification
                to equipment.
              </h2>

              <p
                className="
                  mt-5 max-w-md
                  text-sm leading-relaxed
                  text-field-muted
                  sm:text-base
                "
              >
                A considered approach to
                equipment customization,
                giving you control over
                the details that matter.
              </p>
            </div>

            <div>
              {[
                {
                  title: "Configure your equipment",
                  description:
                    "Adjust dimensions, select materials and personalize the equipment through an interactive drawing.",
                },
                {
                  title: "Review your specifications",
                  description:
                    "Inspect the equipment from different perspectives and refine your preferred configuration.",
                },
                {
                  title: "Prepare your custom request",
                  description:
                    "Save your design locally or download a detailed specification for manufacturing review.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="
                    border-b
                    border-field-border
                    py-7 first:pt-0
                  "
                >
                  <h3
                    className="
                      font-display
                      text-2xl sm:text-3xl
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-3 max-w-lg
                      text-sm leading-relaxed
                      text-field-muted
                    "
                  >
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Craftsmanship connection */}

      <section
        className="
          bg-field-green
          py-16 text-white
          lg:py-24
        "
      >
        <Container>
          <div
            className="
              flex flex-col
              justify-between gap-8
              lg:flex-row lg:items-end
            "
          >
            <div>
              <h2
                className="
                  font-display
                  text-[clamp(2.75rem,5vw,5rem)]
                  leading-[1.05]
                "
              >
                Understand the construction.
              </h2>

              <p
                className="
                  mt-5 max-w-xl
                  text-sm leading-relaxed
                  text-white/70
                  sm:text-base
                "
              >
                Explore the engineering,
                materials and construction
                principles behind GAMEON
                equipment before configuring
                your own.
              </p>
            </div>

            <Button
              href="/engineering/"
              variant="light-outline"
              size="lg"
            >
              Explore craftsmanship
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}