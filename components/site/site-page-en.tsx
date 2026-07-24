import type { ReactNode } from "react";
import { SiteFooterEn, SiteHeaderEn, SiteOverlaysEn } from "./site-chrome-en";
import SiteRuntime from "./site-runtime";

type SitePageEnProps = {
  bodyClass?: string;
  children: ReactNode;
};

export default function SitePageEn({ bodyClass, children }: SitePageEnProps) {
  return (
    <>
      <SiteRuntime bodyClass={bodyClass} />
      <SiteHeaderEn />
      {children}
      <SiteFooterEn />
      <SiteOverlaysEn />
    </>
  );
}
