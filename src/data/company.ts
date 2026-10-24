import type { Principle, ProcessStep, TeamMember } from "@/types";

export const principles: Principle[] = [
  { title: "Design approach", description: "We start from site, climate and how people will use the space — form follows from there, never the other way round." },
  { title: "Workmanship standards", description: "Clear specifications, checked junctions and supervised trades, so the built result matches the drawings." },
  { title: "Client collaboration", description: "You see options, costs and trade-offs at every stage, and decisions are made together." },
  { title: "Commitment to quality", description: "We choose materials and details for how they will look in ten years, not just on handover day." },
];

export const processSteps: ProcessStep[] = [
  { number: "01", title: "Discovery", description: "Understanding your needs, preferences, goals, budget and the character of the project." },
  { number: "02", title: "Concept & Design", description: "Developing the concept, spatial planning, design visualisation and technical solutions." },
  { number: "03", title: "Development & Construction", description: "Bringing the design to life through technical coordination, material procurement and construction." },
  { number: "04", title: "Final Handover", description: "Final inspection, completion of works and handover to you — with documentation for the years ahead." },
];

export const whyPoints: Principle[] = [
  { title: "Integrated Design & Build", description: "One team from first sketch to final key. Designers and builders sit at the same table, so ideas are tested for cost and buildability early." },
  { title: "Detail-Oriented Execution", description: "Junctions, alignments and finishes are drawn, checked and supervised — the small things that decide whether a space feels right." },
  { title: "Transparent Project Communication", description: "Regular progress updates, clear documentation and a single point of contact who knows your project." },
  { title: "Long-Term Quality Commitment", description: "We specify for durability and stay available after handover, because a building should keep its value." },
];

/**
 * Team profiles. Left empty on purpose — add real people only.
 * When filled, the About page renders them automatically.
 */
export const team: TeamMember[] = [];
