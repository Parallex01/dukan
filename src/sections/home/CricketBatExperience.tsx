import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";

import BatExperience from
  "@/sections/engineering/bat/BatExperience";

export default function CricketBatExperience() {
  return (
    <section
      aria-labelledby="bat-experience-heading"
      className="
        overflow-hidden
        bg-field-green
        py-24
        text-white
        md:py-32
        xl:py-36
      "
    >
      <Container>
        <div
          className="
            mb-12
            grid
            gap-7
            lg:mb-16
            lg:grid-cols-[1.3fr_0.7fr]
            lg:items-end
          "
        >
          <Heading
            id="bat-experience-heading"
            as="h2"
            size="xl"
          >
            Shaped by
            <br />
            craftsmanship.
          </Heading>

          <div className="max-w-md">
            <p
              className="
                text-sm
                leading-[1.9]
                text-white/75
                sm:text-base
              "
            >
              From the grain of the willow to the
              contours of the blade, explore the
              construction of one of cricket&apos;s most
              recognisable pieces of equipment.
            </p>

            <Button
              href="/engineering/cricket-bat/"
              variant="light-outline"
              className="mt-7"
            >
              Enter the engineering studio
            </Button>
          </div>
        </div>

        <BatExperience />
      </Container>
    </section>
  );
}