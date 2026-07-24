"use client";

import { useEffect } from "react";
import { showToast } from "./toast";

export function useSiteActions() {
  useEffect(() => {
    const menu = document.querySelector<HTMLElement>(".menu_site");
    const navigation = document.querySelector<HTMLElement>(".nav_primary");
    const cartButton = document.querySelector<HTMLElement>(".cart_mini");
    const cart = document.querySelector<HTMLElement>(".cart_info");
    const modalTriggers = Array.from(
      document.querySelectorAll<HTMLElement>('[data-toggle="modal"][data-target^="#"]'),
    );
    const modals = Array.from(document.querySelectorAll<HTMLElement>(".modal[id]"));
    const closeButtons = modals.map((modal) => ({
      modal,
      button: modal.querySelector<HTMLElement>(".close"),
    }));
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

    const closeModal = (modal: HTMLElement) => {
      modal.classList.remove("show");
      modal.style.display = "none";
      modal.removeAttribute("aria-modal");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    };

    const openModal = (modal: HTMLElement) => {
      modal.classList.add("show");
      modal.style.display = "block";
      modal.setAttribute("aria-modal", "true");
      modal.removeAttribute("aria-hidden");
      document.body.classList.add("modal-open");
    };

    const handleTriggerClick = (event: Event) => {
      const trigger = event.currentTarget as HTMLElement;
      const targetSelector = trigger.getAttribute("data-target");
      const modal = targetSelector ? document.querySelector<HTMLElement>(targetSelector) : null;
      if (!modal) return;
      event.preventDefault();
      openModal(modal);
    };

    const handleCloseClick = (event: Event) => {
      const button = event.currentTarget as HTMLElement;
      const modal = button.closest<HTMLElement>(".modal[id]");
      if (modal) closeModal(modal);
    };

    const handleBackdropClick = (event: Event) => {
      if (event.target instanceof HTMLElement && event.target.classList.contains("modal")) {
        closeModal(event.target);
      }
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
    modalTriggers.forEach((trigger) => trigger.addEventListener("click", handleTriggerClick));
    closeButtons.forEach(({ button }) => button?.addEventListener("click", handleCloseClick));
    modals.forEach((modal) => modal.addEventListener("click", handleBackdropClick));
    commerceForms.forEach((form) => form.addEventListener("submit", submitCommerce));
    pendingLinks.forEach((link) => link.addEventListener("click", showPending));

    return () => {
      menu?.removeEventListener("click", toggleMenu);
      document.removeEventListener("click", closeMenu);
      cartButton?.removeEventListener("click", toggleCart);
      modalTriggers.forEach((trigger) => trigger.removeEventListener("click", handleTriggerClick));
      closeButtons.forEach(({ button }) => button?.removeEventListener("click", handleCloseClick));
      modals.forEach((modal) => modal.removeEventListener("click", handleBackdropClick));
      commerceForms.forEach((form) => form.removeEventListener("submit", submitCommerce));
      pendingLinks.forEach((link) => link.removeEventListener("click", showPending));
    };
  }, []);
}
