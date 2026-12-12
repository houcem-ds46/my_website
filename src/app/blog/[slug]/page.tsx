import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/blog/mdx-components";
import { formatDate, getPost, getPostSlugs } from "@/lib/blog";
import { withBasePath } from "@/lib/utils";

// Static export: only the slugs found in src/content/blog exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const { meta } = getPost(params.slug);
  return {
    title: meta.title,
    description: meta.description,
    alternates: meta.originalUrl ? { canonical: meta.originalUrl } : undefined,
    openGraph: {
      type: "article",
      title: meta.title,
      description: meta.description,
      publishedTime: meta.date,
      images: meta.cover ? [withBasePath(meta.cover)] : undefined,
    },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const { meta, content, toc } = getPost(params.slug);
  const sections = toc.filter((h) => h.kicker);

  return (
    <main className="mx-auto max-w-[680px] px-5 pb-24 pt-10 sm:pt-16">
      <Link
        href="/blog"
        className="font-sans text-sm font-normal text-muted-foreground no-underline hover:text-foreground"
      >
        ← Tous les articles
      </Link>

      <header className="mt-10">
        <h1 className="text-balance text-3xl font-extrabold leading-[1.15] sm:text-[2.75rem]">
          {meta.title}
        </h1>
        {meta.description && (
          <p className="mt-5 font-serif text-xl leading-relaxed text-muted-foreground">
            {meta.description}
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-y py-4 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Houcem CHAABANE</span>
          <span aria-hidden>·</span>
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          <span aria-hidden>·</span>
          <span>{meta.readingTime} min de lecture</span>
          {meta.originalUrl ? (
            <>
              <span aria-hidden>·</span>
              <a
                href={meta.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-normal text-muted-foreground underline-offset-4 hover:text-foreground"
              >
                Publié initialement sur {meta.originalSource ?? "LinkedIn"}
              </a>
            </>
          ) : (
            meta.originalSource && (
              <>
                <span aria-hidden>·</span>
                <span>Publié initialement sur {meta.originalSource}</span>
              </>
            )
          )}
        </div>
      </header>

      {meta.cover && (
        <img
          src={withBasePath(meta.cover)}
          alt={meta.coverAlt ?? ""}
          className="mt-10 w-full rounded-md"
        />
      )}

      {sections.length > 1 && (
        <nav aria-label="Sommaire" className="mt-10 rounded-md bg-muted/60 px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Au sommaire
          </p>
          <ol className="mt-3 space-y-2">
            {sections.map((h) => (
              <li key={h.id} className="flex gap-3">
                <span className="w-6 shrink-0 font-semibold tabular-nums text-rose-800">
                  {h.kicker?.split(" ").pop()}
                </span>
                <a
                  href={`#${h.id}`}
                  className="font-normal text-foreground no-underline hover:underline"
                >
                  {h.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <article className="mt-12 font-serif text-[1.1875rem] text-foreground/90">
        <MDXRemote source={content} components={mdxComponents} />
      </article>

      <footer className="mt-20 border-t pt-8">
        <div className="flex gap-6 text-sm">
          <Link href="/blog" className="font-normal">
            ← Tous les articles
          </Link>
          <a
            href="https://fr.linkedin.com/in/houcemc"
            target="_blank"
            rel="noopener noreferrer"
            className="font-normal"
          >
            Me suivre sur LinkedIn
          </a>
        </div>
      </footer>
    </main>
  );
}
