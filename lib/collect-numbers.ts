import numbersJson from "@/content/collect/numbers.json";
import { getMusicYears, getYearData, getYears } from "@/lib/collect";
import { getTopAlbums, getTopAlbumYears } from "@/lib/album-of-year";

export type Person = {
  name: string;
  films: number;
  average: number;
  top: { title: string; year: number | null; score: number }[];
};

export type PersonRankings = {
  min_films: number;
  highest_average: Person[];
};

export type Show = { title: string; seasons: number; average: number };

type NumbersData = {
  film: {
    scored: number;
    average: number;
    max_billing: number;
    directors: PersonRankings;
    actors: PersonRankings;
  };
  tv: {
    shows: number;
    min_seasons: number;
    highest_average: Show[];
    perfect_tens: { title: string; season: number; year: number | null }[];
  };
};

const numbers = numbersJson as NumbersData;
export const film = numbers.film;
export const tv = numbers.tv;

/** How many entries a year needs in a category before its average counts. */
const PER_YEAR = 5;

function topFiveAverage(items: { score: number }[]): number | null {
  if (items.length < PER_YEAR) return null;
  return items.slice(0, PER_YEAR).reduce((sum, i) => sum + i.score, 0) / PER_YEAR;
}

/** Every year with album data; albums reach back further than the year pages. */
const albumYears = getTopAlbumYears();

export type Medium = "album" | "film" | "tv";

function mediumAverage(medium: Medium, year: number): number | null {
  return topFiveAverage(medium === "album" ? getTopAlbums(year) : getYearData(year)[medium]);
}

export type YearScore = { year: number; overall: number } & Record<Medium, number>;

/** Years with a full top five in albums, films and TV, best overall first. */
export function getBestYears(): YearScore[] {
  return getYears()
    .flatMap((year) => {
      const album = mediumAverage("album", year);
      const film = mediumAverage("film", year);
      const tv = mediumAverage("tv", year);
      if (album === null || film === null || tv === null) return [];
      return [{ year, album, film, tv, overall: (album + film + tv) / 3 }];
    })
    .sort((a, b) => b.overall - a.overall || b.year - a.year);
}

/** The best years for one medium, whether or not the others qualify. */
export function getPeakYears(medium: Medium, count: number): { year: number; score: number }[] {
  return [...new Set([...getYears(), ...albumYears])]
    .flatMap((year) => {
      const score = mediumAverage(medium, year);
      return score === null ? [] : [{ year, score }];
    })
    .sort((a, b) => b.score - a.score || b.year - a.year)
    .slice(0, count);
}

export type ArtistYears = { name: string; years: number[] };

/** Artists on the most songs-of-the-year lists, featured credits included. */
export function getMostPickedArtists(minYears: number): ArtistYears[] {
  const byArtist = new Map<string, Set<number>>();
  for (const year of getMusicYears()) {
    for (const track of getYearData(year).music?.tracks ?? []) {
      for (const name of track.artist.split(", ")) {
        if (!byArtist.has(name)) byArtist.set(name, new Set());
        byArtist.get(name)!.add(year);
      }
    }
  }
  return [...byArtist]
    .map(([name, years]) => ({ name, years: [...years].sort((a, b) => a - b) }))
    .filter((a) => a.years.length >= minYears)
    .sort((a, b) => b.years.length - a.years.length || a.years[0] - b.years[0] || a.name.localeCompare(b.name));
}

export type AlbumArtist = { name: string; albums: string[]; average: number };

/** Artists with the most albums in the yearly album top fives. */
export function getTopFiveAlbumArtists(count: number): AlbumArtist[] {
  const byArtist = new Map<string, { title: string; score: number }[]>();
  for (const year of albumYears) {
    for (const a of getTopAlbums(year).slice(0, PER_YEAR)) {
      byArtist.set(a.artist, [...(byArtist.get(a.artist) ?? []), a]);
    }
  }
  return [...byArtist]
    .map(([name, list]) => ({
      name,
      albums: [...list].sort((a, b) => b.score - a.score).map((a) => a.title),
      average: list.reduce((sum, a) => sum + a.score, 0) / list.length,
    }))
    .sort((a, b) => b.albums.length - a.albums.length || b.average - a.average || a.name.localeCompare(b.name))
    .slice(0, count);
}
