import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="
        surface-dark
        flex
        min-h-screen
        items-center
      "
    >
      <Container>
        <div className="max-w-3xl">
          <p className="technical-text mb-6 text-field-accent">
            ERROR 404
          </p>

          <Heading as="h1" size="xl">
            Beyond the boundary.
          </Heading>

          <p className="body-lg mt-6 max-w-lg text-field-muted">
            The page you are looking for may have
            moved or is no longer available.
          </p>

          <div className="mt-10">
            <Button href="/" size="lg">
              Return to homepage
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}