import { getFeaturedProjects } from "@/services/portfolio";
import { getServices } from "@/services/services";
import { getPosts } from "@/services/blog";
import { getPrinciples, getProcessSteps, getWhyPoints } from "@/services/company";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { ServicesIndex } from "@/components/home/ServicesIndex";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { Process } from "@/components/home/Process";
import { WhyOmvara } from "@/components/home/WhyOmvara";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { InsightsPreview } from "@/components/home/InsightsPreview";
import { ContactSection } from "@/components/contact/ContactSection";
import { Section } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default async function HomePage() {
  const [principles, services, projects, steps, why, posts] = await Promise.all([
    getPrinciples(),
    getServices(),
    getFeaturedProjects(6),
    getProcessSteps(),
    getWhyPoints(),
    getPosts(),
  ]);

  return (
    <>
      <Hero />
      <Intro principles={principles} />
      <Section labelledBy="services-title" className="pt-0 sm:pt-0 lg:pt-0">
        <SectionHeader
          id="services-title"
          index="02"
          label="Services"
          title="Five disciplines, one integrated practice."
          description="Engage us for a single discipline or the complete journey — design, build and interiors delivered by one coordinated team."
        />
        <ServicesIndex services={services} />
      </Section>
      <SelectedProjects projects={projects} />
      <Process steps={steps} />
      <WhyOmvara points={why} />
      <AboutTeaser />
      <InsightsPreview posts={posts.slice(0, 4)} />
      <ContactSection />
    </>
  );
}
