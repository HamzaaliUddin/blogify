import Image from "next/image";
import type { Author } from "@/types/post";

type AvatarProps = {
  author: Author;
  size?: "sm" | "md";
  showMeta?: boolean;
};

const sizes = {
  sm: 32,
  md: 40,
} as const;

export function Avatar({ author, size = "sm", showMeta = false }: AvatarProps) {
  const px = sizes[size];
  return (
    <div className="flex items-center gap-3">
      <Image
        src={author.avatarUrl}
        alt={author.name}
        width={px}
        height={px}
        className="rounded-full object-cover ring-2 ring-white dark:ring-zinc-950"
      />
      {showMeta && (
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {author.name}
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {author.role}
          </span>
        </div>
      )}
    </div>
  );
}
