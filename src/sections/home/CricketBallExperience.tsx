import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";

import ProductAnatomy from "@/components/engineering/ProductAnatomy";

import {
  cricketBall,
} from "@/data/engineering/cricket-ball";

export default function CricketBallExperience() {
  return (
    <section
      aria-labelledby="cricket-ball-heading"
      className="
        relative
        isolate
        overflow-hidden
        bg-field-burgundy
        py-20
        text-white
        md:py-28
        xl:py-36
      "
    >
      <Container>
        <div
          className="
            flex
            flex-col
            justify-between
            gap-7
            lg:flex-row
            lg:items-end
          "
        >
          <Heading
            id="cricket-ball-heading"
            as="h2"
            size="xl"
            className="max-w-[800px]"
          >
            Beneath
            <br />
            the leather.
          </Heading>

          <div className="max-w-[390px]">
            <p
              className="
                text-sm
                leading-[1.9]
                text-white/75
                sm:text-base
              "
            >
              A familiar object with an intricate
              construction. Discover the materials
              beneath the surface of a traditional
              cricket ball.
            </p>

            <Button
              href="/engineering/cricket-ball/"
              variant="ghost"
              className="
                mt-5
                text-white
              "
            >
              Explore the craftsmanship
            </Button>
          </div>
        </div>

        <div className="mt-8 lg:mt-14">
          <ProductAnatomy
            product={cricketBall}
          />
        </div>
      </Container>
    </section>
  );
}