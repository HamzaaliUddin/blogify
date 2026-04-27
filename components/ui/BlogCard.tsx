import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/types/post";
import { formatDate, formatReadingTime } from "@/lib/format";
import { Avatar } from "./Avatar";
import { Tag } from "./Tag";

type BlogCardProps = {
  post: Post;
  variant?: "default" | "featured";
  priority?: boolean;
};

export function BlogCard({
  post,
  variant = "default",
  priority = false,
}: BlogCardProps) {
  const isFeatured = variant === "featured";
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 ${
        isFeatured ? "lg:flex-row" : ""
      }`}
    >
      <Link
        href={`/blog/${post.slug}`}
        className="absolute inset-0 z-10"
        aria-label={post.title}
      />
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 ${
          isFeatured ? "lg:aspect-auto lg:w-1/2" : ""
        }`}
      >
        <Image
          src={post.coverImage}
          alt=""
          fill
          sizes={
            isFeatured
              ? "(min-width: 1024px) 50vw, 100vw"
              : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          priority={priority}
        />
      </div>
      <div
        className={`flex flex-1 flex-col gap-4 p-6 ${
          isFeatured ? "lg:p-8" : ""
        }`}
      >
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <h3
          className={`font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 ${
            isFeatured ? "text-2xl lg:text-3xl" : "text-xl"
          }`}
        >
          {post.title}
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <Avatar author={post.author} showMeta />
          <div className="flex flex-col items-end text-xs text-zinc-500 dark:text-zinc-400">
            <span>{formatDate(post.publishedAt)}</span>
            <span>{formatReadingTime(post.readingMinutes)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
