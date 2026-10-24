import Link from "next/link";
import type { Post } from "@/types";
import { cn, formatDate } from "@/lib/utils";
import { Frame } from "@/components/ui/SmartImage";

/** Article teaser. `featured` = large image on top; default = compact row with thumbnail. */
export function PostCard({ post, featured, className }: { post: Post; featured?: boolean; className?: string }) {
  const href = `/insights/${post.slug}`;
  const Meta = () => (
    <p className="label flex flex-wrap gap-x-3">
      <span className="text-forest">{post.category}</span>
      <span aria-hidden>·</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
    </p>
  );

  if (featured) {
    return (
      <article className={cn("group", className)}>
        <Link href={href} className="block">
          <Frame image={post.image} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" zoom />
          <div className="mt-6"><Meta /></div>
          <h3 lang="id" className="mt-4 text-3xl leading-tight transition-colors group-hover:text-forest sm:text-4xl">{post.title}</h3>
          <p lang="id" className="body-muted mt-4 max-w-xl">{post.excerpt}</p>
        </Link>
      </article>
    );
  }

  return (
    <article className={cn("group border-b border-charcoal/15", className)}>
      <Link href={href} className="grid grid-cols-[1fr_6.5rem] items-start gap-5 py-7 sm:grid-cols-[1fr_9rem] sm:gap-8">
        <div>
          <Meta />
          <h3 lang="id" className="mt-3 text-xl leading-snug transition-colors group-hover:text-forest sm:text-2xl">{post.title}</h3>
          <p className="mt-3 text-sm text-charcoal-muted">{post.readTime} min read</p>
        </div>
        <Frame image={post.image} ratio="aspect-square" sizes="144px" />
      </Link>
    </article>
  );
}
