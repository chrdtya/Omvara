import { siteConfig } from "@/config/site";
import { Section } from "@/components/ui/Container";
import { Label } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";

/** Headline + (optional) contact details on the left, inquiry form on the right. */
export function ContactSection({ index = "08", headingLevel = "h2" }: { index?: string; headingLevel?: "h1" | "h2" }) {
  const { email, phone, address, hours } = siteConfig.contact;
  const details = [
    email && { k: "Email", v: <a href={`mailto:${email}`} className="link-underline">{email}</a> },
    phone && { k: "Phone", v: <a href={`tel:${phone.replace(/\s/g, "")}`} className="link-underline">{phone}</a> },
    address && { k: "Studio", v: address },
    hours && { k: "Hours", v: hours },
  ].filter(Boolean) as { k: string; v: React.ReactNode }[];
  const Heading = headingLevel;

  return (
    <Section labelledBy="contact-title" id="inquiry" className={headingLevel === "h1" ? "pt-36 sm:pt-44 lg:pt-44" : undefined}>
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <Label index={index}>Project Inquiry</Label>
          <Heading id="contact-title" className="mt-6 font-serif text-5xl font-light leading-[1.02] sm:text-6xl lg:text-7xl">
            Let&rsquo;s Build Something Meaningful.
          </Heading>
          <p className="lead mt-8 max-w-md">
            Tell us about your project. Our team will help you explore the right approach, from initial ideas to practical execution.
          </p>
          {details.length > 0 && (
            <dl className="mt-12 space-y-5 border-t border-charcoal/15 pt-8">
              {details.map((d) => (
                <div key={d.k} className="grid grid-cols-[6rem_1fr] gap-4 text-sm">
                  <dt className="label pt-0.5">{d.k}</dt>
                  <dd>{d.v}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:pt-4">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
