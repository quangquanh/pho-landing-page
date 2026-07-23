"use client";

import { useEffect } from "react";
import {
  addCartItem,
  getCart,
  type Cart,
} from "@/src/client/api";
import { showToast } from "./toast";

export const CART_UPDATED_EVENT = "dau:cart-updated";

function formatPrice(value: number) {
  return new Intl.NumberFormat("vi-VN").format(value);
}

export function publishCart(cart: Cart) {
  window.dispatchEvent(new CustomEvent(CART_UPDATED_EVENT, { detail: cart }));
}

function renderMiniCart(cart: Cart) {
  document.querySelectorAll<HTMLElement>(".number_item").forEach((element) => {
    element.textContent = String(cart.itemCount);
  });

  const container = document.querySelector<HTMLElement>(".cart_info");
  if (!container) return;

  const title = document.createElement("h3");
  title.className = "title_red";
  title.textContent = "Giỏ hàng ";
  const count = document.createElement("span");
  count.className = "pull-right";
  count.textContent = `(${cart.itemCount} món)`;
  title.appendChild(count);

  if (!cart.items.length) {
    const empty = document.createElement("p");
    empty.className = "woocommerce-mini-cart__empty-message";
    empty.textContent = "Giỏ hàng đang trống.";
    container.replaceChildren(title, empty);
    return;
  }

  const list = document.createElement("ul");
  list.className = "woocommerce-mini-cart cart_list product_list_widget";
  cart.items.forEach((item) => {
    const row = document.createElement("li");
    row.textContent = `${item.product.name} × ${item.quantity} — ${formatPrice(item.lineTotal)} ₫`;
    list.appendChild(row);
  });
  const total = document.createElement("p");
  total.className = "woocommerce-mini-cart__total total";
  total.textContent = `Tổng: ${formatPrice(cart.total)} ₫`;
  const link = document.createElement("a");
  link.href = "/gio-hang";
  link.className = "button wc-forward";
  link.textContent = "Xem giỏ hàng";
  container.replaceChildren(title, list, total, link);
}

function productSlug(element: HTMLElement) {
  if (element.dataset.productSlug) return element.dataset.productSlug;
  const href = element instanceof HTMLAnchorElement ? element.href : "";
  const match = (href || window.location.pathname).match(/\/san-pham\/([^/?#]+)/);
  return match?.[1] ? decodeURIComponent(match[1]) : null;
}

function quantityFor(element: HTMLElement) {
  const input = element
    .closest("form")
    ?.querySelector<HTMLInputElement>('input[name="quantity"]');
  const quantity = Number(input?.value ?? "1");
  return Number.isInteger(quantity) && quantity > 0 ? Math.min(quantity, 100) : 1;
}

export function useCart() {
  useEffect(() => {
    let active = true;
    const buttons = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".add_to_cart_button, .ajax_add_to_cart, .single_add_to_cart_button",
      ),
    );
    const cartForms = Array.from(document.querySelectorAll<HTMLFormElement>("form.cart"));

    const add = async (element: HTMLElement) => {
      const slug = productSlug(element);
      if (!slug) {
        showToast("Không xác định được sản phẩm. Vui lòng mở trang chi tiết món.");
        return;
      }

      element.setAttribute("aria-busy", "true");
      try {
        const { data } = await addCartItem(slug, quantityFor(element));
        if (!active) return;
        renderMiniCart(data);
        publishCart(data);
        showToast(`Đã thêm món vào giỏ hàng (${data.itemCount} món).`);
      } catch (error) {
        showToast(error instanceof Error ? error.message : "Không thể thêm vào giỏ hàng.");
      } finally {
        element.removeAttribute("aria-busy");
      }
    };

    const buttonHandlers = buttons.map((button) => {
      const handler = (event: Event) => {
        event.preventDefault();
        void add(button);
      };
      button.addEventListener("click", handler);
      return () => button.removeEventListener("click", handler);
    });

    const formHandlers = cartForms.map((form) => {
      const handler = (event: SubmitEvent) => {
        event.preventDefault();
        const submitter =
          event.submitter instanceof HTMLElement
            ? event.submitter
            : form.querySelector<HTMLElement>(
                ".single_add_to_cart_button, .add_to_cart_button",
              );
        if (submitter) void add(submitter);
      };
      form.addEventListener("submit", handler);
      return () => form.removeEventListener("submit", handler);
    });

    void getCart()
      .then(({ data }) => {
        if (active) {
          renderMiniCart(data);
          publishCart(data);
        }
      })
      .catch(() => undefined);

    const syncMiniCart = (event: Event) => {
      const cart = (event as CustomEvent<Cart>).detail;
      if (cart) renderMiniCart(cart);
    };
    window.addEventListener(CART_UPDATED_EVENT, syncMiniCart);

    return () => {
      active = false;
      window.removeEventListener(CART_UPDATED_EVENT, syncMiniCart);
      buttonHandlers.forEach((remove) => remove());
      formHandlers.forEach((remove) => remove());
    };
  }, []);
}
