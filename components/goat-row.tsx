import { Artwork } from "@/components/album-cover";
import { getGoats } from "@/lib/goat";

// The greatest-of-all-time pick per category, as artwork across the top of
// /collect. Picks live in content/collect/goat.json; a category with no pick
// is left out.
export function GoatRow() {
  const goats = getGoats();
  if (!goats.length) return null;
  return (
    <section aria-labelledby="goat-heading">
      <h2
        id="goat-heading"
        className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]"
      >
        Greatest of all time
      </h2>
      <div className="mt-6 flex flex-wrap items-start gap-x-8 gap-y-10">
        {goats.map(({ key, label, shape, pick }) => {
          const body = (
            <>
              <span className="block h-[200px] sm:h-[230px]">
                <Artwork
                  src={pick.image_url}
                  title={pick.title}
                  alt={`${pick.title} ${shape === "square" ? "cover art" : "poster"}`}
                  shape={shape}
                />
              </span>
              <span className="mt-4 block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
                {label}
              </span>
              <span className="mt-1 block text-[20px] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--color-fg)] group-hover:text-[var(--color-accent)]">
                {pick.title}
              </span>
              <span className="mt-1 block text-[15px] text-[var(--color-muted)]">
                {[pick.by, pick.year].filter(Boolean).join(" \u00b7 ")}
              </span>
            </>
          );
          const cls = "group block max-w-[280px]";
          return pick.url ? (
            <a key={key} href={pick.url} target="_blank" rel="noopener noreferrer" className={cls}>
              {body}
            </a>
          ) : (
            <div key={key} className={cls}>
              {body}
            </div>
          );
        })}
      </div>
      <p className="mt-8 text-[13px] text-[var(--color-muted)]">
        Film and TV images from TMDB. Album covers from the Cover Art Archive.
      </p>
    </section>
  );
}
