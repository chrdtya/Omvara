"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { budgetRanges, contactSchema, projectTypes, type ContactFormValues } from "@/lib/schemas";
import { submitInquiry } from "@/services/contact";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const fieldBase =
  "w-full appearance-none rounded-none border-0 border-b bg-transparent px-0 py-3 text-base text-charcoal transition-colors placeholder:text-charcoal/35 focus:border-forest focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0";

function Field({ id, label, error, children, className }: { id: string; label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label block">{label}</label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema), mode: "onTouched" });

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const res = await submitInquiry(values);
      if (res.success) {
        toast.success("Inquiry received", { description: res.message });
        reset();
        setSent(true);
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const a11y = (name: keyof ContactFormValues) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    "aria-required": true,
    className: cn(fieldBase, errors[name] ? "border-red-700" : "border-charcoal/25"),
  });

  if (sent) {
    return (
      <div role="status" className="border border-charcoal/15 bg-ivory p-8 sm:p-12">
        <p className="label text-forest">Inquiry received</p>
        <p className="mt-4 font-serif text-3xl font-light leading-tight">Thank you for telling us about your project.</p>
        <p className="body-muted mt-4">Our team will review the details and get back to you to discuss the next steps.</p>
        <Button variant="outline" className="mt-8" onClick={() => setSent(false)}>Send another inquiry</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-x-8 gap-y-9 sm:grid-cols-2" aria-label="Project inquiry form">
      <Field id="name" label="Name" error={errors.name?.message}>
        <input id="name" autoComplete="name" placeholder="Your full name" {...register("name")} {...a11y("name")} />
      </Field>
      <Field id="email" label="Email" error={errors.email?.message}>
        <input id="email" type="email" autoComplete="email" placeholder="you@company.com" {...register("email")} {...a11y("email")} />
      </Field>
      <Field id="phone" label="Phone number" error={errors.phone?.message}>
        <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+62 812 3456 7890" {...register("phone")} {...a11y("phone")} />
      </Field>
      <Field id="projectType" label="Project type" error={errors.projectType?.message}>
        <select id="projectType" defaultValue="" {...register("projectType")} {...a11y("projectType")}>
          <option value="" disabled>Select a project type</option>
          {projectTypes.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </Field>
      <Field id="location" label="Project location" error={errors.location?.message}>
        <input id="location" autoComplete="address-level2" placeholder="City or area" {...register("location")} {...a11y("location")} />
      </Field>
      <Field id="budget" label="Estimated budget" error={errors.budget?.message}>
        <select id="budget" defaultValue="" {...register("budget")} {...a11y("budget")}>
          <option value="" disabled>Select a range</option>
          {budgetRanges.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </Field>
      <Field id="message" label="Tell us about your needs" error={errors.message?.message} className="sm:col-span-2">
        <textarea
          id="message"
          rows={4}
          placeholder="What are you planning to build or change? Any timeline in mind?"
          {...register("message")}
          {...a11y("message")}
        />
      </Field>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-charcoal-muted">All fields are required. We only use your details to respond to this inquiry.</p>
        <Button type="submit" size="lg" disabled={isSubmitting} arrow={!isSubmitting} className="w-full sm:w-auto">
          {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {isSubmitting ? "Sending…" : "Submit Project Inquiry"}
        </Button>
      </div>
    </form>
  );
}
