"use client";

import { useEffect } from "react";

export function useBodyClass(bodyClass?: string) {
  useEffect(() => {
    if (!bodyClass) return;

    const previousBodyClass = document.body.className;
    document.body.className = bodyClass.replace("woocommerce-no-js", "woocommerce-js");

    return () => {
      document.body.className = previousBodyClass;
    };
  }, [bodyClass]);
}
