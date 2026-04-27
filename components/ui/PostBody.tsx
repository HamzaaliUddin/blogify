type PostBodyProps = {
  content: string;
};

type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string };

function parseContent(content: string): Block[] {
  return content
    .trim()
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk): Block =>
      chunk.startsWith("## ")
        ? { type: "h2", text: chunk.slice(3).trim() }
        : { type: "p", text: chunk },
    );
}

export function PostBody({ content }: PostBodyProps) {
  const blocks = parseContent(content);
  return (
    <div className="flex flex-col gap-6 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2
              key={index}
              className="mt-4 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
            >
              {block.text}
            </h2>
          );
        }
        return <p key={index}>{renderInline(block.text)}</p>;
      })}
    </div>
  );
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={index} className="text-zinc-900 dark:text-zinc-100">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.9em] text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={index}>{part}</span>;
  });
}
