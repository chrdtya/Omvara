import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-site px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}

export function Section({
  className,
  children,
  id,
  labelledBy,
  tone = "ivory",
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
  labelledBy?: string;
  tone?: "ivory" | "deep" | "forest" | "charcoal";
}) {
  const tones = {
    ivory: "bg-ivory",
    deep: "bg-ivory-deep",
    forest: "bg-forest text-ivory",
    charcoal: "bg-charcoal text-ivory",
  };
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-20 sm:py-28 lg:py-36", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}
