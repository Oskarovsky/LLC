import Link from "next/link";
import { brand, type Locale } from "@/config/brand";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export function Header({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const other: Locale = lang === "pl" ? "en" : "pl";

  return (
    <header className="site-header">
      <Link href={`/${lang}`} className="brand-mark" aria-label={brand.name}>
        <span className="brand-mark__name">{brand.name}</span>
        <span className="brand-mark__tag">{brand.tag}</span>
      </Link>

      <nav className="site-nav" aria-label="Primary">
        <a href="#method">{dict.nav.method}</a>
        <a href="#work">{dict.nav.work}</a>
        <a href="#contact">{dict.nav.contact}</a>
        <Link href={`/${other}`} className="lang-switch" hrefLang={other}>
          {dict.nav.langOther}
        </Link>
      </nav>
    </header>
  );
}
