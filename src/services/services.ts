import type { Service } from "@/types";
import { services } from "@/data/services";
import { mock } from "./_client";

// TODO backend: GET /services
export async function getServices(): Promise<Service[]> {
  return mock(services);
}

// TODO backend: GET /services/:slug
export async function getServiceBySlug(slug: string): Promise<Service | null> {
  return mock(services.find((s) => s.slug === slug) ?? null);
}
