import type { Post } from "@/types";
import { posts } from "@/data/posts";
import { mock } from "./_client";

const sorted = () => [...posts].sort((a, b) => b.date.localeCompare(a.date));

export async function getPosts(): Promise<Post[]> {
  return mock(sorted());
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return mock(posts.find((p) => p.slug === slug) ?? null);
}

export async function getPostCategories(): Promise<string[]> {
  return mock(Array.from(new Set(posts.map((p) => p.category))));
}

export async function getRelatedPosts(slug: string, limit = 3): Promise<Post[]> {
  const current = posts.find((p) => p.slug === slug);
  const others = sorted().filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === current?.category);
  return mock([...same, ...others.filter((p) => !same.includes(p))].slice(0, limit));
}
