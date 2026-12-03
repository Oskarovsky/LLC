import { brand } from "@/config/brand";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section className="hero" aria-labelledby="brand-hero">
      <div className="hero__plane" aria-hidden />
      <div className="hero__inner">
        <p id="brand-hero" className="hero__brand">
          {brand.name}
        </p>
        <h1 className="hero__line">{dict.hero.line}</h1>
        <p className="hero__support">{dict.hero.support}</p>
        <div className="hero__cta">
          <a className="btn btn--primary" href="#contact">
            {dict.hero.ctaPrimary}
          </a>
          <a className="btn btn--ghost" href="#work">
            {dict.hero.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}
