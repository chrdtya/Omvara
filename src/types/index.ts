export interface Img {
  src: string;
  alt: string;
}

export interface Service {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  image: Img;
  scope: string[];
  suitedFor: string[];
}

export type ProjectCategory = "Residential" | "Commercial" | "Hospitality" | "Interior";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: number;
  summary: string;
  cover: Img;
  gallery: Img[];
  scope: string[];
  challenge: string;
  approach: string;
  outcome: string;
  materials: string[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readTime: number; // minutes
  image: Img;
  content: string[];
}

export interface Principle {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  photo?: Img;
}

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  budget: string;
  message: string;
}

export interface ServiceResult {
  success: boolean;
  message: string;
}
