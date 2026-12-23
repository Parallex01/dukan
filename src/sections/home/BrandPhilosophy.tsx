import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function BrandPhilosophy() {
  return (
    <section
      className="
        relative
        isolate
        overflow-hidden
        bg-field-burgundy
        py-24
        text-white
        md:py-32
        xl:py-40
      "
    >
      <Container>
        <div
          className="
            mx-auto
            max-w-[1050px]
            text-center
          "
        >
          <h2
            className="
              font-display
              text-[clamp(3rem,6.5vw,7rem)]
              font-normal
              leading-[1.05]
              tracking-[-0.045em]
            "
          >
            The craftsmanship
            <br className="hidden md:block" />
            {" "}behind the game.
          </h2>

          <p
            className="
              mx-auto
              mt-8
              max-w-[600px]
              text-[16px]
              leading-[1.95]
              text-white/75
              md:text-lg
            "
          >
            Every piece of sporting equipment
            has a story of materials, geometry
            and construction. Our engineering
            studios bring those details into
            focus through interactive exploration.
          </p>

          <div
            className="
              mt-10
              flex
              flex-wrap
              justify-center
              gap-4
            "
          >
            <Button
              href="/engineering/"
              variant="secondary"
              size="lg"
            >
              Explore craftsmanship
            </Button>

            <Button
              href="/about/"
              variant="light-outline"
              size="lg"
            >
              Discover FIELDWORK
            </Button>
          </div>

          <div
            className="
              mx-auto
              mt-14
              h-px
              w-24
              bg-field-brass
            "
          />
        </div>
      </Container>
    </section>
  );
}