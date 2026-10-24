import Link from "next/link";
import { activeSocials, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

export function Footer() {
  const { email, phone, address } = siteConfig.contact;
  const socials = activeSocials();
  const hasContact = Boolean(email || phone || address);

  return (
    <footer className="bg-charcoal text-ivory">
      <Container className="pb-10 pt-20 sm:pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm leading-relaxed text-ivory/60">{siteConfig.shortDescription}</p>
            <p className="mt-6 font-serif text-xl font-light italic text-ivory/90">{siteConfig.tagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-2 lg:col-start-6">
            <h2 className="label text-ivory/50">Navigate</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.nav.map((n) => (
                <li key={n.href}><Link href={n.href} className="link-underline text-ivory/80 hover:text-ivory">{n.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="label text-ivory/50">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="link-underline text-ivory/80 hover:text-ivory">{s.title}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="label text-ivory/50">Contact</h2>
            <ul className="mt-5 space-y-3 text-sm text-ivory/80">
              {email && <li><a href={`mailto:${email}`} className="link-underline hover:text-ivory">{email}</a></li>}
              {phone && <li><a href={`tel:${phone.replace(/\s/g, "")}`} className="link-underline hover:text-ivory">{phone}</a></li>}
              {address && <li className="leading-relaxed">{address}</li>}
              {!hasContact && (
                <li><Link href="/contact" className="link-underline hover:text-ivory">Send a project inquiry</Link></li>
              )}
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="link-underline capitalize hover:text-ivory">{name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-xs text-ivory/45 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
          <p>Projects shown are illustrative concepts. Photography via Unsplash.</p>
        </div>
      </Container>
    </footer>
  );
}
