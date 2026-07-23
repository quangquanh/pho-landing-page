"use client";

import { useEffect } from "react";

export function useImageMagnifier() {
  useEffect(() => {
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    const images = Array.from(
      document.querySelectorAll<HTMLImageElement>("img.zoom, .content_editor img"),
    );
    const cleanupMagnifiers: Array<() => void> = [];

    images.forEach((image) => {
      if (image.parentElement?.classList.contains("magnify")) return;

      const parent = image.parentElement;
      if (!parent) return;

      const wrapper = document.createElement("div");
      wrapper.className = "magnify clone-magnify";
      const lens = document.createElement("div");
      lens.className = "magnify-lens clone-magnify-lens";
      lens.setAttribute("aria-hidden", "true");

      parent.insertBefore(wrapper, image);
      wrapper.append(lens, image);

      const positionLens = (event: PointerEvent) => {
        const rect = image.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const lensWidth = lens.offsetWidth || 200;
        const lensHeight = lens.offsetHeight || 200;
        const source = image.currentSrc || image.src;
        const scaleX = Math.max(image.naturalWidth / rect.width, 1.7);
        const scaleY = Math.max(image.naturalHeight / rect.height, 1.7);

        lens.style.left = `${x - lensWidth / 2}px`;
        lens.style.top = `${y - lensHeight / 2}px`;
        lens.style.backgroundImage = `url("${source}")`;
        lens.style.backgroundSize = `${rect.width * scaleX}px ${rect.height * scaleY}px`;
        lens.style.backgroundPosition = `${-(x * scaleX - lensWidth / 2)}px ${-(y * scaleY - lensHeight / 2)}px`;
        lens.style.display = "block";
      };

      const hideLens = () => {
        lens.style.display = "none";
      };

      wrapper.addEventListener("pointerenter", positionLens);
      wrapper.addEventListener("pointermove", positionLens);
      wrapper.addEventListener("pointerleave", hideLens);

      cleanupMagnifiers.push(() => {
        wrapper.removeEventListener("pointerenter", positionLens);
        wrapper.removeEventListener("pointermove", positionLens);
        wrapper.removeEventListener("pointerleave", hideLens);
        parent.insertBefore(image, wrapper);
        wrapper.remove();
      });
    });

    return () => {
      cleanupMagnifiers.forEach((cleanup) => cleanup());
    };
  }, []);
}
