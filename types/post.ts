export type Author = {
  name: string;
  role: string;
  avatarUrl: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  publishedAt: string;
  readingMinutes: number;
  tags: string[];
  author: Author;
  featured?: boolean;
};
