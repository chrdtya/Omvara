import Link from "next/link";
import { cn } from "@/lib/utils";

/** OMVARA wordmark with a simple architectural mark (an arch inside a square). */
export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="OMVARA — home" className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
        <rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 31V17a7 7 0 0 1 14 0v14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span className={cn("font-serif text-xl tracking-[0.28em]", light ? "text-ivory" : "text-charcoal")}>OMVARA</span>
    </Link>
  );
}
