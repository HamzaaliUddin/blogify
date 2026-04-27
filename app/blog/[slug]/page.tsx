import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Avatar } from "@/components/ui/Avatar";
import { BlogCard } from "@/components/ui/BlogCard";
import { PostBody } from "@/components/ui/PostBody";
import { Tag } from "@/components/ui/Tag";
import { formatDate, formatReadingTime } from "@/lib/format";
import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/posts";

type RouteParams = { slug: string };

export async function generateStaticParams(): Promise<RouteParams[]> {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(slug, 2);

  return (
    <article className="pb-16">
      <Container size="narrow" className="pt-12 sm:pt-16">
        <div className="flex flex-col gap-6">
          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-1 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            ← Back to blog
          </Link>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
            {post.title}
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between border-y border-zinc-100 py-4 dark:border-zinc-800">
            <Avatar author={post.author} size="md" showMeta />
            <div className="flex flex-col items-end text-sm text-zinc-500 dark:text-zinc-400">
              <span>{formatDate(post.publishedAt)}</span>
              <span>{formatReadingTime(post.readingMinutes)}</span>
            </div>
          </div>
        </div>
      </Container>

      <Container size="narrow" className="mt-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800">
          <Image
            src={post.coverImage}
            alt=""
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
            priority
          />
        </div>
      </Container>

      <Container size="narrow" className="mt-12">
        <PostBody content={post.content} />
      </Container>

      {related.length > 0 && (
        <Container className="mt-20">
          <div className="mb-8">
            <p className="text-sm font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Keep reading
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
              Related essays
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {related.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      )}
    </article>
  );
}
