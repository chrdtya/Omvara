import type { Project } from "@/types";
import { Section } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectSequence } from "@/components/projects/ProjectSequence";

export function SelectedProjects({ projects }: { projects: Project[] }) {
  return (
    <Section labelledBy="projects-title" tone="deep">
      <SectionHeader
        id="projects-title"
        index="03"
        label="Selected Projects"
        title="Work that lives well, long after handover."
        description="A selection of residential, commercial and hospitality concepts. Projects shown are illustrative demonstrations of our approach, not completed client commissions."
      />
      <ProjectSequence projects={projects} />
      <div className="mt-24 flex justify-center sm:mt-32">
        <ButtonLink href="/projects" size="lg" variant="outline">View All Projects</ButtonLink>
      </div>
    </Section>
  );
}
