"use client";

import { useBodyClass } from "./use-body-class";
import { useActiveNavigation } from "./use-active-navigation";
import { useCart } from "./use-cart";
import { useHtmlLang } from "./use-html-lang";
import { useImageMagnifier } from "./use-image-magnifier";
import { useProductReveal } from "./use-product-reveal";
import { useReservationForms } from "./use-reservation-forms";
import { useSiteActions } from "./use-site-actions";
import type { Locale } from "@/src/i18n/dictionary";

export default function SiteRuntime({
  bodyClass,
  locale = "vi",
}: {
  bodyClass?: string;
  locale?: Locale;
}) {
  useBodyClass(bodyClass);
  useHtmlLang(locale);
  useActiveNavigation();
  useSiteActions();
  useCart();
  useReservationForms();
  useImageMagnifier();
  useProductReveal();

  return null;
}
