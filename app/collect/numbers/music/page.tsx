import { Section } from "@/components/section";
import { Note, NumbersHeader, RankList, RowHead, numbersMetadata, rowClass } from "@/components/numbers";
import { getMusicYears, getYearData } from "@/lib/collect";
import { getMostPickedArtists, getTopFiveAlbumArtists } from "@/lib/collect-numbers";

export const metadata = numbersMetadata(
  "music",
  "Music by the numbers",
  "The artists on the most of Keith O'Brien's yearly song lists, year by year, and the ones with the most albums in his yearly top fives.",
);

const MIN_YEARS = 6;

export default function MusicNumbersPage() {
  const years = [...getMusicYears()].sort((a, b) => a - b);
  const songs = years.reduce((sum, y) => sum + (getYearData(y).music?.tracks.length ?? 0), 0);
  const albumArtists = getTopFiveAlbumArtists(10);

  return (
    <>
      <NumbersHeader current="music" title="Music">
        {songs.toLocaleString("en-US")} songs across {years.length} yearly lists, plus my top five albums
        of each year.
      </NumbersHeader>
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
      {albumArtists.length > 0 ? (
        <Section label="Albums">
          <RankList
            title="Most albums in my yearly top fives"
            items={albumArtists.map((a) => ({
              name: a.name,
              lead: `${a.albums.length} albums`,
              rest: a.average.toFixed(2),
              detail: a.albums.slice(0, 3).join(" · "),
            }))}
          />
        </Section>
      ) : null}
    </>
  );
}
