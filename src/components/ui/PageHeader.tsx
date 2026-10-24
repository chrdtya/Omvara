import { Container } from "./Container";
import { Label } from "./SectionHeader";
import { Reveal } from "./Reveal";

/** Header for inner pages: label, large serif title, short intro. */
export function PageHeader({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-charcoal/10 pb-14 pt-36 sm:pb-20 sm:pt-44">
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Label>{label}</Label>
            <h1 className="mt-6 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
          </div>
          {description && <p className="body-muted lg:col-span-4">{description}</p>}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
