import type { ReactNode } from "react";
import {
  SiteFooter,
  SiteHeader,
  SiteOverlays,
} from "@/src/generated/content/site-chrome";
import SiteRuntime from "./site-runtime";
import SiteDataRuntime from "./site-data-runtime";
import type { Locale } from "@/src/i18n/dictionary";
import { listBranches } from "@/src/server/repositories/site";

type SitePageProps = {
  bodyClass?: string;
  locale?: Locale;
  children: ReactNode;
};

/**
 * Boundary between the App Router and markup retained from the original site.
 * New pages should compose normal React components inside this boundary.
 */
export default async function SitePage({
  bodyClass,
  locale = "vi",
  children,
}: SitePageProps) {
  const branches = await listBranches({ published: true });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3002";
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Bún Quê Cô Nga",
    url: siteUrl,
    logo: `${siteUrl}/apps/uploads/2018/09/logo.png`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteRuntime bodyClass={bodyClass} locale={locale} />
      <SiteDataRuntime branches={branches} />
      <SiteHeader locale={locale} />
      {children}
      <SiteFooter locale={locale} />
      <SiteOverlays locale={locale} />
    </>
  );
}
