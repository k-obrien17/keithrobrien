import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { CollectHeader } from "@/components/collect-header";

// Shared pieces of the /collect/numbers pages: page metadata, the header with
// its row of links, and the ranked list.

const PAGES = [
  { slug: "", label: "Overview" },
  { slug: "film-tv", label: "Film & TV" },
  { slug: "music", label: "Music" },
  { slug: "years", label: "Years" },
] as const;

export type NumbersSlug = (typeof PAGES)[number]["slug"];

const pathFor = (slug: NumbersSlug) => (slug ? `/collect/numbers/${slug}` : "/collect/numbers");

export function numbersMetadata(slug: NumbersSlug, title: string, description: string): Metadata {
  const shared = { title: `Keith O'Brien — ${title}`, description, images: ["/collect-share.png"] };
  return {
    title,
    description,
    alternates: { canonical: pathFor(slug) },
    openGraph: { ...shared, url: pathFor(slug), type: "website", siteName: "Keith O'Brien" },
    twitter: { ...shared, card: "summary_large_image" },
  };
}

export function NumbersHeader({
  current,
  title,
  children,
}: {
  current: NumbersSlug;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <CollectHeader crumb={current ? "// collect · numbers" : "// collect"} title={title}>
        <p>{children}</p>
      </CollectHeader>
      <Container className="pb-8">
        <nav aria-label="Numbers pages" className="flex flex-wrap gap-2">
          {PAGES.map((p) => (
            <Link
              key={p.slug}
              href={pathFor(p.slug)}
              aria-current={p.slug === current ? "page" : undefined}
              className={`inline-flex min-h-[44px] flex-auto items-center justify-center whitespace-nowrap border px-2 text-[14px] font-medium transition-colors sm:flex-none sm:px-4 ${
                p.slug === current
                  ? "border-[var(--color-accent)] text-[var(--color-accent)]"
                  : "border-[var(--color-border-btn)] text-[var(--color-fg)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              }`}
            >
              {p.label}
            </Link>
          ))}
        </nav>
      </Container>
    </>
  );
}

export const rowClass = "border-b border-[var(--color-border)] py-3 last:border-b-0";
export const yearLinkClass =
  "inline-flex min-h-[44px] min-w-[44px] items-center font-bold text-[var(--color-fg)] transition-colors hover:text-[var(--color-accent)]";

export function Note({ children }: { children: ReactNode }) {
  return <p className="mb-6 text-[15px] text-[var(--color-muted)]">{children}</p>;
}

/** Name on the left; on the right, the figure it is ranked by and a second one. */
export function RowHead({ name, lead, rest }: { name: string; lead: string; rest?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-[15px] text-[var(--color-fg)]">{name}</span>
      <span className="shrink-0 text-[13px] tabular-nums text-[var(--color-muted)]">
        <span className="font-bold text-[var(--color-accent)]">{lead}</span>
        {rest ? ` · ${rest}` : null}
      </span>
    </div>
  );
}

export function RankList({
  title,
  items,
}: {
  title: string;
  items: { name: string; lead: string; rest?: string; detail?: string }[];
}) {
  return (
    <div>
      <h3 className="text-[20px] font-bold tracking-[-0.03em] text-[var(--color-fg)]">{title}</h3>
      <ol className="mt-3">
        {items.map((i) => (
          <li key={i.name} className={rowClass}>
            <RowHead name={i.name} lead={i.lead} rest={i.rest} />
            {i.detail ? (
              <p className="mt-1 text-[13px] leading-[1.5] text-[var(--color-muted)]">{i.detail}</p>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
