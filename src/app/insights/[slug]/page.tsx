import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug, getPosts, getRelatedPosts } from "@/services/blog";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Frame } from "@/components/ui/SmartImage";
import { PostCard } from "@/components/insights/PostCard";
import { CtaBand } from "@/components/home/CtaBand";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, images: [post.image.src] },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const [post, related] = await Promise.all([getPostBySlug(slug), getRelatedPosts(slug)]);
  if (!post) notFound();

  return (
    <>
      <article lang="id" className="pb-20 sm:pb-28">
        <header className="pb-12 pt-32 sm:pt-40">
          <Container className="max-w-4xl">
            <Link href="/insights" lang="en" className="group inline-flex items-center gap-2 text-sm text-charcoal-muted hover:text-charcoal">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden /> All insights
            </Link>
            <p lang="en" className="label mt-10 flex flex-wrap gap-x-3">
              <span className="text-forest">{post.category}</span>
              <span aria-hidden>·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.readTime} min read</span>
            </p>
            <h1 className="mt-6 text-4xl leading-[1.05] sm:text-6xl">{post.title}</h1>
            <p className="lead mt-6">{post.excerpt}</p>
            <p lang="en" className="mt-6 text-sm text-charcoal-muted">By the {siteConfig.name} team</p>
          </Container>
        </header>
        <Container>
          <Frame image={post.image} ratio="aspect-[4/3] sm:aspect-[2/1]" sizes="(min-width: 1376px) 1280px, 100vw" priority />
        </Container>
        <Container className="prose-article mt-14 max-w-2xl text-[1.075rem] text-charcoal-soft sm:mt-20">
          {post.content.map((para, i) => (
            <p key={i} className={i === 0 ? "font-serif text-2xl font-light leading-snug text-charcoal" : undefined}>{para}</p>
          ))}
        </Container>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-charcoal/15 bg-ivory-deep py-20 sm:py-24">
          <Container>
            <h2 id="related-title" className="label">More insights</h2>
            <div className="mt-4 grid gap-x-12 lg:grid-cols-3">
              {related.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </Container>
        </section>
      )}
      <CtaBand />
    </>
  );
}
