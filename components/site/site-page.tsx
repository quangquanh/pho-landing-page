import type { ReactNode } from "react";
import {
  SiteFooter,
  SiteHeader,
  SiteOverlays,
} from "@/src/generated/content/site-chrome";
import SiteRuntime from "./site-runtime";
import SiteDataRuntime from "./site-data-runtime";
import {
  getSiteSettings,
  listBranches,
  listNavigation,
} from "@/src/server/repositories/site";

type SitePageProps = {
  bodyClass?: string;
  children: ReactNode;
};

/**
 * Boundary between the App Router and markup retained from the original site.
 * New pages should compose normal React components inside this boundary.
 */
export default async function SitePage({ bodyClass, children }: SitePageProps) {
  const [branches, navigation, footerNavigation, settings] = await Promise.all([
    listBranches({ published: true }),
    listNavigation("primary", { published: true }),
    listNavigation("footer", { published: true }),
    getSiteSettings(),
  ]);

  return (
    <>
      <SiteRuntime bodyClass={bodyClass} />
      <SiteDataRuntime
        branches={branches}
        navigation={navigation}
        footerNavigation={footerNavigation}
        settings={settings}
      />
      <SiteHeader />
      {children}
      <SiteFooter />
      <SiteOverlays />
    </>
  );
}
