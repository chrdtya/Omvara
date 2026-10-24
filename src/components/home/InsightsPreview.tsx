import type { Post } from "@/types";
import { Section } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PostCard } from "@/components/insights/PostCard";

export function InsightsPreview({ posts }: { posts: Post[] }) {
  const [first, ...rest] = posts;
  return (
    <Section labelledBy="insights-title" tone="deep">
      <SectionHeader
        id="insights-title"
        index="07"
        label="Insights"
        title="Notes on building well."
        aside={<TextLink href="/insights">All insights</TextLink>}
      />
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        {first && <Reveal className="lg:col-span-6"><PostCard post={first} featured /></Reveal>}
        <Reveal delay={0.1} className="border-t border-charcoal/15 lg:col-span-5 lg:col-start-8">
          {rest.map((p) => <PostCard key={p.slug} post={p} />)}
        </Reveal>
      </div>
    </Section>
  );
}
