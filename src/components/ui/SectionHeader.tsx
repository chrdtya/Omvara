import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Editorial label with a short rule: "01 — Services" */
export function Label({ index, children, className, light }: { index?: string; children: React.ReactNode; className?: string; light?: boolean }) {
  return (
    <p className={cn("label flex items-center gap-3", light && "text-ivory/60", className)}>
      {index && <span>{index}</span>}
      <span aria-hidden className={cn("h-px w-8", light ? "bg-ivory/40" : "bg-charcoal/30")} />
      <span>{children}</span>
    </p>
  );
}

export function SectionHeader({
  id,
  index,
  label,
  title,
  description,
  light,
  className,
  aside,
}: {
  id?: string;
  index?: string;
  label: string;
  title: string;
  description?: string;
  light?: boolean;
  className?: string;
  aside?: React.ReactNode;
}) {
  return (
    <Reveal className={cn("mb-14 grid gap-8 sm:mb-20 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-7">
        <Label index={index} light={light}>{label}</Label>
        <h2 id={id} className="mt-6 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </div>
      {(description || aside) && (
        <div className="lg:col-span-4 lg:col-start-9">
          {description && <p className={cn("leading-relaxed", light ? "text-ivory/70" : "text-charcoal-muted")}>{description}</p>}
          {aside}
        </div>
      )}
    </Reveal>
  );
}
