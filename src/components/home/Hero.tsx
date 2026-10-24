import { siteConfig } from "@/config/site";
import { images } from "@/data/images";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/SmartImage";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-28 sm:pt-36 lg:pt-40">
      <Container>
        <div className="grid gap-10 pb-10 sm:pb-14 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-8">
            <p className="label">Architecture · Construction · Interior Design</p>
            <h1 id="hero-title" className="mt-6 text-[2.75rem] leading-[1.02] sm:text-7xl lg:text-[5.6rem]">
              Spaces Designed with Purpose. <em className="font-light italic text-forest">Built to Last.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4 lg:pb-3">
            <p className="body-muted max-w-md text-[1.05rem]">
              We bring architecture, construction, and interior design together to create meaningful spaces that stand the test of time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={siteConfig.cta.href} size="lg">Discuss Your Project</ButtonLink>
              <ButtonLink href="/projects" size="lg" variant="outline" arrow={false}>Explore Our Work</ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>

      {/* Full-bleed on mobile, contained on larger screens */}
      <div className="mx-auto max-w-site sm:px-8 lg:px-12">
        <Frame
          image={images.heroHouse}
          ratio="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]"
          sizes="(min-width: 1376px) 1280px, 100vw"
          priority
        />
        <div className="flex justify-between px-5 pt-3 text-xs text-charcoal-muted sm:px-0">
          <span>Contemporary residence — illustrative imagery</span>
          <span className="hidden sm:inline">{siteConfig.tagline}</span>
        </div>
      </div>
    </section>
  );
}
