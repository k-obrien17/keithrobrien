import type { ReactNode } from "react";
import { CollectNav } from "@/components/collect-nav";

export default function CollectLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <CollectNav />
      {children}
    </>
  );
}
