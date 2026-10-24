import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "outline-light";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory hover:bg-charcoal",
  outline: "border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
  light: "bg-ivory text-charcoal hover:bg-stone-light",
  "outline-light": "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.8rem]",
  lg: "h-14 px-7 text-sm",
};

export const buttonClasses = (variant: Variant = "primary", size: Size = "md", className?: string) =>
  cn(
    "group inline-flex items-center justify-center gap-3 whitespace-nowrap font-medium tracking-wide transition-colors duration-300 disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: React.ReactNode; arrow?: boolean };

const Arrow = () => (
  <ArrowUpRight
    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    aria-hidden
  />
);

export function ButtonLink({ href, variant, size, className, children, arrow = true }: CommonProps & { href: string }) {
  return (
    <Link href={href} className={buttonClasses(variant, size, className)}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({
  variant,
  size,
  className,
  children,
  arrow = false,
  ...props
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={buttonClasses(variant, size, className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

/** Understated text link with an arrow, used for "View project", "Learn more", etc. */
export function TextLink({
  href,
  children,
  className,
  ariaLabel,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={cn("group inline-flex items-center gap-2 text-sm font-medium", className)}
    >
      <span className="link-underline pb-0.5">{children}</span>
      <Arrow />
    </Link>
  );
}
