import type { Service } from "@/types";
import { images } from "./images";

export const services: Service[] = [
  {
    slug: "architecture-planning",
    number: "01",
    title: "Architecture & Planning",
    short: "Architectural planning, concept development, spatial planning and building design development.",
    description:
      "Every building starts with a clear idea. We study the site, the climate and how you intend to live or work, then shape a concept that resolves function, light and proportion before a single wall is drawn. From there we develop the design into coordinated drawings ready for permits and construction.",
    image: images.drawing,
    scope: ["Site and feasibility study", "Concept design", "Spatial planning", "Design development", "Permit drawings", "Construction documentation"],
    suitedFor: ["Private residences", "Villas", "Commercial buildings", "Developer projects"],
  },
  {
    slug: "construction-build",
    number: "02",
    title: "Construction & Build",
    short: "Construction delivery focused on workmanship, project coordination and accurate execution.",
    description:
      "Good design only matters if it is built well. Our construction team translates drawings into structure with careful sequencing, material control and on-site supervision — keeping the design intent intact while managing schedule, cost and quality.",
    image: images.siteWork,
    scope: ["Construction planning & scheduling", "Structural and civil works", "Material procurement", "Site supervision", "Quality control", "MEP coordination"],
    suitedFor: ["New builds", "Design & build projects", "Commercial fit-outs"],
  },
  {
    slug: "interior-design",
    number: "03",
    title: "Interior Design",
    short: "Interiors that consider function, materials, lighting and the character of the people who use them.",
    description:
      "Interiors are where architecture is felt most closely. We design rooms around daily rituals — how light falls in the morning, where you set down your keys, which surfaces you touch — and specify materials, joinery and lighting that age gracefully.",
    image: images.warmLiving,
    scope: ["Space planning", "Material & finish palette", "Custom joinery", "Lighting design", "Furniture curation", "Styling & handover"],
    suitedFor: ["Homes & apartments", "Offices", "Hotels & restaurants"],
  },
  {
    slug: "commercial-spaces",
    number: "04",
    title: "Commercial Spaces",
    short: "Design and delivery of offices, restaurants, retail and hospitality spaces.",
    description:
      "Commercial spaces must work hard: support operations, express a brand and welcome people. We plan circulation, back-of-house and guest experience together, and deliver fit-outs on programmes that respect your opening date.",
    image: images.officeGlass,
    scope: ["Brand-aligned spatial concepts", "Operational planning", "Fit-out design", "Hospitality & F&B layouts", "Retail planning", "Phased delivery"],
    suitedFor: ["Offices", "Restaurants & cafés", "Retail", "Hotels & resorts"],
  },
  {
    slug: "renovation-restoration",
    number: "05",
    title: "Renovation & Restoration",
    short: "Renovating and upgrading buildings to suit new needs, functions and architectural character.",
    description:
      "Existing buildings carry value worth keeping. We assess structure and condition, then renovate with care — improving comfort, performance and layout while respecting the character that made the building worth saving.",
    image: images.timberFacade,
    scope: ["Condition assessment", "Structural review", "Layout reconfiguration", "Facade upgrades", "Interior renewal", "Heritage-sensitive detailing"],
    suitedFor: ["Family homes", "Older commercial buildings", "Change-of-use projects"],
  },
];
