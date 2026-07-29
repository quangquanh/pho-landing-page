"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IconCheck, IconChevronDown, IconGlobe } from "./thoi-bao-icons";
import type { Locale } from "@/src/i18n/dictionary";

const LANGUAGES: { locale: Locale; label: string; short: string }[] = [
  { locale: "vi", label: "Tiếng Việt", short: "VI" },
  { locale: "en", label: "English", short: "EN" },
];

export default function LanguageSwitcher({ locale = "vi" }: { locale?: Locale }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const hrefFor = (target: Locale) => {
    const withoutPrefix = pathname === "/en" || pathname.startsWith("/en/")
      ? pathname.slice(3) || "/"
      : pathname;
    if (target === "vi") return withoutPrefix;
    return withoutPrefix === "/" ? "/en" : `/en${withoutPrefix}`;
  };

  const current = LANGUAGES.find((item) => item.locale === locale) ?? LANGUAGES[0];

  return (
    <div className="tb-lang" ref={rootRef}>
      <button
        type="button"
        className="tb-lang-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <IconGlobe size={15} />
        <span>{current.short}</span>
        <IconChevronDown size={10} />
      </button>
      {open && (
        <ul className="tb-lang-menu" role="listbox">
          {LANGUAGES.map((item) => (
            <li key={item.locale} role="option" aria-selected={item.locale === locale}>
              <Link href={hrefFor(item.locale)} onClick={() => setOpen(false)}>
                <span>{item.label}</span>
                {item.locale === locale && <IconCheck size={12} />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
