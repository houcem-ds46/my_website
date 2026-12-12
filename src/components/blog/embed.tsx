"use client";

import { useEffect, useRef, useState } from "react";
import { cn, withBasePath } from "@/lib/utils";

/**
 * Iframe for interactive content. A page that posts
 * { type: "embed-height", height } to its parent gets its iframe resized to fit.
 * `wide` lets it overflow the text column, up to 1100px.
 * Usage in MDX: <Embed src="/dataviz/x.html" title="…" height={600} wide />
 */
export function Embed({
  src,
  title,
  height = 600,
  wide = false,
  caption,
}: {
  src: string;
  title: string;
  height?: number;
  wide?: boolean;
  caption?: string;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [h, setH] = useState(height);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.source !== ref.current?.contentWindow) return;
      if (e.data?.type === "embed-height" && typeof e.data.height === "number") {
        setH(Math.ceil(e.data.height) + 2); // + the iframe's 1px top and bottom border
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <figure
      className={cn(
        "my-10",
        wide && "relative left-1/2 w-[min(1100px,calc(100vw-2rem))] -translate-x-1/2",
      )}
    >
      <iframe
        ref={ref}
        src={src.startsWith("/") ? withBasePath(src) : src}
        title={title}
        height={h}
        loading="lazy"
        className="block w-full rounded-md border"
      />
      {caption && (
        <figcaption className="mt-3 text-center font-sans text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
