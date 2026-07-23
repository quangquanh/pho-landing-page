import type { ReactNode } from "react";
import {
  SiteFooter,
  SiteHeader,
  SiteOverlays,
} from "@/src/generated/content/site-chrome";
import SiteRuntime from "./site-runtime";

type SitePageProps = {
  bodyClass?: string;
  children: ReactNode;
};

/**
 * Boundary between the App Router and markup retained from the original site.
 * New pages should compose normal React components inside this boundary.
 */
export default function SitePage({ bodyClass, children }: SitePageProps) {
  return (
    <>
      <SiteRuntime bodyClass={bodyClass} />
      <SiteHeader />
      {children}
      <SiteFooter />
      <SiteOverlays />
    </>
  );
}
