import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { BlogCard } from "@/components/ui/BlogCard";
import { Tag } from "@/components/ui/Tag";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Essays on design, engineering, leadership, and the craft of shipping software.",
};

export default async function BlogIndexPage() {
  const [posts, tags] = await Promise.all([getAllPosts(), getAllTags()]);

  return (
    <>
      <section className="border-b border-zinc-200/70 py-16 dark:border-zinc-800/70">
        <Container>
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              The Blog
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
              Essays, notes, and the occasional rant.
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              {posts.length} posts across {tags.length} topics. Sorted newest
              first.
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <BlogCard key={post.slug} post={post} priority={index < 3} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
