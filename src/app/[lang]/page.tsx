import type { Metadata } from "next";
import { Atmosphere } from "@/components/Atmosphere";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Method } from "@/components/Method";
import { Portfolio } from "@/components/Portfolio";
import { locales, type Locale } from "@/config/brand";
import { getDictionary, requireLocale } from "./dictionaries";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const dict = await getDictionary(lang as Locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: {
        pl: "/pl",
        en: "/en",
      },
    },
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const locale = await requireLocale(lang);
  const dict = await getDictionary(locale);

  return (
    <>
      <Atmosphere />
      <Header lang={locale} dict={dict} />
      <main>
        <Hero dict={dict} />
        <Method dict={dict} />
        <Portfolio dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
