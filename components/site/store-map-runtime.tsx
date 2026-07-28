"use client";

import { useEffect } from "react";
import type { SiteBranch } from "./site-data-runtime";
import { t, type Locale } from "@/src/i18n/dictionary";

function mapUrl(branch: SiteBranch) {
  const span = branch.mapZoom >= 17 ? 0.004 : branch.mapZoom >= 15 ? 0.01 : 0.025;
  const bbox = [
    branch.longitude - span,
    branch.latitude - span,
    branch.longitude + span,
    branch.latitude + span,
  ].join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${branch.latitude}%2C${branch.longitude}`;
}

export default function StoreMapRuntime({
  branches,
  locale = "vi",
}: {
  branches: SiteBranch[];
  locale?: Locale;
}) {
  useEffect(() => {
    const map = document.querySelector<HTMLElement>("#map");
    const items = Array.from(
      document.querySelectorAll<HTMLElement>(".list_point_store .clickshowmap"),
    );
    if (!map || !branches.length) return;

    const iframe = document.createElement("iframe");
    iframe.className = "branch-map-frame";
    iframe.title = `Bản đồ ${branches[0].name}`;
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.src = mapUrl(branches[0]);
    map.replaceChildren(iframe);

    const cleanups = items.map((item, index) => {
      const branch = branches[index];
      if (!branch) {
        item.style.display = "none";
        return () => undefined;
      }
      item.style.display = "";
      const title = item.querySelector<HTMLElement>(".title_gray");
      const paragraphs = item.querySelectorAll<HTMLParagraphElement>("p");
      if (title) title.textContent = branch.name;
      if (paragraphs[0]) {
        paragraphs[0].textContent = `${t(locale, "addressLabel")} ${branch.address}`;
      }
      if (paragraphs[1]) {
        paragraphs[1].textContent = `${t(locale, "phoneLabel")} ${branch.phone}`;
      }
      item.dataset.branchSlug = branch.slug;

      const selectBranch = (event: Event) => {
        event.preventDefault();
        iframe.src = mapUrl(branch);
        iframe.title = `Bản đồ ${branch.name}`;
        items.forEach((candidate) => candidate.classList.remove("is-active"));
        item.classList.add("is-active");
        map.scrollIntoView({ behavior: "smooth", block: "center" });
      };
      item.addEventListener("click", selectBranch);
      return () => item.removeEventListener("click", selectBranch);
    });
    items[0]?.classList.add("is-active");

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [branches]);

  return null;
}
