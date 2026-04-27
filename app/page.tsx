import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { BlogCard } from "@/components/ui/BlogCard";
import { getAllPosts, getFeaturedPosts } from "@/lib/posts";

export default async function HomePage() {
  const [featured, all] = await Promise.all([
    getFeaturedPosts(),
    getAllPosts(),
  ]);
  const [hero, ...secondaryFeatured] = featured;
  const recent = all.filter((post) => post.slug !== hero?.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-zinc-200/70 dark:border-zinc-800/70">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.12),_transparent_55%)] dark:bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.18),_transparent_55%)]"
        />
        <Container className="relative py-20 sm:py-28">
          <div className="flex max-w-2xl flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 bg-white/60 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              New essays every week
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-zinc-50">
              Writing on design, engineering, and the work of building.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Blogify is a quiet corner of the internet for thoughtful essays
              from working practitioners. No hot takes — just the sentences
              that took a while to figure out.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/blog"
                className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Read the blog
              </Link>
              {hero && (
                <Link
                  href={`/blog/${hero.slug}`}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                  Read the latest →
                </Link>
              )}
            </div>
          </div>
        </Container>
      </section>

      {hero && (
        <section className="py-16 sm:py-20">
          <Container>
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Featured
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
                  Editor&apos;s pick
                </h2>
              </div>
            </div>
            <BlogCard post={hero} variant="featured" priority />
            {secondaryFeatured.length > 0 && (
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {secondaryFeatured.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            )}
          </Container>
        </section>
      )}

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Latest
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
                Recent essays
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
            >
              View all →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
