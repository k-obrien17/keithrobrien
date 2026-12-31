import albumOfYearJson from "@/content/collect/album-of-year.json";

export interface AlbumOfYear {
  title: string;
  artist: string;
  year: number;
  score: number;
  mb_url: string;
  cover_url: string | null;
}

const data = albumOfYearJson as {
  by_year: Record<string, AlbumOfYear>;
  top_by_year?: Record<string, AlbumOfYear[]>;
};

/** The owner's highest-rated album released in a given year, if any. */
export function getAlbumOfYear(year: number): AlbumOfYear | null {
  return data.by_year[String(year)] ?? null;
}

/** The owner's top albums released in a given year, best first. */
export function getTopAlbums(year: number): AlbumOfYear[] {
  return data.top_by_year?.[String(year)] ?? [];
}

/** Every year with a top-albums list. Empty when an export leaves them out. */
export function getTopAlbumYears(): number[] {
  return Object.keys(data.top_by_year ?? {}).map(Number);
}
