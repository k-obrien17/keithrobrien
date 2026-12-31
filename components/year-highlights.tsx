import type { ReactNode } from "react";
import type { Film } from "@/lib/collect";
import type { AlbumOfYear } from "@/lib/album-of-year";
import type { SongOfYear } from "@/lib/song-of-year";
import { Artwork } from "@/components/album-cover";

// The picks of the year for /collect/[year], shown as artwork across the top
// of the page: album cover, song (its album cover), film poster, show poster. A pick that does not
// exist yet is left out, except in a year still in progress (`open`), which
// holds the spot with a frame that says "TBD".
function Pick({
  label,
  href,
  art,
  title,
  meta,
  score,
}: {
  label: string;
  href?: string | null;
  art: ReactNode;
  title: string;
  meta?: ReactNode;
  score?: number;
}) {
  const body = (
    <>
      <span className="block sm:h-[230px]">{art}</span>
      <span className="mt-4 block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
        {label}
      </span>
      <span className="mt-1 block text-[20px] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--color-fg)] group-hover:text-[var(--color-accent)]">
        {title}
      </span>
      <span className="mt-1 block text-[15px] text-[var(--color-muted)]">
        {meta}
        {score === undefined ? null : (
          <span className="font-bold text-[var(--color-accent)]">{score.toFixed(1)}</span>
        )}
      </span>
    </>
  );
  const cls = "group block max-w-[280px]";
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** The spot for a pick that has not been made yet, in a year still open. */
function EmptyPick({ label, shape = "square" }: { label: string; shape?: "square" | "poster" }) {
  return (
    <div className="max-w-[280px]">
      <div className="sm:h-[230px]">
        <div
          className={`flex w-full items-center justify-center border border-dashed border-[var(--color-border-btn)] text-[20px] font-bold tracking-[-0.03em] text-[var(--color-muted)] sm:h-full sm:w-auto ${
            shape === "poster" ? "aspect-[2/3]" : "aspect-square"
          }`}
        >
          TBD
        </div>
      </div>
      <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
        {label}
      </p>
    </div>
  );
}

export function YearHighlights({
  album,
  song,
  film,
  show,
  open = false,
}: {
  album: AlbumOfYear | null;
  song: SongOfYear | null;
  film: Film | null;
  show: Film | null;
  open?: boolean;
}) {
  if (!open && !album && !song && !film && !show) return null;
  return (
    <div className="grid grid-cols-2 items-start gap-x-5 gap-y-10 sm:gap-x-8">
      {album ? (
        <Pick
          label="Album"
          href={album.mb_url}
          title={album.title}
          meta={<>{album.artist} &middot; </>}
          score={album.score}
          art={
            <Artwork
              src={album.cover_url}
              title={album.title}
              alt={`${album.artist}, ${album.title} cover art`}
            />
          }
        />
      ) : open ? (
        <EmptyPick label="Album" />
      ) : null}
      {song ? (
        <Pick
          label="Song"
          href={song.mb_url}
          title={song.track}
          meta={song.artist}
          art={
            <Artwork
              src={song.cover_url}
              title={song.track}
              alt={`${song.artist}, ${song.album} cover art`}
            />
          }
        />
      ) : open ? (
        <EmptyPick label="Song" />
      ) : null}
      {film ? (
        <Pick
          label="Film"
          href={film.tmdb_url}
          title={film.title}
          score={film.score}
          art={
            <Artwork
              src={film.poster_url}
              title={film.title}
              alt={`${film.title} poster`}
              shape="poster"
            />
          }
        />
      ) : open ? (
        <EmptyPick label="Film" shape="poster" />
      ) : null}
      {show ? (
        <Pick
          label="Show"
          href={show.tmdb_url}
          title={show.title}
          meta={show.season ? <>Season {show.season} &middot; </> : null}
          score={show.score}
          art={
            <Artwork
              src={show.poster_url}
              title={show.title}
              alt={`${show.title} poster`}
              shape="poster"
            />
          }
        />
      ) : open ? (
        <EmptyPick label="Show" shape="poster" />
      ) : null}
    </div>
  );
}
