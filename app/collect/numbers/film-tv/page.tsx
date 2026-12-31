import { Section } from "@/components/section";
import { Note, NumbersHeader, RankList, RowHead, numbersMetadata, rowClass } from "@/components/numbers";
import { film, tv, type PersonRankings } from "@/lib/collect-numbers";

export const metadata = numbersMetadata(
  "film-tv",
  "Film & TV by the numbers",
  "Keith O'Brien's directors, actors and shows, ranked by his average score, plus every season he gave a 10.",
);

function People({ label, data, note }: { label: string; data: PersonRankings; note: string }) {
  return (
    <Section label={label}>
      <Note>{note}</Note>
      <RankList
        title="Highest average"
        items={data.highest_average.map((p) => ({
          name: p.name,
          lead: p.average.toFixed(2),
          rest: `${p.films} films`,
          detail: p.top.map((f) => f.title).join(" · "),
        }))}
      />
    </Section>
  );
}

export default function FilmTvNumbersPage() {
  return (
    <>
      <NumbersHeader current="film-tv" title="Film & TV">
        {film.scored.toLocaleString("en-US")} films and {tv.shows} TV shows, scored
        out of 10. My average film gets a {film.average.toFixed(2)}.
      </NumbersHeader>
      <People
        label="Directors"
        data={film.directors}
        note={`Averages need at least ${film.directors.min_films} films.`}
      />
      <People
        label="Actors"
        data={film.actors}
        note={`Films only, top-${film.max_billing} billing. Averages need at least ${film.actors.min_films} films.`}
      />
      <Section label="Shows">
        <Note>
          Averages need at least {tv.min_seasons} scored seasons.
        </Note>
        <RankList
          title="Highest average"
          items={tv.highest_average.map((s) => ({
            name: s.title,
            lead: s.average.toFixed(2),
            rest: `${s.seasons} seasons`,
          }))}
        />
      </Section>
      <Section label="Perfect 10s">
        <Note>Every season of TV I gave a 10, oldest first.</Note>
        <ol>
          {tv.perfect_tens.map((s) => (
            <li key={`${s.title}-${s.season}`} className={rowClass}>
              <RowHead name={s.title} lead={`Season ${s.season}`} rest={s.year ? String(s.year) : undefined} />
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
