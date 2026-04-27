import { cache } from "react";
import type { Post } from "@/types/post";

const posts: Post[] = [
  {
    slug: "designing-for-clarity",
    title: "Designing for Clarity: Lessons from a Year of Product Work",
    excerpt:
      "What twelve months of shipping taught me about removing the right things, not adding more.",
    content: `
Clarity is not a visual style. It is the result of relentless choices about what to leave out.

Over the past year I shipped six product surfaces with a small team. The features that landed best were never the ones with the most polish. They were the ones where we had the courage to delete the second-most important thing.

## Subtraction beats addition

Every product has a gravitational pull toward more. More options, more states, more affordances. Every one of them dilutes the primary action. The question I now ask in every review is the same: *if a new user saw this for the first time, what would they do?*

If the answer is anything but the one thing you wanted them to do, the page is wrong.

## Defaults are decisions

A toggle with a default is a recommendation. A form field with placeholder text is a recommendation. We treat these as neutral, but they aren't. They shape behavior more than any onboarding flow.

Spend the time. Choose the default. Pick the side.

## The smallest viable surface

When in doubt, ship the smallest version that proves the loop. Not a prototype, not a beta — the actual smallest end-to-end thing. You learn more from one user completing a tiny version than from a hundred users halfway through a complete one.
`,
    coverImage:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=1200&q=80&auto=format&fit=crop",
    publishedAt: "2026-04-12",
    readingMinutes: 6,
    tags: ["Design", "Product"],
    featured: true,
    author: {
      name: "Maya Chen",
      role: "Product Designer",
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop",
    },
  },
  {
    slug: "the-quiet-power-of-server-components",
    title: "The Quiet Power of Server Components",
    excerpt:
      "Server components changed where the work happens. Here is the mental model that finally clicked.",
    content: `
The first time I wrote a server component it felt unremarkable. No directive at the top, async function, fetch inline. The diff was almost nothing.

That was the point.

## Move the work, not the data

The old model shipped data to the client and rendered there. Server components flip it: the *result* of rendering crosses the wire instead of the inputs. You do not serialize a database row, you serialize a tree.

This sounds like a small distinction. It is not. It collapses entire classes of bugs — stale caches, hydration mismatches, waterfall fetches — by making them structurally impossible.

## The split is about capability, not preference

A component is a server component because it needs server capabilities: a database connection, a secret, a filesystem read. A component is a client component because it needs browser capabilities: state, effects, event handlers, the DOM.

Almost every component falls cleanly on one side. The boundary is rarely interesting; what matters is *where the boundary lives*. Push it as far down the tree as possible.

## What to do tomorrow

Audit one route. Ask which components actually need \`useState\` or an event listener. The number is almost always smaller than you think.
`,
    coverImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80&auto=format&fit=crop",
    publishedAt: "2026-04-04",
    readingMinutes: 8,
    tags: ["Engineering", "React"],
    featured: true,
    author: {
      name: "Daniel Okafor",
      role: "Staff Engineer",
      avatarUrl:
        "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&q=80&auto=format&fit=crop",
    },
  },
  {
    slug: "writing-as-thinking",
    title: "Writing as Thinking: A Working Engineer's Notebook",
    excerpt:
      "Not docs, not blog posts — the rough draft that turns half-formed intuition into a real argument.",
    content: `
I keep a notebook. Plain markdown, one file per week. It is not for publishing. It is for thinking.

## The blank page is the diagnostic

If I can not write a coherent paragraph about a problem, I do not understand the problem. The page is honest in a way meetings never are. There is no nodding along to a sentence I can not finish.

## Three questions

When stuck, I write three lines:

1. What am I actually trying to do?
2. What is true that I keep ignoring?
3. What is the smallest experiment that would change my mind?

Most weeks the answer to question two is the answer to the whole thing.

## Volume, not polish

The notebook is ugly. That is the feature. Polish kicks in too early and I start optimizing the prose instead of the thinking. The point is to externalize fast and read it back later, not to write well.
`,
    coverImage:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80&auto=format&fit=crop",
    publishedAt: "2026-03-28",
    readingMinutes: 5,
    tags: ["Writing", "Career"],
    author: {
      name: "Priya Raman",
      role: "Engineering Lead",
      avatarUrl:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop",
    },
  },
  {
    slug: "the-economics-of-small-teams",
    title: "The Economics of Small Teams",
    excerpt:
      "Why two people often outrun ten — and how to keep that property as you grow.",
    content: `
Small teams move fast for reasons that have nothing to do with talent. They move fast because the cost of communication is small and the cost of decisions is small.

## Communication scales quadratically

Every person you add adds *n* relationships, not one. A team of three has three pairs. A team of ten has forty-five. The work that used to fit in a hallway conversation now needs a meeting, a doc, a review.

## Decisions slow down on purpose

In a larger group, slow decisions are a feature, not a bug. They are how the group avoids costly mistakes. But the same mechanism that prevents mistakes prevents speed. You can not have one without the other unless you change the structure.

## What actually works

Keep the smallest team that can ship the thing. Then split. Two teams of three almost always beat one team of six, because each three keeps the cheap-communication property. The hard part is being honest about when to split.
`,
    coverImage:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80&auto=format&fit=crop",
    publishedAt: "2026-03-19",
    readingMinutes: 7,
    tags: ["Leadership", "Teams"],
    author: {
      name: "Daniel Okafor",
      role: "Staff Engineer",
      avatarUrl:
        "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&q=80&auto=format&fit=crop",
    },
  },
  {
    slug: "css-grid-still-underrated",
    title: "CSS Grid Is Still Underrated",
    excerpt:
      "Five layouts that take ten lines of grid and would take a hundred of anything else.",
    content: `
Most layouts I see in production are flexbox stacks, sometimes nested four deep. Grid would have done it in a single rule.

## The mental shift

Flexbox is a one-dimensional tool that the community pretends is two-dimensional. Grid actually is two-dimensional. Once you stop reaching for flexbox first, you stop building layouts that fight you.

## Patterns that pay off

\`grid-template-areas\` for any page-level layout. Named areas read like ASCII art and review well in PRs. \`auto-fit\` with \`minmax\` for responsive card grids — no media queries needed. \`subgrid\` for aligning child elements across siblings without lifting state.

## The remaining gap

The one place flexbox still wins is wrapping content with uneven natural sizes — chip lists, tag clouds, anything where the items decide the row. Use the right tool. Just stop using one tool for both.
`,
    coverImage:
      "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=1200&q=80&auto=format&fit=crop",
    publishedAt: "2026-03-11",
    readingMinutes: 4,
    tags: ["CSS", "Frontend"],
    author: {
      name: "Maya Chen",
      role: "Product Designer",
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop",
    },
  },
  {
    slug: "interviews-are-broken-and-fixable",
    title: "Interviews Are Broken — And Fixable",
    excerpt:
      "A practical playbook for technical interviews that predict actual job performance.",
    content: `
Most technical interviews measure interview skill. We have decades of evidence, and we keep doing them anyway, because they are familiar.

## What we are actually testing for

Job performance comes down to: can this person ship working software, work with people, and learn the system. Whiteboard algorithms test almost none of that.

## A loop that works

Replace the whiteboard with a small, real codebase. Forty-five minutes. Candidate reads, asks questions, makes a small change. Pair with the person who would actually work with them. Score on three axes: navigation, collaboration, judgment.

## What to drop

Drop the puzzle. Drop the trivia. Drop the multi-hour take-home that tests how much free time someone has. Respect the candidate's time and the signal will sort itself out.
`,
    coverImage:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80&auto=format&fit=crop",
    publishedAt: "2026-03-02",
    readingMinutes: 6,
    tags: ["Hiring", "Career"],
    author: {
      name: "Priya Raman",
      role: "Engineering Lead",
      avatarUrl:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop",
    },
  },
];

export const getAllPosts = cache(async (): Promise<Post[]> => {
  return [...posts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
});

export const getFeaturedPosts = cache(async (): Promise<Post[]> => {
  const all = await getAllPosts();
  return all.filter((post) => post.featured);
});

export const getPostBySlug = cache(
  async (slug: string): Promise<Post | undefined> => {
    return posts.find((post) => post.slug === slug);
  },
);

export const getRelatedPosts = cache(
  async (slug: string, limit = 2): Promise<Post[]> => {
    const current = await getPostBySlug(slug);
    if (!current) return [];
    const all = await getAllPosts();
    return all
      .filter((post) => post.slug !== slug)
      .map((post) => ({
        post,
        score: post.tags.filter((tag) => current.tags.includes(tag)).length,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(({ post }) => post);
  },
);

export const getAllTags = cache(async (): Promise<string[]> => {
  const all = await getAllPosts();
  return Array.from(new Set(all.flatMap((post) => post.tags))).sort();
});
