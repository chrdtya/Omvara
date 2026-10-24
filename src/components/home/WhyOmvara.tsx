import type { Principle } from "@/types";
import { images } from "@/data/images";
import { Section } from "@/components/ui/Container";
import { Label } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/SmartImage";

export function WhyOmvara({ points }: { points: Principle[] }) {
  return (
    <Section labelledBy="why-title" tone="forest">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal>
            <Label index="05" light>Why OMVARA</Label>
            <h2 id="why-title" className="mt-6 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              The difference is in how it&rsquo;s built.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-5 gap-4">
            <Reveal className="col-span-3">
              <Frame image={images.siteAerial} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 24vw, 55vw" />
            </Reveal>
            <Reveal delay={0.1} className="col-span-2 mt-20">
              <Frame image={images.bathroom} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 16vw, 38vw" />
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7 lg:pt-4">
          {points.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.06} className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-ivory/15 py-9 last:border-b sm:grid-cols-[4rem_1fr]">
              <span className="pt-1 font-serif text-lg text-ivory/50">0{i + 1}</span>
              <div>
                <h3 className="font-serif text-2xl font-light sm:text-3xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ivory/70">{p.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
