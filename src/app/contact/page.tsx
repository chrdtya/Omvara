import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { getProcessSteps } from "@/services/company";
import { Process } from "@/components/home/Process";

export const metadata: Metadata = {
  title: "Contact — Discuss Your Project",
  description: "Tell OMVARA about your architecture, construction or interior design project. Our team will help you explore the right approach.",
};

export default async function ContactPage() {
  const steps = await getProcessSteps();
  return (
    <>
      <ContactSection index="01" headingLevel="h1" />
      <div className="border-t border-charcoal/10">
        <Process steps={steps} />
      </div>
    </>
  );
}
