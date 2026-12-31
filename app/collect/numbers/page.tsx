import Link from "next/link";
import { Container } from "@/components/container";
import { NumbersHeader, numbersMetadata } from "@/components/numbers";
import { film, getBestYears, getMostPickedArtists, tv } from "@/lib/collect-numbers";
import { getMusicYears } from "@/lib/collect";
import { getTopArtists } from "@/lib/album-of-year";

export const metadata = numbersMetadata(
  "",
  "By the numbers",
  "Keith O'Brien's favorite directors, actors, shows, artists and years, worked out from his own scores and song lists.",
);

export default function NumbersPage() {
  const [director] = film.directors.highest_average;
  const [actor] = film.actors.highest_average;
  const [show] = tv.highest_average;
  const [artist] = getMostPickedArtists(1);
  // Both need the album lists, which an album export can leave out.
  const albumArtist = getTopArtists()?.artists[0];
  const year = getBestYears().at(0);
  const songYears = getMusicYears().length;

  const leaders = [
    { label: "Director", name: director.name, meta: `${director.average.toFixed(2)} average, ${director.films} films`, page: "film-tv" },
    { label: "Actor", name: actor.name, meta: `${actor.average.toFixed(2)} average, ${actor.films} films`, page: "film-tv" },
    { label: "Show", name: show.title, meta: `${show.average.toFixed(2)} average, ${show.seasons} seasons`, page: "film-tv" },
    ...(year
      ? [{ label: "Year", name: String(year.year), meta: `${year.overall.toFixed(2)} across albums, films and TV`, page: "years" }]
      : []),
    { label: "Songs", name: artist.name, meta: `On ${artist.years.length} of ${songYears} yearly lists`, page: "music" },
    ...(albumArtist
      ? [{ label: "Artist", name: albumArtist.name, meta: `${albumArtist.average.toFixed(2)} average, ${albumArtist.albums} albums`, page: "music" }]
      : []),
  ];

  return (
    <>
      <NumbersHeader current="" title="By the numbers">
        {film.scored.toLocaleString("en-US")} films, {tv.shows} TV shows and {songYears} years of
        songs, added up.
      </NumbersHeader>
      <div className="border-t border-[var(--color-border)]">
        <Container className="py-12">
          <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            {leaders.map((l) => (
              <li key={l.label}>
                <Link href={`/collect/numbers/${l.page}`} className="group block">
                  <span className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
                    {l.label}
                  </span>
                  <span className="mt-2 block text-[32px] font-bold leading-[1.05] tracking-[-0.04em] text-[var(--color-fg)] transition-colors group-hover:text-[var(--color-accent)]">
                    {l.name}
                  </span>
                  <span className="mt-2 block text-[15px] text-[var(--color-muted)]">{l.meta}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </>
  );
}
