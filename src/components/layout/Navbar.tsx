"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500",
        // No backdrop-blur while open: it would make the header the containing block of the fixed menu.
        open
          ? "border-b border-charcoal/10 bg-ivory py-3"
          : scrolled
            ? "border-b border-charcoal/10 bg-ivory/90 py-3 backdrop-blur-md"
            : "border-b border-transparent py-5 sm:py-7",
      )}
    >
      <nav aria-label="Main navigation" className="mx-auto flex max-w-site items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Logo className="relative z-10" />

        <ul className="hidden items-center gap-9 lg:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "relative py-2 text-[0.8rem] font-medium tracking-wide transition-colors",
                  "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-charcoal after:transition-transform after:duration-300",
                  isActive(item.href)
                    ? "text-charcoal after:scale-x-100"
                    : "text-charcoal-muted after:scale-x-0 hover:text-charcoal hover:after:scale-x-100",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="relative z-10 flex items-center gap-2">
          <ButtonLink href={siteConfig.cta.href} className="hidden md:inline-flex">
            {siteConfig.cta.label}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 items-center gap-3 pl-3 text-[0.8rem] font-medium tracking-wide lg:hidden"
          >
            <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
            <span className="relative block h-3 w-6" aria-hidden>
              <span className={cn("absolute left-0 h-px w-6 bg-charcoal transition-transform duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 h-px w-6 bg-charcoal transition-transform duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-0 -z-0 flex flex-col bg-ivory px-5 pb-8 pt-24 sm:px-8 lg:hidden"
          >
            <ul className="flex flex-col border-t border-charcoal/10">
              {siteConfig.nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + 0.04 * i, duration: 0.4 }}
                  className="border-b border-charcoal/10"
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className={cn("font-serif text-3xl font-light sm:text-4xl", isActive(item.href) ? "text-forest" : "text-charcoal")}>
                      {item.label}
                    </span>
                    <span className="label">0{i + 1}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <ButtonLink href={siteConfig.cta.href} size="lg" className="mt-auto w-full">
              {siteConfig.cta.label}
            </ButtonLink>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
