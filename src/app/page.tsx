import Link from "next/link";

const sections = [
  {
    href: "/about",
    kicker: "About me",
    title: "Who I am and what I work on",
    cta: "Read more →",
  },
  {
    href: "/blog",
    kicker: "Blog",
    title: "My articles: reflections, thoughts and data stories",
    cta: "Read the blog →",
  },
  {
    href: "/portfolio",
    kicker: "Portfolio",
    title: "Personal projects in optimization, dataviz and machine learning",
    cta: "See the projects →",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-[680px] px-5 pb-24 pt-10 sm:pt-16">
      <h1>Houcem Eddine Chaabane</h1>
      <p className="mt-4 font-serif text-xl text-muted-foreground">
        Data, optimization and stories worth telling.
      </p>

      <nav aria-label="Sections" className="mt-12 grid gap-4">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="group block rounded-md border p-5 no-underline transition-colors hover:bg-muted/60"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-800">
              {section.kicker}
            </span>
            <span className="mt-2 block text-lg font-semibold text-foreground">
              {section.title}
            </span>
            <span className="mt-1 block text-sm font-normal text-muted-foreground group-hover:text-foreground">
              {section.cta}
            </span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
