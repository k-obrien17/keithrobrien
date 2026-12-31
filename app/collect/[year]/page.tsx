import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { YearHighlights } from "@/components/year-highlights";
import { AlbumList, ComingSoon, FilmList } from "@/components/collect-lists";
import { getYears, getYearData, getTopFilm, getTopShow } from "@/lib/collect";
import { getAlbumOfYear, getTopAlbums } from "@/lib/album-of-year";
import { getSongOfYear } from "@/lib/song-of-year";

export function generateStaticParams() {
  return getYears().map((y) => ({ year: String(y) }));
}

function parseYear(raw: string): number | null {
  return /^\d{4}$/.test(raw) ? Number(raw) : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string }>;
}): Promise<Metadata> {
  const { year } = await params;
  const y = parseYear(year);
  if (y === null || !getYears().includes(y)) return {};
  const title = `Best of ${y}`;
  const description = getYearData(y).open
    ? `Keith O'Brien's favorites of ${y}, filling in through the year: albums, songs, films and TV.`
    : `Keith O'Brien's favorites of ${y} in one place: songs of the year with a Spotify link, top films ranked by his own score, and TV.`;
  return {
    title,
    description,
    alternates: { canonical: `/collect/${y}` },
    openGraph: {
      title: `Keith O'Brien — ${title}`,
      description,
      url: `/collect/${y}`,
      type: "website",
      siteName: "Keith O'Brien",
      images: ["/collect-share.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `Keith O'Brien — ${title}`,
      description,
      images: ["/collect-share.png"],
    },
  };
}

export default async function YearPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = await params;
  const y = parseYear(year);
  if (y === null || !getYears().includes(y)) notFound();
  const data = getYearData(y);
  const years = getYears();
  const idx = years.indexOf(y);
  const prev = years[idx + 1]; // older
  const next = years[idx - 1]; // newer

  const album = getAlbumOfYear(y);
  const albums = getTopAlbums(y);
  const song = getSongOfYear(y);
  const film = getTopFilm(y);
  const show = getTopShow(y);
  const tracks = data.music?.tracks ?? [];
  // Credit only the image sources this page actually shows.
  const credits = [
    film?.poster_url || show?.poster_url ? "Film and TV images from TMDB." : null,
    album?.cover_url || song?.cover_url ? "Album covers from the Cover Art Archive." : null,
  ].filter((c): c is string => Boolean(c));
  const stepClass =
    "inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--color-border-btn)] px-4 text-[13px] font-medium tracking-[0.1em] text-[var(--color-fg)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]";

  return (
    <>
      {/* Top of the page: the year, then the picks of the year as artwork */}
      <Container className="pt-10 md:pt-14 pb-12">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
          <Link
            href="/collect"
            className="inline-flex min-h-[44px] items-center hover:text-[var(--color-accent)] transition-colors"
          >
            Collect
          </Link>
          <span className="mx-2">/</span>Best of
        </p>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <h1 className="text-[clamp(88px,22vw,168px)] font-bold leading-[0.8] tracking-[-0.06em] text-[var(--color-fg)]">
            <span className="sr-only">Best of </span>
            {y}
          </h1>
          <div className="flex items-center gap-3">
            {prev ? (
              <Link href={`/collect/${prev}`} className={stepClass}>
                ← {prev}
              </Link>
            ) : null}
            {next ? (
              <Link href={`/collect/${next}`} className={stepClass}>
                {next} →
              </Link>
            ) : null}
          </div>
        </div>
        {data.open || album || song || film || show ? (
          <div className="mt-10 border-t border-[var(--color-border)] pt-8">
            <YearHighlights album={album} song={song} film={film} show={show} open={data.open} />
          </div>
        ) : null}
      </Container>

      {albums.length ? (
        <Section label="Albums">
          <AlbumList albums={albums} />
        </Section>
      ) : data.open ? (
        <Section label="Albums">
          <ComingSoon>My top five, as I score them.</ComingSoon>
        </Section>
      ) : null}

      {data.film.length ? (
        <Section label="Film">
          <FilmList films={data.film} />
          <p className="mt-5 text-[14px]">
            <Link
              href={`/collect/watching/${y}`}
              className="inline-flex min-h-[44px] items-center text-[var(--color-accent)] hover:underline underline-offset-4"
            >
              Films of {y} →
            </Link>
          </p>
        </Section>
      ) : data.open ? (
        <Section label="Film">
          <ComingSoon>My top five, once I&apos;ve scored ten.</ComingSoon>
        </Section>
      ) : null}

      {data.tv.length ? (
        <Section label="TV">
          <FilmList films={data.tv} />
        </Section>
      ) : data.open ? (
        <Section label="TV">
          <ComingSoon>My top five seasons, once I&apos;ve scored three.</ComingSoon>
        </Section>
      ) : null}

      {data.music && tracks.length ? (
        <Section label={`Songs (${tracks.length})`}>
          <ol className="gap-x-10 sm:columns-2">
            {tracks.map((t, i) => (
              <li
                key={i}
                className="break-inside-avoid border-b border-[var(--color-border-row)] py-2 text-[14px] leading-[1.4]"
              >
                {data.music?.ranked ? (
                  <span className="mr-3 text-[12px] text-[var(--color-muted)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                ) : null}
                <span className="text-[var(--color-fg)]">{t.track}</span>
                <span className="text-[var(--color-muted)]"> &middot; {t.artist}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 flex flex-wrap gap-x-8 text-[14px]">
            {data.music.spotify_url ? (
              <a
                href={data.music.spotify_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-[var(--color-accent)] hover:underline underline-offset-4"
              >
                Listen on Spotify →
              </a>
            ) : null}
            <Link
              href={`/collect/music/${y}`}
              className="inline-flex min-h-[44px] items-center text-[var(--color-accent)] hover:underline underline-offset-4"
            >
              Songs of {y}, with albums →
            </Link>
          </p>
        </Section>
      ) : data.open ? (
        <Section label="Songs">
          <ComingSoon>25 songs, once the playlist is done.</ComingSoon>
        </Section>
      ) : null}

      {credits.length ? (
        <Container className="pb-10">
          <p className="text-[13px] text-[var(--color-muted)]">{credits.join(" ")}</p>
        </Container>
      ) : null}
    </>
  );
}
