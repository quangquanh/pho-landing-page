"use client";

import { useBodyClass } from "./use-body-class";
import { useActiveNavigation } from "./use-active-navigation";
import { useCart } from "./use-cart";
import { useImageMagnifier } from "./use-image-magnifier";
import { useProductReveal } from "./use-product-reveal";
import { useReservationForms } from "./use-reservation-forms";
import { useSiteActions } from "./use-site-actions";

export default function SiteRuntime({ bodyClass }: { bodyClass?: string }) {
  useBodyClass(bodyClass);
  useActiveNavigation();
  useSiteActions();
  useCart();
  useReservationForms();
  useImageMagnifier();
  useProductReveal();

  return null;
}
