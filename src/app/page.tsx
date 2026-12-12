import Link from "next/link";

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-6 " style={{ maxWidth: 600 }}>
      <div>
        <Link
          href="/blog"
          className="mb-10 block rounded-md border p-5 no-underline transition-colors hover:bg-muted/60"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-800">
            Blog
          </span>
          <span className="mt-2 block text-lg font-semibold text-foreground">
            My articles: reflections, thoughts and data stories
          </span>
          <span className="mt-1 block text-sm font-normal text-muted-foreground">
            Read the blog →
          </span>
        </Link>
      </div>
    </main>
  );
}
