import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getServiceBySlug, getServices } from "@/services/services";
import { getProcessSteps } from "@/services/company";
import { Container, Section } from "@/components/ui/Container";
import { Label } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/SmartImage";
import { Process } from "@/components/home/Process";
import { CtaBand } from "@/components/home/CtaBand";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getServiceBySlug((await params).slug);
  if (!s) return { title: "Service not found" };
  return { title: s.title, description: s.short, openGraph: { title: s.title, description: s.short, images: [s.image.src] } };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const [s, all, steps] = await Promise.all([getServiceBySlug(slug), getServices(), getProcessSteps()]);
  if (!s) notFound();
  const others = all.filter((x) => x.slug !== s.slug);

  return (
    <>
      <section className="pb-14 pt-32 sm:pt-40">
        <Container>
          <Link href="/services" className="group inline-flex items-center gap-2 text-sm text-charcoal-muted hover:text-charcoal">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden /> All services
          </Link>
          <Reveal className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Label index={s.number}>Service</Label>
              <h1 className="mt-6 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{s.title}</h1>
            </div>
            <p className="body-muted lg:col-span-4">{s.short}</p>
          </Reveal>
        </Container>
      </section>

      <Container>
        <Reveal>
          <Frame image={s.image} ratio="aspect-[4/3] sm:aspect-[21/9]" sizes="(min-width: 1376px) 1280px, 100vw" priority />
        </Reveal>
      </Container>

      <Section labelledBy="overview-title">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <h2 id="overview-title" className="label">Overview</h2>
            <p className="mt-6 font-serif text-2xl font-light leading-snug sm:text-3xl">{s.description}</p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-12 lg:col-span-4 lg:col-start-9">
            <div>
              <h2 className="label">Scope of work</h2>
              <ul className="mt-5 border-t border-charcoal/15">
                {s.scope.map((x) => <li key={x} className="border-b border-charcoal/15 py-3">{x}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="label">Suited for</h2>
              <p className="mt-4 text-charcoal-soft">{s.suitedFor.join(" · ")}</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Process steps={steps} />

      <Section labelledBy="other-services" tone="deep">
        <h2 id="other-services" className="label">Other services</h2>
        <ul className="mt-6 border-t border-charcoal/15">
          {others.map((o) => (
            <li key={o.slug} className="border-b border-charcoal/15">
              <Link href={`/services/${o.slug}`} className="group flex items-baseline gap-6 py-6">
                <span className="font-serif text-charcoal-muted">{o.number}</span>
                <span className="font-serif text-2xl font-light transition-colors group-hover:text-forest sm:text-3xl">{o.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand title={`Planning a project that needs ${s.title.toLowerCase()}?`} />
    </>
  );
}
