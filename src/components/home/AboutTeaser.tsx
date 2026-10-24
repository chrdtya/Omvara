import { images } from "@/data/images";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/SmartImage";
import { TextLink } from "@/components/ui/Button";

/** Philosophy statement: large quote-like heading over a wide image. */
export function AboutTeaser() {
  return (
    <section aria-labelledby="philosophy-title" className="py-20 sm:py-28 lg:py-36">
      <Container>
        <Reveal className="mx-auto max-w-4xl text-center">
          <Label index="06" className="justify-center">Philosophy</Label>
          <h2 id="philosophy-title" className="mt-6 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            Building Beyond the Blueprint.
          </h2>
          <p className="lead mx-auto mt-8 max-w-2xl">
            Good design balances aesthetics, function, quality and the needs of the people who use it. A drawing is only the beginning — the value of a space is decided in every choice that follows.
          </p>
          <TextLink href="/about" className="mt-8">Our approach</TextLink>
        </Reveal>
      </Container>
      <Reveal className="mx-auto mt-16 max-w-site sm:mt-20 sm:px-8 lg:px-12">
        <Frame image={images.resortDeck} ratio="aspect-[4/3] sm:aspect-[21/9]" sizes="(min-width: 1376px) 1280px, 100vw" />
      </Reveal>
    </section>
  );
}
