import albumOfYearJson from "@/content/collect/album-of-year.json";

export interface AlbumOfYear {
  title: string;
  artist: string;
  year: number;
  score: number;
  mb_url: string;
  cover_url: string | null;
}

export interface RankedArtist {
  name: string;
  albums: number;
  average: number;
  top: string[];
}

/** Artists by average album score, counting albums from `since` onward. */
export interface TopArtists {
  since: number;
  min_albums: number;
  /** Ranked on every album. */
  artists: RankedArtist[];
  /** Ranked on each artist's best three albums only. */
  best_three?: RankedArtist[];
}

const data = albumOfYearJson as {
  by_year: Record<string, AlbumOfYear>;
  top_by_year?: Record<string, AlbumOfYear[]>;
  top_artists?: TopArtists;
};

/** The owner's highest-rated album released in a given year, if any. */
export function getAlbumOfYear(year: number): AlbumOfYear | null {
  return data.by_year[String(year)] ?? null;
}

/** The owner's top albums released in a given year, best first. */
export function getTopAlbums(year: number): AlbumOfYear[] {
  return data.top_by_year?.[String(year)] ?? [];
}

/** The owner's highest-rated artists. Null when an export leaves them out. */
export function getTopArtists(): TopArtists | null {
  return data.top_artists?.artists.length ? data.top_artists : null;
}
