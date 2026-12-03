import { brand } from "@/config/brand";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="site-footer">
      <span className="site-footer__brand">{brand.name}</span>
      <span>
        © {brand.foundedLabel} {brand.name}. {dict.footer.rights}
      </span>
    </footer>
  );
}
