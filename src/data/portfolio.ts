import type { Project } from "@/types";
import { images } from "./images";

/**
 * DEMONSTRATION DATA.
 * These projects are illustrative concepts used to present the website layout.
 * They are not real OMVARA commissions and the photos are stock imagery.
 * Replace with real projects before launch.
 */
export const projects: Project[] = [
  {
    slug: "rumah-tropis-senayan",
    title: "Rumah Tropis Senayan",
    category: "Residential",
    location: "Senayan, Jakarta",
    year: 2025,
    summary: "A family house organised around a long pool, with deep timber eaves that shade the interiors from the tropical sun.",
    cover: images.tropicalPoolHouse,
    gallery: [images.poolTerrace, images.glassStair, images.warmLiving],
    scope: ["Architecture", "Construction", "Interior Design"],
    challenge:
      "A narrow urban plot with strong western sun and a brief for open living spaces that still feel private from the street.",
    approach:
      "The house turns its back to the street and opens inward to a courtyard pool. Generous overhangs and timber screens cut glare and heat, while cross-ventilation reduces reliance on air conditioning.",
    outcome:
      "Living areas that stay bright yet cool through the day, with every main room connected to water and greenery.",
    materials: ["Teak timber", "Off-white render", "Terrazzo", "Clear glazing"],
  },
  {
    slug: "the-grove-residence",
    title: "The Grove Residence",
    category: "Residential",
    location: "Bintaro, South Tangerang",
    year: 2024,
    summary: "A dark-clad home placed carefully around an existing mature tree, so the garden becomes the centre of daily life.",
    cover: images.treeHouse,
    gallery: [images.timberFacade, images.livingStair, images.livingTimberWall],
    scope: ["Architecture", "Construction"],
    challenge: "Keeping a large existing tree healthy while fitting a four-bedroom programme onto the site.",
    approach:
      "Foundations were positioned to avoid the root zone, and the plan wraps around the canopy. Double-height spaces pull light deep into the house.",
    outcome: "A home that feels settled into its landscape, with the tree visible from almost every room.",
    materials: ["Charred timber cladding", "Exposed concrete", "Oak flooring"],
  },
  {
    slug: "atelier-office-jakarta",
    title: "Atelier Office Jakarta",
    category: "Commercial",
    location: "Kuningan, Jakarta",
    year: 2025,
    summary: "A workplace fit-out that trades corporate partitions for raw concrete, daylight and flexible studio tables.",
    cover: images.officeGlass,
    gallery: [images.officeCorridor, images.whiteArchitecture],
    scope: ["Interior Design", "Commercial Fit-out"],
    challenge: "A deep floor plate with limited daylight and a team that needed both focus areas and open collaboration.",
    approach:
      "Ceilings were stripped back to expose the slab, raising perceived height. Enclosed rooms sit at the core so the perimeter stays open to light.",
    outcome: "A calm, adaptable workplace with daylight reaching every desk.",
    materials: ["Exposed concrete", "Black steel", "Smoked oak joinery"],
  },
  {
    slug: "nara-coffee-house",
    title: "Nara Coffee House",
    category: "Hospitality",
    location: "Kemang, Jakarta",
    year: 2024,
    summary: "A neighbourhood café layered with plants, timber and warm light, designed for long mornings and quick takeaways alike.",
    cover: images.cafeInterior,
    gallery: [images.dining, images.kitchen],
    scope: ["Interior Design", "Construction"],
    challenge: "Combining a fast takeaway counter with a slower, relaxed dine-in atmosphere in one compact room.",
    approach:
      "The bar was pulled forward to the entrance for quick service, while seating zones step back into softer, greener corners.",
    outcome: "Two distinct experiences that share one warm, coherent interior.",
    materials: ["Reclaimed timber", "Handmade tiles", "Brass", "Rattan"],
  },
  {
    slug: "kalyana-villa",
    title: "Kalyana Villa",
    category: "Hospitality",
    location: "Ubud, Bali",
    year: 2023,
    summary: "A boutique villa retreat where pavilions sit lightly on the landscape around a shared pool.",
    cover: images.resortPool,
    gallery: [images.resortDeck, images.hotelNight, images.bathroom],
    scope: ["Architecture", "Construction", "Interior Design"],
    challenge: "Building on a sloping, heavily planted site while keeping views and minimising earthworks.",
    approach:
      "Separate pavilions follow the contours instead of one large building, each raised on a light structure with deep thatched-style roofs.",
    outcome: "A retreat that feels part of its setting, with privacy for each guest and a shared heart around the pool.",
    materials: ["Local stone", "Bangkirai timber", "Alang-alang roofing", "Lime plaster"],
  },
  {
    slug: "urban-living-apartment",
    title: "Urban Living Apartment",
    category: "Interior",
    location: "Setiabudi, Jakarta",
    year: 2025,
    summary: "A compact city apartment reworked with quiet materials and hidden storage to feel twice its size.",
    cover: images.bedroom,
    gallery: [images.livingTimberWall, images.bathroom, images.kitchen],
    scope: ["Interior Design", "Renovation"],
    challenge: "A small, compartmentalised layout with poor storage and little natural light.",
    approach:
      "Non-structural walls were removed to open the plan, and full-height joinery conceals storage behind a calm, continuous surface.",
    outcome: "An open, light-filled apartment where everything has a place.",
    materials: ["Oak veneer", "Microcement", "Linen", "Matte black fittings"],
  },
];
