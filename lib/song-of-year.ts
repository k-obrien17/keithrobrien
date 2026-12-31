import songOfYearJson from "@/content/collect/song-of-year.json";

export interface SongOfYear {
  track: string;
  artist: string;
  album: string;
  mb_url: string | null;
  cover_url: string | null;
}

const byYear = (songOfYearJson as { by_year: Record<string, SongOfYear> }).by_year;

/** The owner's hand-picked song for a given year, if he has picked one. */
export function getSongOfYear(year: number): SongOfYear | null {
  return byYear[String(year)] ?? null;
}
