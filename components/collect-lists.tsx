import type { Film, Track, Book } from "@/lib/collect";

/**
 * One line of a ranked list: rank, title, score. The title is the link and
 * fills the row's height, so it is easy to tap.
 */
export function RankedRow({
  rank,
  href,
  score,
  children,
}: {
  rank?: number;
  href?: string | null;
  score?: string;
  children: React.ReactNode;
}) {
  const cell = "flex min-h-[48px] min-w-0 flex-1 items-center py-2 text-[15px] leading-[1.4] text-[var(--color-fg)]";
  const text = <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>;
  return (
    <li className="flex items-center gap-3 border-b border-[var(--color-border)] last:border-b-0 sm:gap-4">
      {rank !== undefined ? (
        <span className="w-5 shrink-0 text-[13px] text-[var(--color-muted)] tabular-nums sm:w-6">
          {rank}
        </span>
      ) : null}
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cell} transition-colors hover:text-[var(--color-accent)]`}
        >
          {text}
        </a>
      ) : (
        <span className={cell}>{text}</span>
      )}
      {score ? (
        <span className="shrink-0 text-[13px] text-[var(--color-muted)] tabular-nums">{score}</span>
      ) : null}
    </li>
  );
}

function Muted({ children }: { children: React.ReactNode }) {
  return <span className="text-[var(--color-muted)]">{children}</span>;
}

export function MusicList({ tracks, ranked = true }: { tracks: Track[]; ranked?: boolean }) {
  return (
    <ol>
      {tracks.map((t, i) => (
        <RankedRow key={i} rank={ranked ? i + 1 : undefined}>
          {t.track}
          <Muted> · {t.artist}</Muted>
          {t.album ? (
            <span className="block text-[13px] italic text-[var(--color-muted)]">{t.album}</span>
          ) : null}
        </RankedRow>
      ))}
    </ol>
  );
}

export function AlbumList({
  albums,
}: {
  albums: { title: string; artist: string; score: number; mb_url: string }[];
}) {
  return (
    <ol>
      {albums.map((a, i) => (
        <RankedRow key={a.mb_url} rank={i + 1} href={a.mb_url} score={a.score.toFixed(1)}>
          {a.title}
          <Muted> · {a.artist}</Muted>
        </RankedRow>
      ))}
    </ol>
  );
}

export function FilmList({ films }: { films: Film[] }) {
  return (
    <ol>
      {films.map((f, i) => (
        <RankedRow key={i} rank={i + 1} href={f.tmdb_url} score={f.score.toFixed(1)}>
          {f.title}
          {f.season ? <Muted> · Season {f.season}</Muted> : null}
          {f.year ? <Muted> ({f.year})</Muted> : null}
        </RankedRow>
      ))}
    </ol>
  );
}

export function BookList({ books }: { books: Book[] }) {
  return (
    <ol>
      {books.map((b, i) => (
        <RankedRow key={i} rank={i + 1} href={b.link}>
          {b.title}
          <Muted> · {b.author}</Muted>
          {b.note ? (
            <span className="block text-[13px] italic text-[var(--color-muted)]">{b.note}</span>
          ) : null}
        </RankedRow>
      ))}
    </ol>
  );
}

export function SpotifyLink({ url }: { url: string }) {
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-[44px] items-center text-[14px] text-[var(--color-accent)] hover:underline underline-offset-4"
    >
      Listen on Spotify →
    </a>
  );
}

export function ComingSoon({ children }: { children?: React.ReactNode }) {
  return (
    <p className="text-[15px] text-[var(--color-muted)]">
      {children ?? "Nothing here yet."}
    </p>
  );
}
