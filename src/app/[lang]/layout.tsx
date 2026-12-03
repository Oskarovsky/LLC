import { SetDocumentLang } from "@/components/SetDocumentLang";
import { requireLocale } from "./dictionaries";

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  const locale = await requireLocale(lang);

  return (
    <div className="site" lang={locale}>
      <SetDocumentLang lang={locale} />
      {children}
    </div>
  );
}
