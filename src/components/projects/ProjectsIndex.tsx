"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { ProjectSequence } from "./ProjectSequence";

/** Category filter + editorial sequence for the /projects page. */
export function ProjectsIndex({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const [active, setActive] = useState("All");
  const list = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="-mx-5 mb-16 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map((c) => {
          const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={cn(
                "h-11 shrink-0 border px-5 text-[0.8rem] font-medium tracking-wide transition-colors",
                active === c ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/20 hover:border-charcoal",
              )}
            >
              {c} <span className="ml-1 opacity-50">{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} projects shown</p>
      <ProjectSequence key={active} projects={list} />
    </>
  );
}
