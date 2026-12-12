import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Réflexions sur l’intelligence artificielle et ses usages.",
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <main className="mx-auto max-w-[680px] px-5 pb-24 pt-10 sm:pt-16">
      <Link
        href="/"
        className="text-sm font-normal text-muted-foreground no-underline hover:text-foreground"
      >
        ← Accueil
      </Link>
      <h1 className="mt-10">Blog</h1>
      <p className="mt-4 font-serif text-xl text-muted-foreground">
        Réflexions sur l’intelligence artificielle et ses usages.
      </p>

      <ul className="ml-0 mt-12 list-none divide-y border-y">
        {posts.map((post) => (
          <li key={post.slug} className="mt-0 py-8">
            <Link href={`/blog/${post.slug}`} className="group block no-underline">
              <p className="text-sm font-normal text-muted-foreground">
                <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} min
                de lecture
              </p>
              <h2 className="mt-2 border-none pb-0 text-2xl font-bold text-foreground group-hover:text-rose-800">
                {post.title}
              </h2>
              {post.description && (
                <p className="mt-3 font-serif text-lg font-normal leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
              )}
              <span className="mt-4 inline-block text-sm font-medium text-rose-800">
                Lire l’article →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
