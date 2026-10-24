import { z } from "zod";

export const projectTypes = [
  "Residential — New Build",
  "Residential — Renovation",
  "Interior Design",
  "Commercial / Office",
  "Hospitality (Hotel, Villa, F&B)",
  "Developer Project",
  "Other",
] as const;

export const budgetRanges = [
  "Under IDR 500 million",
  "IDR 500 million – 1.5 billion",
  "IDR 1.5 – 5 billion",
  "Above IDR 5 billion",
  "Not sure yet",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{8,18}$/, "Please enter a valid phone number (e.g. +62 812 3456 7890)"),
  projectType: z.enum(projectTypes, { errorMap: () => ({ message: "Please select a project type" }) }),
  location: z.string().trim().min(2, "Please enter the project location").max(120, "Location is too long"),
  budget: z.enum(budgetRanges, { errorMap: () => ({ message: "Please select an estimated budget" }) }),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more (at least 20 characters)")
    .max(2000, "Please keep it under 2000 characters"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
