import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-zinc-200/70 py-10 text-sm text-zinc-500 dark:border-zinc-800/70 dark:text-zinc-400">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p>
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
            Blogify
          </span>
          <span className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
          Writing on design, engineering, and the work of building.
        </p>
        <p>© {year} Blogify. All rights reserved.</p>
      </Container>
    </footer>
  );
}
