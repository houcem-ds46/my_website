import type { Metadata } from "next";
import Link from "next/link";
import { githubProfile } from "@/data/projects";
import { withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About me",
  description:
    "AI practitioner and team manager building data platforms, machine learning and operations research solutions.",
};

const email = "chaabane.houcem@outlook.com";

export default function About() {
  return (
    <main className="mx-auto max-w-[680px] px-5 pb-24 pt-10 sm:pt-16">
      <Link
        href="/"
        className="text-sm font-normal text-muted-foreground no-underline hover:text-foreground"
      >
        ← Home
      </Link>

      <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, no next/image optimization */}
        <img
          src={withBasePath("/about/houcem-chaabane.webp")}
          alt="Portrait of Houcem Chaabane"
          width={160}
          height={160}
          className="h-36 w-36 shrink-0 rounded-full object-cover object-[50%_24%] shadow-sm ring-1 ring-border sm:h-40 sm:w-40"
        />
        <div>
          <h1>About me</h1>
          <p className="mt-3 font-serif text-xl text-muted-foreground">
            AI practitioner, team manager and dataviz enthusiast.
          </p>
        </div>
      </div>

      <div className="mt-10 font-serif text-lg leading-relaxed [&>p]:leading-relaxed">
        <p>
          I&apos;m Houcem, an AI practitioner who started in 2017 as a
          self-taught learner, following my curiosity. Since then, I have been
          building AI solutions and leading data science teams. I have worked
          with organizations in aerospace, manufacturing, supply chain and
          maritime transport, helping them use the full potential of their data
          and optimize their operations.
        </p>
        <p>
          I help my clients build the data platforms and pipelines that extract
          and transform their data. I then apply data science, machine learning
          and operations research to give them sharper insights into their
          daily operations and help them make optimal decisions.
        </p>
        <p>
          Outside of work, I&apos;m passionate about the crossroads of
          philosophy and technology, data visualization (I&apos;m active in the
          Toulouse DataViz community and won Hackaviz 2022), personal
          development and productivity, free diving, and Tunisian rap music.
        </p>
        <p>
          I write about technology, culture and anything else worth a closer
          look. You can browse my <Link href="/portfolio">projects</Link>, read{" "}
          <Link href="/blog">the blog</Link> or find my code on{" "}
          <a href={githubProfile} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </p>
      </div>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="mt-12 rounded-md border p-5"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-800">
          Contact
        </span>
        <h2
          id="contact-title"
          className="mt-2 border-none pb-0 text-xl font-semibold"
        >
          Let&apos;s talk
        </h2>
        <div className="mt-2 leading-7 text-muted-foreground">
          For a project, a question or just to say hello, write to me at{" "}
          <a href={`mailto:${email}`}>{email}</a>.
        </div>
      </section>
    </main>
  );
}
