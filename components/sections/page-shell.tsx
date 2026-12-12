"use client";

import type { ReactNode } from "react";
import {
  Disclosures,
  FloatingActions,
  SiteFooter,
  SiteHeader,
  TopBar,
} from "@/components/sections/page-sections";

export function PageShell({
  children,
  showDisclosures = true,
}: {
  children: ReactNode;
  showDisclosures?: boolean;
}) {
  return (
    <>
      <TopBar />
      <SiteHeader />
      <main>
        {children}
        {showDisclosures && <Disclosures />}
      </main>
      <SiteFooter />
      <FloatingActions />
    </>
  );
}
