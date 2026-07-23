"use client";

import { useEffect } from "react";

export function useProductReveal() {
  useEffect(() => {
    const productDetail = document.querySelector<HTMLElement>("#scroll_show");
    if (!productDetail) return;

    const revealTimers: number[] = [];
    const revealProductDetails = () => {
      if (productDetail.dataset.revealed === "true") return;
      productDetail.dataset.revealed = "true";

      const revealGroups = [
        productDetail.querySelectorAll<HTMLElement>(".text_animate"),
        productDetail.querySelectorAll<HTMLElement>(".right-top img"),
        productDetail.querySelectorAll<HTMLElement>(".left-bottom img"),
        productDetail.querySelectorAll<HTMLElement>(".right-bottom img"),
      ];

      revealGroups.forEach((group, index) => {
        const timer = window.setTimeout(() => {
          group.forEach((element) => element.classList.add("animated", "clone-revealed"));
        }, 180 + index * 260);
        revealTimers.push(timer);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) revealProductDetails();
      },
      { rootMargin: "0px 0px -12%", threshold: 0.12 },
    );

    observer.observe(productDetail);

    return () => {
      observer.disconnect();
      revealTimers.forEach((timer) => window.clearTimeout(timer));
      delete productDetail.dataset.revealed;
    };
  }, []);
}
