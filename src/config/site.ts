/**
 * Brand & contact configuration.
 *
 * Contact fields are intentionally empty: OMVARA's real address, phone and socials
 * have not been provided yet. Anything left empty is hidden across the site —
 * fill a value here and it appears automatically (footer, contact page).
 */
export const siteConfig = {
  name: "OMVARA",
  legalName: "OMVARA",
  tagline: "Shaping Spaces, Building Legacies.",
  description:
    "OMVARA is an architecture, construction and interior design company delivering thoughtful design, reliable execution and lasting value — from first concept to final handover.",
  shortDescription:
    "Architecture, construction and interior design — brought together to create spaces that last.",
  url: "https://omvara.example.com",
  ogImage:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&h=630&q=75",
  contact: {
    email: "",
    phone: "",
    address: "",
    hours: "",
  } as { email: string; phone: string; address: string; hours: string },
  socials: {
    instagram: "",
    linkedin: "",
  } as Record<string, string>,
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  cta: { label: "Discuss Your Project", href: "/contact" },
} as const;

export const activeSocials = () =>
  Object.entries(siteConfig.socials).filter(([, url]) => Boolean(url)) as [string, string][];
