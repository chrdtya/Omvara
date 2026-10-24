import type { Principle } from "@/types";
import { images } from "@/data/images";
import { Section } from "@/components/ui/Container";
import { Label } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/SmartImage";
import { TextLink } from "@/components/ui/Button";

export function Intro({ principles }: { principles: Principle[] }) {
  return (
    <Section labelledBy="intro-title">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <Label index="01">The Studio</Label>
          <h2 id="intro-title" className="mt-6 text-4xl leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
            Thoughtfully Designed. Precisely Executed.
          </h2>
          <p className="lead mt-8">
            OMVARA is an architecture and construction company committed to delivering thoughtful design, reliable execution, and lasting value.
          </p>
          <p className="body-muted mt-5">
            From initial concepts to final handover, we turn ideas into spaces that serve people and inspire everyday living.
          </p>
          <TextLink href="/about" className="mt-8">About OMVARA</TextLink>
        </Reveal>

        <div className="grid grid-cols-12 gap-4 lg:col-span-6 lg:col-start-7">
          <Reveal className="col-span-7">
            <Frame image={images.facadeDetail} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 26vw, 55vw" />
          </Reveal>
          <Reveal delay={0.1} className="col-span-5 mt-16 sm:mt-28">
            <Frame image={images.livingStair} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 18vw, 40vw" />
          </Reveal>
        </div>
      </div>

      <ul className="mt-20 grid border-t border-charcoal/15 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
        {principles.map((p, i) => (
          <Reveal
            as="li"
            key={p.title}
            delay={i * 0.06}
            className="border-b border-charcoal/15 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"
          >
            <span className="label">0{i + 1}</span>
            <h3 className="mt-4 font-sans text-base font-semibold tracking-normal">{p.title}</h3>
            <p className="body-muted mt-3 text-sm">{p.description}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
