import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/services/services";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/SmartImage";
import { TextLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/home/CtaBand";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description: "Architecture & planning, construction, interior design, commercial spaces and renovation — delivered by one integrated OMVARA team.",
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHeader
        label="Services"
        title="One practice. Every stage of building."
        description="Choose a single discipline or the full design & build journey. Either way, you work with one coordinated team."
      />
      <Container className="py-20 sm:py-28">
        <div className="space-y-24 sm:space-y-32">
          {services.map((s, i) => (
            <Reveal as="article" key={s.slug} className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
              <Link
                href={`/services/${s.slug}`}
                tabIndex={-1}
                aria-hidden
                className={cn("group block lg:col-span-6", i % 2 === 1 && "lg:order-2 lg:col-start-7")}
              >
                <Frame image={s.image} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" zoom />
              </Link>
              <div className={cn("lg:col-span-5", i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
                <p className="font-serif text-6xl font-light text-stone-dark">{s.number}</p>
                <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
                  <Link href={`/services/${s.slug}`} className="transition-colors hover:text-forest">{s.title}</Link>
                </h2>
                <p className="body-muted mt-5">{s.short}</p>
                <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-charcoal/15 pt-6 text-sm">
                  {s.scope.slice(0, 4).map((x) => <li key={x}>{x}</li>)}
                </ul>
                <TextLink href={`/services/${s.slug}`} className="mt-8" ariaLabel={`Learn more about ${s.title}`}>Learn more</TextLink>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
      <CtaBand />
    </>
  );
}
