import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getNextProject, getProjectBySlug, getProjects } from "@/services/portfolio";
import { Container, Section } from "@/components/ui/Container";
import { Label } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/SmartImage";
import { ProjectMeta } from "@/components/projects/ProjectMeta";
import { CtaBand } from "@/components/home/CtaBand";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProjectBySlug((await params).slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.title} — ${p.category}`,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, images: [p.cover.src] },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const [p, next] = await Promise.all([getProjectBySlug(slug), getNextProject(slug)]);
  if (!p) notFound();

  const [g1, g2, g3] = p.gallery;
  const story = [
    { label: "The challenge", text: p.challenge },
    { label: "Design approach", text: p.approach },
    { label: "The result", text: p.outcome },
  ];

  return (
    <>
      <article>
        <header className="pb-12 pt-32 sm:pt-40">
          <Container>
            <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-charcoal-muted hover:text-charcoal">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden /> All projects
            </Link>
            <Reveal className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
              <div className="lg:col-span-7">
                <Label>{p.category}</Label>
                <h1 className="mt-6 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{p.title}</h1>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="body-muted">{p.summary}</p>
                <ProjectMeta project={p} className="mt-6 border-t border-charcoal/15 pt-5" />
              </div>
            </Reveal>
          </Container>
        </header>

        <div className="mx-auto max-w-site sm:px-8 lg:px-12">
          <Reveal>
            <Frame image={p.cover} ratio="aspect-[4/3] sm:aspect-[16/9]" sizes="(min-width: 1376px) 1280px, 100vw" priority />
          </Reveal>
          <p className="px-5 pt-3 text-xs text-charcoal-muted sm:px-0">
            Demonstration project — illustrative concept with stock photography.
          </p>
        </div>

        <Section labelledBy="summary-title">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <h2 id="summary-title" className="label">Project summary</h2>
              <dl className="mt-6 border-t border-charcoal/15 text-sm">
                {[
                  ["Scope", p.scope.join(", ")],
                  ["Location", p.location],
                  ["Year", String(p.year)],
                  ["Materials", p.materials.join(", ")],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-charcoal/15 py-4">
                    <dt className="text-charcoal-muted">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <div className="space-y-14 lg:col-span-7 lg:col-start-6">
              {story.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.05}>
                  <h2 className="label">0{i + 1} — {s.label}</h2>
                  <p className="mt-5 font-serif text-2xl font-light leading-snug sm:text-[1.9rem]">{s.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        {p.gallery.length > 0 && (
          <section aria-label="Project gallery" className="pb-20 sm:pb-28 lg:pb-36">
            <Container>
              <div className="grid gap-4 sm:grid-cols-12 sm:gap-6">
                {g1 && (
                  <Reveal className="sm:col-span-12">
                    <Frame image={g1} ratio="aspect-[4/3] sm:aspect-[2/1]" sizes="(min-width: 1376px) 1280px, 100vw" />
                  </Reveal>
                )}
                {g2 && (
                  <Reveal className={g3 ? "sm:col-span-7" : "sm:col-span-12"}>
                    <Frame image={g2} ratio="aspect-[4/3]" sizes="(min-width: 640px) 58vw, 100vw" />
                  </Reveal>
                )}
                {g3 && (
                  <Reveal delay={0.1} className="sm:col-span-5 sm:mt-24">
                    <Frame image={g3} ratio="aspect-[4/5]" sizes="(min-width: 640px) 40vw, 100vw" />
                  </Reveal>
                )}
              </div>
            </Container>
          </section>
        )}
      </article>

      <nav aria-label="Next project" className="border-t border-charcoal/15">
        <Link href={`/projects/${next.slug}`} className="group block">
          <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-6">
              <p className="label">Next project</p>
              <p className="mt-4 flex items-center gap-4 font-serif text-4xl font-light transition-colors group-hover:text-forest sm:text-6xl">
                {next.title}
                <ArrowRight className="size-8 shrink-0 transition-transform duration-300 group-hover:translate-x-2" aria-hidden />
              </p>
              <p className="body-muted mt-3">{next.category} · {next.location}</p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <Frame image={next.cover} ratio="aspect-[16/9]" sizes="(min-width: 1024px) 40vw, 100vw" zoom />
            </div>
          </Container>
        </Link>
      </nav>

      <CtaBand title="Have a similar project in mind?" />
    </>
  );
}
