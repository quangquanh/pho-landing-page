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

export type SiteNavigationItem = {
  id: number;
  label: string;
  href: string;
  newTab: boolean;
};

export default function SiteDataRuntime({
  branches,
  navigation,
  footerNavigation,
  settings,
}: {
  branches: SiteBranch[];
  navigation: SiteNavigationItem[];
  footerNavigation: SiteNavigationItem[];
  settings: Record<string, string>;
}) {
  useEffect(() => {
    const renderNavigation = (selector: string, items: SiteNavigationItem[]) => {
      const navigationRoot = document.querySelector(selector);
      if (!navigationRoot || !items.length) return;
      navigationRoot.replaceChildren(
        ...items.map((item) => {
          const li = document.createElement("li");
          li.className = "menu-item menu-item-type-custom";
          const anchor = document.createElement("a");
          anchor.href = item.href;
          anchor.textContent = item.label;
          if (item.newTab) {
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
          }
          li.append(anchor);
          return li;
        }),
      );
    };
    renderNavigation("#menu-menu-chinh", navigation);
    renderNavigation("#menu-menu-footer", footerNavigation);

    const address = document.querySelector<HTMLElement>(".address_head_site");
    if (address && settings.company_address) {
      address.replaceChildren();
      const label = document.createElement("span");
      label.textContent = "Địa chỉ:";
      address.append(label, ` ${settings.company_address}`);
    }
    const phone = document.querySelector<HTMLElement>(".phone_head_site");
    if (phone && settings.company_phone) {
      phone.replaceChildren();
      const label = document.createElement("span");
      label.textContent = "Điện thoại:";
      phone.append(label, ` ${settings.company_phone}`);
    }
    const email = document.querySelector<HTMLElement>(".email_head_site");
    if (email && settings.company_email) {
      email.replaceChildren();
      const label = document.createElement("span");
      label.textContent = "Email:";
      email.append(label, ` ${settings.company_email}`);
    }

    const companyName = document.querySelector<HTMLElement>(
      ".footer_info .order-1 .title_gray",
    );
    if (companyName && settings.company_name) {
      companyName.textContent = settings.company_name;
    }
    document
      .querySelectorAll<HTMLElement>(".footer_info .order-1 p")
      .forEach((paragraph) => {
        const labelText = paragraph.querySelector("span")?.textContent?.trim();
        const values: Record<string, string | undefined> = {
          "Địa chỉ:": settings.company_address,
          "Điện thoại:": settings.company_phone,
          "Email:": settings.company_email,
          "Số chứng nhận đăng ký kinh doanh:": settings.company_tax_code,
        };
        const value = labelText ? values[labelText] : undefined;
        if (!labelText || !value) return;
        paragraph.replaceChildren();
        const label = document.createElement("span");
        label.textContent = labelText;
        paragraph.append(label, ` ${value}`);
      });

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
  }, [branches, footerNavigation, navigation, settings]);

  return null;
}
