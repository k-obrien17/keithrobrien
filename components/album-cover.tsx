"use client";

import { useState } from "react";

// Cover art for a pick: an album cover (square) or a film or show poster
// (2:3). The links point at outside image hosts (Cover Art Archive, TMDB), so
// this is a plain <img>, not next/image. If the image is missing or fails to
// load, a ruled box with the title stands in for it.
export function Artwork({
  src,
  title,
  alt,
  shape = "square",
}: {
  src: string | null | undefined;
  title: string;
  alt: string;
  shape?: "square" | "poster";
}) {
  const [failed, setFailed] = useState(false);
  const ratio = shape === "poster" ? "aspect-[2/3]" : "aspect-square";

  if (!src || failed) {
    return (
      <div
        className={`flex w-full sm:h-full sm:w-auto ${ratio} items-end border border-[var(--color-border-btn)] p-3 text-[16px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--color-fg)]`}
      >
        {title}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      // The image is in the server-rendered page, so it can fail before this
      // component is interactive; onError never fires for that. Catch it here.
      ref={(el) => {
        if (el && el.complete && el.naturalWidth === 0) setFailed(true);
      }}
      onError={() => setFailed(true)}
      className={`block w-full sm:h-full sm:w-auto ${ratio} border border-[var(--color-border)] object-cover`}
    />
  );
}
