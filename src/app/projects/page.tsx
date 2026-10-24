import type { Metadata } from "next";
import { getProjects } from "@/services/portfolio";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ProjectsIndex } from "@/components/projects/ProjectsIndex";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Projects",
  description: "Residential, commercial, hospitality and interior projects presented as illustrative concepts of OMVARA's design and build approach.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHeader
        label="Projects"
        title="Selected work."
        description="Illustrative concepts showing how we approach homes, workplaces and hospitality spaces. These are demonstration projects, not completed client commissions."
      />
      <Container className="py-16 sm:py-20 lg:py-24">
        <ProjectsIndex projects={projects} />
      </Container>
      <CtaBand title="Imagine your project here." />
    </>
  );
}
