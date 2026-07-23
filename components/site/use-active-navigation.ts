"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function normalizePathname(pathname: string) {
  if (pathname === "/") return pathname;
  return pathname.replace(/\/+$/, "");
}

export function useActiveNavigation() {
  const pathname = usePathname();

  useEffect(() => {
    const currentPath = normalizePathname(pathname);
    const links = document.querySelectorAll<HTMLAnchorElement>(
      "#menu-menu-chinh a, #menu-menu-footer a",
    );

    links.forEach((link) => {
      const item = link.closest("li");
      if (!item) return;

      const targetPath = normalizePathname(new URL(link.href, window.location.origin).pathname);
      const isCurrent = targetPath === currentPath;

      item.classList.toggle("current-menu-item", isCurrent);
      item.classList.toggle("current_page_item", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }, [pathname]);
}
