/** Single place to rename the company later. */
export const brand = {
  name: "DevOne",
  tag: "LLC",
  email: "hello@devone.dev",
  foundedLabel: "2027",
  githubOrg: "Oskarovsky",
} as const;

export const locales = ["pl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pl";
