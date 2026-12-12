import type { Metadata } from "next";
import Link from "next/link";
import { githubProfile } from "@/data/projects";

export const metadata: Metadata = {
  title: "About me",
  description: "About Houcem Eddine Chaabane.",
};

// Short placeholder introduction: to be replaced by the full text.
export default function About() {
  return (
    <main className="mx-auto max-w-[680px] px-5 pb-24 pt-10 sm:pt-16">
      <Link
        href="/"
        className="text-sm font-normal text-muted-foreground no-underline hover:text-foreground"
      >
        ← Home
      </Link>
      <h1 className="mt-10">About me</h1>
      <p className="mt-6 font-serif text-xl leading-relaxed">
        I&apos;m Houcem Eddine Chaabane. I enjoy turning data into answers,
        whether through optimization, data visualization or machine learning,
        and I write about technology, culture and anything else worth a closer
        look. You can browse my <Link href="/portfolio">projects</Link>, read{" "}
        <Link href="/blog">the blog</Link> or find my code on{" "}
        <a href={githubProfile} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        .
      </p>
    </main>
  );
}
