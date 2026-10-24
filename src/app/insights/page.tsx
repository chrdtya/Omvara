import type { Metadata } from "next";
import { getPosts } from "@/services/blog";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PostCard } from "@/components/insights/PostCard";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical guides on materials, renovation, design & build and commercial space planning from the OMVARA team.",
};

export default async function InsightsPage() {
  const [first, ...rest] = await getPosts();
  return (
    <>
      <PageHeader
        label="Insights"
        title="Notes on building well."
        description="Practical guidance for homeowners, developers and business owners planning their next space. Articles are written in Bahasa Indonesia."
      />
      <Container className="py-16 sm:py-20 lg:py-24">
        {first && (
          <Reveal className="grid gap-10 border-b border-charcoal/15 pb-16 lg:grid-cols-12 lg:gap-8">
            <PostCard post={first} featured className="lg:col-span-7" />
            <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
              <p className="label">Latest</p>
              <p className="body-muted mt-4">{first.readTime} min read</p>
            </div>
          </Reveal>
        )}
        <div className="mt-6 grid gap-x-12 sm:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.06}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </Container>
      <CtaBand />
    </>
  );
}
