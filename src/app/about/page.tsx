import type { Metadata } from "next";
import { getPrinciples, getProcessSteps, getTeam, getWhyPoints } from "@/services/company";
import { images } from "@/data/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container, Section } from "@/components/ui/Container";
import { Label, SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/SmartImage";
import { Process } from "@/components/home/Process";
import { WhyOmvara } from "@/components/home/WhyOmvara";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description: "OMVARA's philosophy and approach: architecture, construction and interior design that balance aesthetics, function, quality and the needs of people.",
};

const balance = [
  { title: "Aesthetics", text: "Proportion, light and material — the qualities that make a space a pleasure to be in." },
  { title: "Function", text: "Plans that follow how people actually live and work, day after day." },
  { title: "Quality", text: "Details resolved on paper and supervised on site, so they hold up over time." },
  { title: "People", text: "Every decision measured against the needs of those who will use the space." },
];

export default async function AboutPage() {
  const [principles, steps, why, team] = await Promise.all([getPrinciples(), getProcessSteps(), getWhyPoints(), getTeam()]);

  return (
    <>
      <PageHeader
        label="About OMVARA"
        title="Building Beyond the Blueprint."
        description="An architecture, construction and interior design practice that carries each project from first idea to final handover."
      />

      <Container className="pt-12 sm:pt-16">
        <Reveal>
          <Frame image={images.claddedHouse} ratio="aspect-[4/3] sm:aspect-[21/9]" sizes="(min-width: 1376px) 1280px, 100vw" priority />
        </Reveal>
      </Container>

      <Section labelledBy="philosophy-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <Label index="01">Philosophy</Label>
            <h2 id="philosophy-title" className="mt-6 text-4xl leading-[1.05] sm:text-5xl">A drawing is only the beginning.</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 lg:col-span-6 lg:col-start-7">
            <p className="lead">
              We believe good design is a balance. Beautiful spaces that don&rsquo;t work, or practical buildings that nobody loves, both fall short.
            </p>
            <p className="body-muted">
              That is why OMVARA brings architecture, construction and interior design under one roof. The people who draw a detail are the same people who see it built — so intent is never lost between disciplines, and decisions about cost, buildability and beauty are made together.
            </p>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-px bg-charcoal/15 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {balance.map((b, i) => (
            <Reveal as="li" key={b.title} delay={i * 0.06} className="bg-ivory p-8 lg:p-10">
              <p className="font-serif text-5xl font-light text-stone-dark">0{i + 1}</p>
              <h3 className="mt-6 font-sans text-lg font-semibold tracking-normal">{b.title}</h3>
              <p className="body-muted mt-3 text-sm">{b.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section labelledBy="approach-title" tone="deep">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Reveal className="lg:col-span-6">
            <Frame image={images.drawing} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 45vw, 100vw" />
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <Label index="02">How we work</Label>
              <h2 id="approach-title" className="mt-6 text-4xl leading-[1.05] sm:text-5xl">Thoughtfully designed. Precisely executed.</h2>
            </Reveal>
            <dl className="mt-10 border-t border-charcoal/15">
              {principles.map((p) => (
                <Reveal key={p.title} className="border-b border-charcoal/15 py-6">
                  <dt className="font-semibold">{p.title}</dt>
                  <dd className="body-muted mt-2 text-[0.95rem]">{p.description}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Process steps={steps} />
      <WhyOmvara points={why} />

      <Section labelledBy="team-title">
        <SectionHeader
          id="team-title"
          index="06"
          label="People"
          title="The team behind the work."
          description="Architects, interior designers, project managers and site engineers working as one team."
        />
        {team.length > 0 ? (
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <Reveal as="li" key={m.name}>
                {m.photo && <Frame image={m.photo} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" />}
                <h3 className="mt-5 font-sans text-lg font-semibold tracking-normal">{m.name}</h3>
                <p className="body-muted text-sm">{m.role}</p>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal className="border-y border-charcoal/15 py-10">
            <p className="body-muted max-w-xl">
              Team profiles will be introduced here soon. In the meantime, send us your project details and the relevant team members will be in touch.
            </p>
          </Reveal>
        )}
      </Section>

      <CtaBand title="Let's talk about what you want to build." />
    </>
  );
}
