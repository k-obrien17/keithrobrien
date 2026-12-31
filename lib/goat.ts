import goatJson from "@/content/collect/goat.json";

export interface GoatPick {
  title: string;
  by: string | null;
  year: number | null;
  url: string | null;
  image_url: string | null;
}

export type GoatCategory = "album" | "film" | "show" | "song" | "book";

const ORDER: { key: GoatCategory; label: string; shape: "square" | "poster" }[] = [
  { key: "album", label: "Album", shape: "square" },
  { key: "film", label: "Film", shape: "poster" },
  { key: "show", label: "Show", shape: "poster" },
  { key: "song", label: "Song", shape: "square" },
  { key: "book", label: "Book", shape: "poster" },
];

/** The hand-picked greatest-of-all-time entries that exist, in display order. */
export function getGoats() {
  const picks = goatJson as unknown as Record<GoatCategory, GoatPick | null>;
  return ORDER.flatMap((c) => {
    const pick = picks[c.key];
    return pick ? [{ ...c, pick }] : [];
  });
}
