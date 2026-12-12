import Link from "next/link";
import { githubProfile, projectCategories } from "@/data/projects";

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

        <section id="projects" aria-labelledby="projects-title">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-800">
            Portfolio
          </span>
          <h2 id="projects-title" className="mt-2">
            Personal projects
          </h2>
          <p className="text-muted-foreground">
            A selection of side projects in optimization, data visualization
            and machine learning. The code is on{" "}
            <a href={githubProfile} target="_blank" rel="noopener noreferrer">
              my GitHub
            </a>
            .
          </p>

          {projectCategories.map((category) => (
            <div key={category.title}>
              <h3 className="text-lg">{category.title}</h3>
              <ul className="ml-0 mt-3 list-none space-y-3 [&>li]:mt-0">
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
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
