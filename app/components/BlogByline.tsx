import type { BlogAuthor } from "../lib/blog";

export function BlogByline({ author }: { author?: BlogAuthor }) {
  if (!author) {
    return null;
  }

  const name = author.url ? (
    <a
      href={author.url}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 transition-colors hover:text-[#1d7f8d]"
    >
      {author.name}
    </a>
  ) : (
    <span className="font-semibold text-slate-700">{author.name}</span>
  );

  return (
    <>
      <span>
        By {name}{author.title ? `, ${author.title}` : null}
      </span>
      <span aria-hidden="true">·</span>
    </>
  );
}
