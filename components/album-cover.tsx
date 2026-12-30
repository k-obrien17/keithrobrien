"use client";

import { useState } from "react";

// Album cover from the Cover Art Archive link in album-of-year.json. Those
// links redirect to archive.org, so this is a plain <img>, not next/image. If
// the cover fails to load, a ruled square with the title stands in for it.
export function AlbumCover({
  src,
  title,
  artist,
}: {
  src: string | null;
  title: string;
  artist: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex aspect-square w-full items-end border border-[var(--color-border-btn)] p-4 text-[20px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--color-fg)]">
        {title}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={`${artist}, ${title} cover art`}
      width={500}
      height={500}
      // The image is in the server-rendered page, so it can fail before this
      // component is interactive; onError never fires for that. Catch it here.
      ref={(el) => {
        if (el && el.complete && el.naturalWidth === 0) setFailed(true);
      }}
      onError={() => setFailed(true)}
      className="block aspect-square w-full border border-[var(--color-border)] object-cover"
    />
  );
}
