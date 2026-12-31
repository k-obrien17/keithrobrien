import { Section } from "@/components/section";
import { ListSwitch } from "@/components/list-switch";
import { Note, NumbersHeader, RankList, RowHead, numbersMetadata, rowClass } from "@/components/numbers";
import { getMusicYears, getYearData } from "@/lib/collect";
import { getTopArtists, type RankedArtist } from "@/lib/album-of-year";
import { getMostPickedArtists } from "@/lib/collect-numbers";

export const metadata = numbersMetadata(
  "music",
  "Music by the numbers",
  "Keith O'Brien's highest-rated artists by average album score, and the ones on the most of his yearly song lists.",
);

const MIN_YEARS = 6;

function ArtistList({ artists, best }: { artists: RankedArtist[]; best?: number }) {
  return (
    <RankList
      title="Highest average"
      items={artists.map((a) => ({
        name: a.name,
        lead: a.average.toFixed(2),
        rest: best ? `best ${best} of ${a.albums}` : `${a.albums} albums`,
        detail: a.top.join(" · "),
      }))}
    />
  );
}

export default function MusicNumbersPage() {
  const years = [...getMusicYears()].sort((a, b) => a - b);
  const songs = years.reduce((sum, y) => sum + (getYearData(y).music?.tracks.length ?? 0), 0);
  const top = getTopArtists();

  return (
    <>
      <NumbersHeader current="music" title="Music">
        {songs.toLocaleString("en-US")} songs across {years.length} yearly lists, plus every album I&apos;ve
        scored.
      </NumbersHeader>
      {top ? (
        <Section label="Artists">
          <Note>
            By my average album score, {top.since} on. Averages need at least {top.min_albums} albums.
          </Note>
          <ListSwitch
            label="Which albums count"
            options={[
              { name: "All albums", content: <ArtistList artists={top.artists} /> },
              ...(top.best_three?.length
                ? [{ name: "Top three albums", content: <ArtistList artists={top.best_three} best={3} /> }]
                : []),
            ]}
          />
        </Section>
      ) : null}
      <Section label="Songs">
        <Note>
          Artists on at least {MIN_YEARS} yearly lists. Each bar is one year, {years[0]} to{" "}
          {years[years.length - 1]}.
        </Note>
        <ol>
          {getMostPickedArtists(MIN_YEARS).map((a) => {
            const picked = new Set(a.years);
            return (
              <li key={a.name} className={rowClass}>
                <RowHead
                  name={a.name}
                  lead={`${a.years.length} years`}
                  rest={`${a.years[0]} to ${a.years[a.years.length - 1]}`}
                />
                <div
                  role="img"
                  aria-label={`${a.name}: ${a.years.join(", ")}`}
                  className="mt-2 flex h-6 gap-[2px]"
                >
                  {years.map((y) => (
                    <span
                      key={y}
                      title={picked.has(y) ? `${a.name}, ${y}` : String(y)}
                      className={`flex-1 rounded-[1px] ${
                        picked.has(y) ? "bg-[var(--color-accent)]" : "bg-[var(--color-border)]"
                      }`}
                    />
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </Section>
    </>
  );
}
