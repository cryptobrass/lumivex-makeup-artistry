import type { PropsWithChildren } from "react";
import { SiteFooter } from "./SiteFooter";
import { StickyNav } from "./StickyNav";

export function SiteLayout({
  children,
  showStudioDetails = true,
}: PropsWithChildren<{ showStudioDetails?: boolean }>) {
  return (
    <main className="overflow-x-hidden">
      <StickyNav />
      {children}
      <SiteFooter showStudioDetails={showStudioDetails} />
    </main>
  );
}
