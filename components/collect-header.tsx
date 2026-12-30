import type { ReactNode } from "react";
import { Container } from "@/components/container";

/**
 * Shared page header for /collect surfaces (Night look): a small uppercase
 * trail, a large tight H1, and an optional lede. The trail is passed in the
 * old "// collect · music" form and shown as "Collect / Music".
 */
export function CollectHeader({
  crumb,
  title,
  children,
}: {
  crumb: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <Container className="pt-12 md:pt-16 pb-12">
      <p className="mb-5 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
        {crumb.replace(/^\/\/\s*/, "").split(" · ").join(" / ")}
      </p>
      <h1 className="text-[clamp(56px,13vw,112px)] font-bold leading-[0.86] tracking-[-0.055em] text-[var(--color-fg)]">
        {title}
      </h1>
      {children ? <div className="prose mt-8">{children}</div> : null}
    </Container>
  );
}
