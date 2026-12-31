import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { CollectHeader } from "@/components/collect-header";
import { GoatRow } from "@/components/goat-row";
import { getYears } from "@/lib/collect";
import { getListening, getListeningChanges } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Collect",
  description:
    "What Keith O'Brien is watching and listening to: all-time top tens, songs of the year, and favorite films by year.",
  alternates: { canonical: "/collect" },
  openGraph: {
    title: "Keith O'Brien — Collect",
    description:
      "One man's corpus. The entertainment I love on a year-by-year basis and over time. Plus some fun aggregations.",
    url: "/collect",
    type: "website",
    siteName: "Keith O'Brien",
    images: ["/collect-share.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keith O'Brien — Collect",
    description:
      "One man's corpus. The entertainment I love on a year-by-year basis and over time. Plus some fun aggregations.",
    images: ["/collect-share.png"],
  },
};

type Lane = {
  label: string;
  href: string | null;
  blurb: string;
};

const LANES: Lane[] = [
  {
    label: "numbers",
    href: "/collect/numbers",
    blurb: "Top directors, actors, shows, artists and years, by my own scores.",
  },
  {
    label: "watching",
    href: "/collect/watching",
    blurb: "A top 10 of all time and the most recently logged, out of 10.",
  },
  {
    label: "albums",
    href: "/collect/albums",
    blurb: "A top 10 of all time, out of 10, from a ranking app I built.",
  },
  {
    label: "music",
    href: "/collect/music",
    blurb: "25 songs for every year, with a Spotify link.",
  },
];

function LaneRow({ lane, n }: { lane: Lane; n: number }) {
  const inner = (
    <span className="max-w-[940px] mx-auto px-8 grid min-h-[60px] grid-cols-12 items-baseline gap-x-4 py-3">
      <span className="col-span-2 md:col-span-1 text-[13px] tracking-[0.1em] text-[var(--color-muted)]">
        {String(n).padStart(2, "0")}
      </span>
      <span className="col-span-10 md:col-span-4 text-[28px] font-bold capitalize leading-[1.1] tracking-[-0.03em] text-[var(--color-fg)] group-hover:text-[var(--color-accent)]">
        {lane.label}
      </span>
      <span className="col-span-10 col-start-3 md:col-span-7 md:col-start-auto text-[15px] text-[var(--color-muted)]">
        {lane.blurb}
      </span>
    </span>
  );
  const cls =
    "group block border-b border-[var(--color-border)] transition-colors hover:bg-[var(--color-bg-alt)]";
  return lane.href ? (
    <Link href={lane.href} className={cls}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

const SITE_URL = "https://www.keithrobrien.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Collect",
  description:
    "What Keith O'Brien is watching and listening to: all-time top tens, songs of the year, and favorite films by year.",
  url: `${SITE_URL}/collect`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  author: { "@id": `${SITE_URL}/#person` },
};

export default function CollectPage() {
  const listening = getListening();
  const listeningChanges = getListeningChanges().slice(0, 6);

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <CollectHeader crumb="// collect" title="Collect">
        <p>
          One man&apos;s corpus. The entertainment I love on a year-by-year basis
          and over time. Plus some{" "}
          <Link
            href="/collect/numbers"
            className="text-[var(--color-accent)] underline underline-offset-4"
          >
            fun aggregations
          </Link>
          .
        </p>
      </CollectHeader>

      <nav aria-label="Collect sections in detail" className="border-t border-[var(--color-border)]">
        {LANES.map((lane, i) => (
          <LaneRow key={lane.label} lane={lane} n={i + 1} />
        ))}
      </nav>

      <Container className="py-10">
        <GoatRow />
      </Container>

      <section id="years" className="scroll-mt-16 border-t border-[var(--color-border)]">
        <Container className="py-10">
          <h2 className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
            By year
          </h2>
          <p className="mt-2 text-[15px] text-[var(--color-muted)]">
            Everything I loved in a given year, gathered on one page.
          </p>
          <ul className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
            {getYears().map((y) => (
              <li key={y}>
                <Link
                  href={`/collect/${y}`}
                  className="flex min-h-[48px] items-center justify-center border border-[var(--color-border)] text-[16px] font-bold tracking-[-0.02em] text-[var(--color-fg)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  {y}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/collect/changelog"
            className="mt-6 inline-flex min-h-[44px] items-center text-[14px] text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
          >
            Changelog &rarr;
          </Link>
        </Container>
      </section>

      {listening.playlistId && (
        <div className="border-t border-[var(--color-border)]">
          <Container className="py-10">
            <section aria-labelledby="playlist-heading">
              <h2
                id="playlist-heading"
                className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]"
              >
                Theseus&apos; Playlist
              </h2>
              <p className="mt-4 text-[15px] leading-[1.6] text-[var(--color-muted)] max-w-[580px]">
                {listening.note}
              </p>

              <div className="mt-6 max-w-[580px] rounded-xl overflow-hidden">
                <iframe
                  src={`https://open.spotify.com/embed/playlist/${listening.playlistId}?utm_source=generator&theme=0`}
                  width="100%"
                  height={80}
                  frameBorder={0}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  style={{ borderRadius: 12 }}
                  title="Theseus' Playlist on Spotify"
                />
              </div>

              {listeningChanges.length > 0 && (
                <ul className="mt-6 flex flex-col gap-[10px]">
                  {listeningChanges.map((change, i) => (
                    <li
                      key={i}
                      className="flex items-baseline gap-3 text-[13px]"
                    >
                      <span
                        className={
                          change.type === "added"
                            ? "text-[var(--color-accent)] w-3"
                            : "text-[var(--color-faint)] w-3"
                        }
                      >
                        {change.type === "added" ? "+" : "\u2212"}
                      </span>
                      <span className="flex-1 text-[var(--color-fg)]">
                        {change.title}
                        <span className="text-[var(--color-muted)]">
                          {" "}&middot; {change.artists}
                        </span>
                      </span>
                      <span className="text-[var(--color-faint)] w-[60px] text-right">
                        {new Date(change.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          timeZone: "UTC",
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-8 flex gap-6 text-[13px]">
                <Link
                  href="/collect/changelog"
                  className="inline-flex min-h-[44px] items-center text-[var(--color-muted)] transition-opacity hover:opacity-55"
                >
                  full changelog &rarr;
                </Link>
              </div>
            </section>
          </Container>
        </div>
      )}
    </>
  );
}
