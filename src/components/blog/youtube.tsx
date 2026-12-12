"use client";

import { useState } from "react";

/**
 * Click-to-load YouTube player: shows the video thumbnail and only inserts
 * the iframe once the reader clicks, so a page with many videos stays light.
 * Usage in MDX: <YouTube id="dJ5knbbegEk" title="..." />
 */
export function YouTube({ id, title = "YouTube video" }: { id: string; title?: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="my-10">
      <div className="relative aspect-video w-full overflow-hidden rounded-md bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play: ${title}`}
            className="group absolute inset-0 h-full w-full"
          >
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-black/75 transition-colors group-hover:bg-red-600">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-white" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </figure>
  );
}
