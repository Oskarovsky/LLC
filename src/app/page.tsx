import { redirect } from "next/navigation";
import { defaultLocale } from "@/config/brand";

/** Fallback if proxy does not run (e.g. static export edge cases). */
export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
