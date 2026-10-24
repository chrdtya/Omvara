import type { Project } from "@/types";
import { ProjectFeature } from "./ProjectFeature";

/**
 * Lays out any number of projects in a repeating editorial rhythm:
 * wide → offset pair → split → split (mirrored) → …
 */
export function ProjectSequence({ projects, startIndex = 0 }: { projects: Project[]; startIndex?: number }) {
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let step = 0;

  while (i < projects.length) {
    const pattern = step % 4;
    const idx = startIndex + i;

    if (pattern === 1 && i + 1 < projects.length) {
      blocks.push(
        <div key={projects[i].slug} className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ProjectFeature project={projects[i]} layout="portrait" index={idx} />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:mt-48">
            <ProjectFeature project={projects[i + 1]} layout="landscape" index={idx + 1} />
          </div>
        </div>,
      );
      i += 2;
    } else {
      const layout = pattern === 0 ? "wide" : pattern === 2 ? "split-left" : "split-right";
      blocks.push(<ProjectFeature key={projects[i].slug} project={projects[i]} layout={layout} index={idx} />);
      i += 1;
    }
    step += 1;
  }

  return <div className="space-y-24 sm:space-y-32 lg:space-y-40">{blocks}</div>;
}
