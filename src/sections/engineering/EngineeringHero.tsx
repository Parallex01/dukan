import Container from "@/components/ui/Container";

export default function EngineeringHero() {
  return (
    <section
      className="
        border-b
        border-field-border
        bg-white
        py-10
        text-field-green
        md:py-14
        xl:py-16
      "
    >
      <Container>
        <div
          className="
            grid
            items-end
            gap-5
            lg:grid-cols-[1.2fr_0.8fr]
            lg:gap-16
          "
        >
          <h1
            className="
              font-display
              text-[clamp(3rem,6vw,6.75rem)]
              font-normal
              leading-[1.02]
              tracking-[-0.045em]
            "
          >
            The art of
            <br className="hidden sm:block" />
            {" "}construction.
          </h1>

          <p
            className="
              max-w-[480px]
              text-[15px]
              leading-[1.9]
              text-field-muted
              md:text-base
              lg:justify-self-end
            "
          >
            Look beyond the finished equipment.
            Explore the materials, geometry and
            individual components that shape
            the objects we use in sport.
          </p>
        </div>
      </Container>
    </section>
  );
}