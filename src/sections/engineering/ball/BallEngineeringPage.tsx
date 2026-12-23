import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";
import PageShell from "@/components/layout/PageShell";

import CricketBallExperience from "@/sections/home/CricketBallExperience";

import {
  cricketBall,
} from "@/data/engineering/cricket-ball";

import Image from "next/image";
import Link from "next/link";

export default function BallEngineeringPage() {
  return (
    <PageShell>
      <div
        className="
          border-b
          border-field-border
          bg-white
        "
      >
        <Container>
          <div
            className="
              flex
              flex-wrap
              items-center
              gap-3
              py-5
              font-interface
              text-xs
              text-field-muted
            "
          >
            <Link href="/">Home</Link>

            <span>/</span>

            <Link href="/engineering/">
              Engineering
            </Link>

            <span>/</span>

            <span className="text-field-green">
              Cricket ball
            </span>
          </div>
        </Container>
      </div>

      <CricketBallExperience />

      {/* Detailed material studies */}

      <section
        className="
          bg-white
          py-24
          text-field-green
          md:py-32
        "
      >
        <Container>
          <Heading as="h2" size="xl">
            A study in construction.
          </Heading>

          <p
            className="
              mt-6
              max-w-xl
              text-sm
              leading-relaxed
              text-field-muted
              sm:text-base
            "
          >
            Examine the individual materials
            and their place within the construction
            of a traditional cricket ball.
          </p>

          <div className="mt-16 space-y-20 lg:space-y-28">
            {cricketBall.layers.map(
              (layer, index) => (
                <article
                  key={layer.id}
                  className="
                    grid
                    items-center
                    gap-8
                    lg:grid-cols-2
                    lg:gap-20
                  "
                >
                  <div
                    className={`
                      relative
                      aspect-[5/4]
                      overflow-hidden
                      bg-field-silver
                      ${
                        index % 2 !== 0
                          ? "lg:order-2"
                          : ""
                      }
                    `}
                  >
                    <Image
                      src={layer.image}
                      alt={layer.name}
                      fill
                      sizes="
                        (max-width: 1024px) 90vw,
                        45vw
                      "
                      className="
                        object-contain
                        p-10
                        transition-transform
                        duration-700
                        ease-luxury
                        hover:scale-110
                        sm:p-16
                      "
                    />
                  </div>

                  <div
                    className="
                      max-w-[480px]
                      lg:px-4
                    "
                  >
                    <Heading as="h3" size="lg">
                      {layer.name}
                    </Heading>

                    <p
                      className="
                        mt-6
                        text-base
                        leading-[1.9]
                        text-field-muted
                      "
                    >
                      {layer.description}
                    </p>
                  </div>
                </article>
              )
            )}
          </div>
        </Container>
      </section>

      <section
        className="
          bg-field-green
          py-24
          text-center
          text-white
          md:py-32
        "
      >
        <Container>
          <Heading as="h2" size="lg">
            Explore the cricket collection.
          </Heading>

          <Button
            href="/categories/cricket/"
            variant="secondary"
            size="lg"
            className="mt-9"
          >
            Discover equipment
          </Button>
        </Container>
      </section>
    </PageShell>
  );
}