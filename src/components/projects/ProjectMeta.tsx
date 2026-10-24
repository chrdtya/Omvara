import type { Project } from "@/types";
import { cn } from "@/lib/utils";

/** Category · Location · Year as a compact definition list. */
export function ProjectMeta({ project, className, light }: { project: Project; className?: string; light?: boolean }) {
  const rows = [
    ["Category", project.category],
    ["Location", project.location],
    ["Year", String(project.year)],
  ];
  return (
    <dl className={cn("grid grid-cols-3 gap-4 text-sm", className)}>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className={cn("label", light && "text-ivory/50")}>{k}</dt>
          <dd className="mt-1.5">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
