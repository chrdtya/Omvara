import Link from "next/link";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/SmartImage";
import { TextLink } from "@/components/ui/Button";
import { ProjectMeta } from "./ProjectMeta";

type Layout = "wide" | "split-left" | "split-right" | "portrait" | "landscape";

/**
 * One portfolio entry. The `layout` prop gives each entry a different composition
 * so the portfolio reads like an editorial spread instead of a uniform card grid.
 */
export function ProjectFeature({ project, layout, index, priority }: { project: Project; layout: Layout; index: number; priority?: boolean }) {
  const href = `/projects/${project.slug}`;
  const num = String(index + 1).padStart(2, "0");

  const Title = ({ size = "lg" }: { size?: "lg" | "md" }) => (
    <h3 className={cn("font-serif font-light leading-[1.05]", size === "lg" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl")}>
      <Link href={href} className="transition-colors hover:text-forest">{project.title}</Link>
    </h3>
  );

  const ImageLink = ({ ratio, sizes }: { ratio: string; sizes: string }) => (
    <Link href={href} className="group block" tabIndex={-1} aria-hidden>
      <Frame image={project.cover} ratio={ratio} sizes={sizes} zoom priority={priority} />
    </Link>
  );

  if (layout === "wide") {
    return (
      <Reveal as="article">
        <ImageLink ratio="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2.2/1]" sizes="(min-width: 1376px) 1280px, 100vw" />
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="label">{num} / {project.category}</p>
            <div className="mt-3"><Title /></div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="body-muted">{project.summary}</p>
            <ProjectMeta project={project} className="mt-6 border-t border-charcoal/15 pt-5" />
            <TextLink href={href} className="mt-6" ariaLabel={`View project: ${project.title}`}>View Project</TextLink>
          </div>
        </div>
      </Reveal>
    );
  }

  if (layout === "split-left" || layout === "split-right") {
    const imageFirst = layout === "split-left";
    return (
      <Reveal as="article" className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className={cn("lg:col-span-7", !imageFirst && "lg:order-2 lg:col-start-6")}>
          <ImageLink ratio="aspect-[4/3] lg:aspect-[3/2]" sizes="(min-width: 1024px) 58vw, 100vw" />
        </div>
        <div className={cn("lg:col-span-4", imageFirst ? "lg:col-start-9" : "lg:order-1 lg:col-start-1")}>
          <p className="label">{num} / {project.category}</p>
          <div className="mt-3"><Title /></div>
          <p className="body-muted mt-5">{project.summary}</p>
          <ProjectMeta project={project} className="mt-6 border-t border-charcoal/15 pt-5" />
          <TextLink href={href} className="mt-6" ariaLabel={`View project: ${project.title}`}>View Project</TextLink>
        </div>
      </Reveal>
    );
  }

  // portrait / landscape: used side by side in a pair
  const portrait = layout === "portrait";
  return (
    <Reveal as="article">
      <ImageLink ratio={portrait ? "aspect-[4/5]" : "aspect-[4/3]"} sizes="(min-width: 1024px) 45vw, 100vw" />
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="label">{num} / {project.category}</p>
          <div className="mt-3"><Title size="md" /></div>
        </div>
        <p className="shrink-0 pt-1 text-right text-sm text-charcoal-muted">
          {project.location}<br />{project.year}
        </p>
      </div>
      <p className="body-muted mt-4 max-w-md">{project.summary}</p>
      <TextLink href={href} className="mt-5" ariaLabel={`View project: ${project.title}`}>View Project</TextLink>
    </Reveal>
  );
}
