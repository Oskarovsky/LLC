import Link from "next/link";
import { defaultLocale } from "@/config/brand";

/** Fallback when `/` is hit without nginx redirect. */
export default function RootPage() {
  const href = `/${defaultLocale}/`;
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <p>
        <Link href={href}>DevOne →</Link>
      </p>
    </main>
  );
}
