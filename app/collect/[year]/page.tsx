import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { AlbumCover } from "@/components/album-cover";
import { YearHighlights } from "@/components/year-highlights";
import { FilmList, BookList } from "@/components/collect-lists";
import { getYears, getYearData, getTopFilm, getTopShow } from "@/lib/collect";
import { getAlbumOfYear } from "@/lib/album-of-year";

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
  const description = `Keith O'Brien's favorites of ${y} in one place: songs of the year with a Spotify link, top films ranked by his own score, TV, and reading.`;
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
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: `Keith O'Brien — ${title}`,
      description,
      images: ["/opengraph-image"],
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
  const film = getTopFilm(y);
  const show = getTopShow(y);
  const tracks = data.music?.tracks ?? [];
  const stepClass =
    "inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--color-border-btn)] px-4 text-[13px] font-medium tracking-[0.1em] text-[var(--color-fg)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]";

  return (
    <>
      {/* Hero: the year as a giant numeral, the album of the year beside it */}
      <Container className="pt-12 md:pt-16">
        <div className="grid grid-cols-1 gap-y-8 md:grid-cols-12">
          <div className="md:col-span-8 flex flex-col justify-between gap-8 pb-8">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              <Link
                href="/collect"
                className="inline-flex min-h-[44px] items-center hover:text-[var(--color-accent)] transition-colors"
              >
                Collect
              </Link>
              <span className="mx-2">/</span>Best of
            </p>
            <h1 className="text-[clamp(96px,27vw,220px)] font-bold leading-[0.8] tracking-[-0.06em] text-[var(--color-fg)]">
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

          {album ? (
            <a
              href={album.mb_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group md:col-span-4 block border-t border-[var(--color-border)] pt-6 pb-8 md:border-t-0 md:border-l md:pt-0 md:pl-6"
            >
              <span className="mb-3 block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
                Album of the year
              </span>
              <span className="block max-w-[320px]">
                <AlbumCover src={album.cover_url} title={album.title} artist={album.artist} />
              </span>
              <span className="mt-4 block text-[22px] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--color-fg)] group-hover:text-[var(--color-accent)]">
                {album.title}
              </span>
              <span className="mt-1 block text-[15px] text-[var(--color-muted)]">
                {album.artist} &middot;{" "}
                <span className="font-bold text-[var(--color-accent)]">
                  {album.score.toFixed(1)}
                </span>
              </span>
            </a>
          ) : null}
        </div>
      </Container>

      {film || show ? (
        <div className="border-t border-[var(--color-border)]">
          <Container className="py-8">
            <YearHighlights film={film} show={show} />
          </Container>
        </div>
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
      ) : null}

      {data.tv.length ? (
        <Section label="TV">
          <FilmList films={data.tv} />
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
      ) : null}

      {data.reading.length ? (
        <Section label="Reading">
          <BookList books={data.reading} />
        </Section>
      ) : null}
    </>
  );
}
