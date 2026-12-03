"use client";

import { useEffect } from "react";
import type { Locale } from "@/config/brand";

export function SetDocumentLang({ lang }: { lang: Locale }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
