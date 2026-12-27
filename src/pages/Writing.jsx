
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { writings } from "../data/writings";

export default function Writing() {
  const { slug } = useParams();
  const writing = writings.find((w) => w.slug === slug);

  if (!writing) {
    return <p className="text-neutral-500">Article not found.</p>;
  }

  return (
    <article className="max-w-3xl space-y-12">
      {/* BACK */}
      <Link
        to="/writings"
        className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
      >
        <ArrowLeft size={16} />
        All writings
      </Link>

      {/* HEADER */}
      <header className="space-y-3">
        <p className="text-sm text-neutral-500">
          {writing.date}
        </p>

        <h1 className="text-3xl font-semibold text-neutral-900 dark:text-neutral-100">
          {writing.title}
        </h1>
      </header>

      {/* CONTENT */}
      <section className="prose prose-neutral dark:prose-invert max-w-none">
        {writing.content
          .split(/\n\s*\n/)
          .map((block, i) => {
            if (block.startsWith("## ")) {
              const heading = block.replace("## ", "");

              const id = heading
                .toLowerCase()
                .replace(/\s+/g, "-");

              return (
                <h2
                  key={i}
                  id={id}
                  className="!text-black dark:!text-neutral-100"
                >
                  {heading}
                </h2>
              );
            }

            return (
              <p
                key={i}
                className="!text-black dark:!text-neutral-300 whitespace-pre-line"
              >
                {block}
              </p>
            );
          })}
      </section>
    </article>
  );
}
