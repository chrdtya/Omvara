"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/types";
import { cn } from "@/lib/utils";
import { SmartImage } from "@/components/ui/SmartImage";

/**
 * Numbered editorial list. On desktop, a sticky image panel swaps
 * to match the hovered / focused service. On mobile, each row shows its own image.
 */
export function ServicesIndex({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <div className="relative hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-stone-light">
          {services.map((s, i) => (
            <div
              key={s.slug}
              aria-hidden={i !== active}
              className={cn("absolute inset-0 transition-opacity duration-700", i === active ? "opacity-100" : "opacity-0")}
            >
              <SmartImage src={s.image.src} alt={s.image.alt} fill sizes="40vw" loading="lazy" />
            </div>
          ))}
          <span className="absolute bottom-4 left-4 bg-ivory px-3 py-1.5 text-xs font-medium">
            {services[active].number} — {services[active].title}
          </span>
        </div>
      </div>

      <ol className="border-t border-charcoal/15 lg:col-span-7">
        {services.map((s, i) => (
          <li key={s.slug} className="border-b border-charcoal/15">
            <Link
              href={`/services/${s.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[3rem_1fr_auto] items-start gap-x-4 py-8 sm:grid-cols-[4.5rem_1fr_auto] sm:py-10"
            >
              <span className={cn("pt-2 font-serif text-lg transition-colors", i === active ? "text-forest" : "text-charcoal-muted")}>
                {s.number}
              </span>
              <span>
                <span className="block font-serif text-3xl font-light leading-tight transition-colors group-hover:text-forest sm:text-4xl">
                  {s.title}
                </span>
                <span className="body-muted mt-3 block max-w-lg text-[0.95rem]">{s.short}</span>
                <span className="relative mt-6 block aspect-[16/10] overflow-hidden bg-stone-light lg:hidden">
                  <SmartImage src={s.image.src} alt={s.image.alt} fill sizes="90vw" loading="lazy" />
                </span>
              </span>
              <span className="mt-2 grid size-11 place-items-center border border-charcoal/20 transition-colors duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-ivory">
                <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only">View {s.title}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
