import type { Metadata } from "next";
import Link from "next/link";
import { githubProfile, projectCategories } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Personal projects in optimization, data visualization and machine learning.",
};

export default function Portfolio() {
  return (
    <main className="mx-auto max-w-[680px] px-5 pb-24 pt-10 sm:pt-16">
      <Link
        href="/"
        className="text-sm font-normal text-muted-foreground no-underline hover:text-foreground"
      >
        ← Home
      </Link>
      <h1 className="mt-10">Portfolio</h1>
      <p className="mt-4 font-serif text-xl text-muted-foreground">
        A selection of personal projects in optimization, data visualization
        and machine learning. The code is on{" "}
        <a href={githubProfile} target="_blank" rel="noopener noreferrer">
          my GitHub
        </a>
        .
      </p>

      {projectCategories.map((category) => (
        <section key={category.title} className="mt-12">
          <h2 className="text-xl">{category.title}</h2>
          <ul className="ml-0 mt-4 list-none space-y-3 [&>li]:mt-0">
            {category.projects.map((project) => (
              <li key={project.name} className="rounded-md border p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-foreground">
                    {project.name}
                  </span>
                  {project.inProgress && (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                      In progress
                    </span>
                  )}
                </div>
                <div className="mt-1 text-sm leading-6 text-muted-foreground">
                  {project.description}
                </div>
                {(project.repo || project.article || project.link) && (
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {project.article && (
                      <Link href={project.article}>Read the article</Link>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Code on GitHub
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.link.label}
                      </a>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
