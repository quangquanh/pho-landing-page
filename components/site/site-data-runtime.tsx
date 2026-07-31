"use client";

import { useEffect } from "react";

export type SiteBranch = {
  slug: string;
  name: string;
  address: string;
  phone: string;
  latitude: number;
  longitude: number;
  mapZoom: number;
};

export default function SiteDataRuntime({ branches }: { branches: SiteBranch[] }) {
  useEffect(() => {
    document
      .querySelectorAll<HTMLSelectElement>('select[name="branch"]')
      .forEach((select) => {
        if (select.closest("#book_now")) return;
        const current = select.value;
        select.replaceChildren(
          ...branches.map((branch) => {
            const option = document.createElement("option");
            option.value = branch.name;
            option.textContent = branch.name;
            return option;
          }),
        );
        if (branches.some((branch) => branch.name === current)) {
          select.value = current;
        }
      });
  }, [branches]);

  return null;
}
