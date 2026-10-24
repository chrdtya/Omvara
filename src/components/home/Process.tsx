import type { ProcessStep } from "@/types";
import { Section } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

/** Horizontal timeline on desktop, vertical on mobile. */
export function Process({ steps }: { steps: ProcessStep[] }) {
  return (
    <Section labelledBy="process-title">
      <SectionHeader
        id="process-title"
        index="04"
        label="Our Process"
        title="Four clear stages, one accountable team."
        description="A structured path from first conversation to the day you receive the keys — so you always know where your project stands and what comes next."
      />
      <ol className="relative grid gap-0 lg:grid-cols-4 lg:gap-8">
        {/* horizontal line (desktop) */}
        <span aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-charcoal/20 lg:block" />
        {steps.map((s, i) => (
          <Reveal
            as="li"
            key={s.number}
            delay={i * 0.08}
            className="relative grid grid-cols-[1.75rem_1fr] gap-x-5 pb-12 last:pb-0 lg:block lg:pb-0"
          >
            {/* vertical line (mobile) */}
            <span aria-hidden className="absolute bottom-0 left-[7px] top-4 w-px bg-charcoal/20 last:hidden lg:hidden" />
            <span aria-hidden className="relative z-10 mt-0.5 block size-[15px] border border-forest bg-ivory lg:mt-0">
              <span className="absolute inset-[3px] bg-forest" />
            </span>
            <div className="lg:mt-10">
              <p className="font-serif text-5xl font-light text-stone-dark lg:text-6xl">{s.number}</p>
              <h3 className="mt-4 font-sans text-lg font-semibold tracking-normal">{s.title}</h3>
              <p className="body-muted mt-3 max-w-xs text-[0.95rem]">{s.description}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
