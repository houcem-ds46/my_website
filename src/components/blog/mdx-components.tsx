import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { parseHeading } from "@/lib/blog";
import { cn, withBasePath } from "@/lib/utils";
import { Embed } from "./embed";
import { YouTube } from "./youtube";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return "";
}

function H2({ children }: ComponentPropsWithoutRef<"h2">) {
  const { id, kicker, title, subtitle } = parseHeading(textOf(children));
  return (
    <h2 id={id} className="mt-20 scroll-mt-8 border-none pb-0 font-sans">
      {kicker && (
        <span className="block text-sm font-semibold uppercase tracking-[0.2em] text-rose-800">
          {kicker}
        </span>
      )}
      <span className="mt-3 block text-balance text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
        {title}
      </span>
      {subtitle && (
        <span className="mt-3 block text-balance font-serif text-lg font-normal italic leading-snug text-muted-foreground">
          {subtitle}
        </span>
      )}
    </h2>
  );
}

function P(props: ComponentPropsWithoutRef<"p">) {
  return <p className="mt-6 leading-8 first:mt-0" {...props} />;
}

function A({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className="font-normal text-rose-800 decoration-rose-800/30 underline-offset-4 transition-colors hover:decoration-rose-800"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}

/**
 * Usage in MDX: <Figure src="/blog/slug/image.jpg" alt="..." caption="..." />
 * `wide` lets it overflow the text column, up to 1100px.
 */
function Figure({
  src,
  alt,
  caption,
  wide = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  wide?: boolean;
}) {
  return (
    <figure
      className={cn(
        "my-10",
        wide && "relative left-1/2 w-[min(1100px,calc(100vw-2rem))] -translate-x-1/2",
      )}
    >
      <img src={withBasePath(src)} alt={alt} className="w-full rounded-md" loading="lazy" />
      {caption && (
        <figcaption className="mt-3 text-center font-sans text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Boxed side note. Usage in MDX: <Callout title="…">Markdown content</Callout> */
function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="my-10 rounded-md bg-muted/60 px-6 py-5 font-sans text-base [&_p]:leading-7">
      {title && (
        <p className="!mt-0 mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {title}
        </p>
      )}
      {children}
    </aside>
  );
}

function Pre(props: ComponentPropsWithoutRef<"pre">) {
  return (
    <pre
      className="my-8 overflow-x-auto rounded-md bg-muted/60 px-5 py-4 font-mono text-sm leading-6 [&_code]:bg-transparent [&_code]:p-0"
      {...props}
    />
  );
}

export const mdxComponents = { h2: H2, p: P, a: A, pre: Pre, Figure, Embed, Callout, YouTube };
