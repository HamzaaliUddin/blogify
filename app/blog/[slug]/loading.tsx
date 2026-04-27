import { Container } from "@/components/layout/Container";

export default function Loading() {
  return (
    <article className="pb-16">
      <Container size="narrow" className="pt-12 sm:pt-16">
        <div className="flex flex-col gap-6">
          <div className="h-4 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="flex gap-2">
            <div className="h-5 w-16 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-5 w-20 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <div className="h-12 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-12 w-3/4 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-6 w-full animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
        </div>
      </Container>
      <Container size="narrow" className="mt-10">
        <div className="aspect-[16/9] w-full animate-pulse rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
      </Container>
      <Container size="narrow" className="mt-12 flex flex-col gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-4 w-full animate-pulse rounded bg-zinc-100 dark:bg-zinc-900"
          />
        ))}
      </Container>
    </article>
  );
}
