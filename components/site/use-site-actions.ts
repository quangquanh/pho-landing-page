"use client";

import { useEffect } from "react";
import { showToast } from "./toast";

export function useSiteActions() {
  useEffect(() => {
    const menu = document.querySelector<HTMLElement>(".menu_site");
    const navigation = document.querySelector<HTMLElement>(".nav_primary");
    const cartButton = document.querySelector<HTMLElement>(".cart_mini");
    const cart = document.querySelector<HTMLElement>(".cart_info");
    const orderButton = document.querySelector<HTMLElement>(".order_cta a");
    const modal = document.querySelector<HTMLElement>("#order_form");
    const closeButton = modal?.querySelector<HTMLElement>(".close");
    const commerceForms = Array.from(
      document.querySelectorAll<HTMLFormElement>(
        "form.woocommerce-form-login, form.woocommerce-form-register, form.lost_reset_password",
      ),
    );
    const pendingLinks = Array.from(
      document.querySelectorAll<HTMLElement>("[data-clone-backend-pending]"),
    );

    const closeMenu = () => {
      if (navigation) navigation.style.display = "none";
    };

    const toggleMenu = (event: Event) => {
      if ((event.target as Element).closest(".nav_primary a")) return;
      event.stopPropagation();
      if (navigation) {
        navigation.style.display = navigation.style.display === "block" ? "none" : "block";
      }
    };

    const toggleCart = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
      if (cart) cart.style.display = cart.style.display === "block" ? "none" : "block";
    };

    const closeModal = () => {
      if (!modal) return;
      modal.classList.remove("show");
      modal.style.display = "none";
      modal.removeAttribute("aria-modal");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    };

    const openModal = (event: Event) => {
      event.preventDefault();
      if (!modal) return;
      modal.classList.add("show");
      modal.style.display = "block";
      modal.setAttribute("aria-modal", "true");
      modal.removeAttribute("aria-hidden");
      document.body.classList.add("modal-open");
    };

    const closeModalFromBackdrop = (event: Event) => {
      if (event.target === modal) closeModal();
    };

    const preventWithMessage = (message: string) => (event: Event) => {
      event.preventDefault();
      showToast(message);
    };

    const submitCommerce = preventWithMessage(
      "Giao diện đã được clone — thao tác này sẽ hoạt động sau khi nối backend và SQLite.",
    );
    const showPending = preventWithMessage(
      "Trang này cần backend và sẽ được hoàn thiện ở bước tiếp theo.",
    );

    menu?.addEventListener("click", toggleMenu);
    document.addEventListener("click", closeMenu);
    cartButton?.addEventListener("click", toggleCart);
    orderButton?.addEventListener("click", openModal);
    closeButton?.addEventListener("click", closeModal);
    modal?.addEventListener("click", closeModalFromBackdrop);
    commerceForms.forEach((form) => form.addEventListener("submit", submitCommerce));
    pendingLinks.forEach((link) => link.addEventListener("click", showPending));

    return () => {
      menu?.removeEventListener("click", toggleMenu);
      document.removeEventListener("click", closeMenu);
      cartButton?.removeEventListener("click", toggleCart);
      orderButton?.removeEventListener("click", openModal);
      closeButton?.removeEventListener("click", closeModal);
      modal?.removeEventListener("click", closeModalFromBackdrop);
      commerceForms.forEach((form) => form.removeEventListener("submit", submitCommerce));
      pendingLinks.forEach((link) => link.removeEventListener("click", showPending));
    };
  }, []);
}
