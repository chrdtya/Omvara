import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Closing call-to-action used at the end of inner pages. */
export function CtaBand({ title = "Have a project in mind?" }: { title?: string }) {
  return (
    <section className="bg-forest py-20 text-ivory sm:py-28">
      <Container>
        <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label text-ivory/50">Start a conversation</p>
            <h2 className="mt-5 max-w-3xl text-4xl leading-[1.05] sm:text-6xl">{title}</h2>
          </div>
          <ButtonLink href={siteConfig.cta.href} size="lg" variant="light" className="shrink-0">
            {siteConfig.cta.label}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
