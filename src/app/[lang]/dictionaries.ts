import { notFound } from "next/navigation";
import type { Locale } from "@/config/brand";
import { locales } from "@/config/brand";

const dictionaries = {
  pl: () => import("./dictionaries/pl.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
};

export type Dictionary = Awaited<ReturnType<(typeof dictionaries)["pl"]>>;

export const hasLocale = (locale: string): locale is Locale =>
  (locales as readonly string[]).includes(locale);

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}

export async function requireLocale(locale: string): Promise<Locale> {
  if (!hasLocale(locale)) notFound();
  return locale;
}
