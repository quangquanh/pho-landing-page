"use client";

import { useEffect } from "react";
import type { Locale } from "@/src/i18n/dictionary";

export function useHtmlLang(locale: Locale) {
  useEffect(() => {
    const previousLang = document.documentElement.lang;
    document.documentElement.lang = locale;

    return () => {
      document.documentElement.lang = previousLang;
    };
  }, [locale]);
}
