import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function HomeNewsletter() {
  return (
    <section
      className="
        border-t
        border-field-border
        bg-white
        py-20
        text-field-green
        md:py-28
      "
    >
      <Container>
        <div
          className="
            mx-auto
            max-w-[850px]
            text-center
          "
        >
          <h2
            className="
              font-display
              text-[clamp(2.75rem,5vw,5.5rem)]
              leading-[1.08]
              tracking-[-0.035em]
            "
          >
            For the love of the game.
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-[520px]
              text-[15px]
              leading-[1.9]
              text-field-muted
              md:text-base
            "
          >
            Whether you&apos;re preparing for your
            next match or planning your next
            adventure, discover equipment for
            the pursuit.
          </p>

          <div
            className="
              mt-9
              flex
              flex-wrap
              justify-center
              gap-3
            "
          >
            <Button
              href="/shop/"
              variant="primary"
              size="lg"
            >
              Explore FIELDWORK
            </Button>

            <Button
              href="/contact/"
              variant="outline"
              size="lg"
            >
              Get in touch
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}