import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/container";

/**
 * Shared page header for /collect surfaces (Night look): a small uppercase
 * trail, a large tight H1, and an optional lede. The trail is passed in the
 * old "// collect · music" form and shown as "Collect / Music", each part
 * linking back to its section unless it is the page being shown.
 */
const SECTIONS: Record<string, string> = {
  collect: "/collect",
  music: "/collect/music",
  watching: "/collect/watching",
  numbers: "/collect/numbers",
};

export function CollectHeader({
  crumb,
  title,
  children,
}: {
  crumb: string;
  title: string;
  children?: ReactNode;
}) {
  const trail = crumb.replace(/^\/\/\s*/, "").split(" · ");
  return (
    <Container className="pt-12 md:pt-16 pb-12">
      <p className="mb-1 flex min-h-[44px] items-center text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
        {trail.map((part, i) => {
          const isThisPage = i === trail.length - 1 && part === title.toLowerCase();
          const href = isThisPage ? undefined : SECTIONS[part];
          return (
            <Fragment key={part}>
              {i > 0 ? <span className="mx-2">/</span> : null}
              {href ? (
                <Link
                  href={href}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center transition-colors hover:text-[var(--color-accent)]"
                >
                  {part}
                </Link>
              ) : (
                <span>{part}</span>
              )}
            </Fragment>
          );
        })}
      </p>
      <h1 className="text-[clamp(56px,13vw,112px)] font-bold leading-[0.86] tracking-[-0.055em] text-[var(--color-fg)]">
        {title}
      </h1>
      {children ? <div className="prose mt-8">{children}</div> : null}
    </Container>
  );
}
