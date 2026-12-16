import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TemplatesGrid from "@/components/TemplatesGrid";
import { isLang } from "@/data/site";
import { text } from "@/data/text";

export async function generateMetadata({ params }: PageProps<"/[lang]/templates">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? { title: text[lang].nav.templates } : {};
}

export default async function TemplatesPage({ params }: PageProps<"/[lang]/templates">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = text[lang].templates;

  return (
    <section className="bg-soft">
      <div className="container-page py-14 lg:py-20">
        <h1 className="text-3xl font-bold leading-[1.5] sm:text-4xl sm:leading-[1.5]">{t.title}</h1>
        <p className="mb-8 mt-3 text-lg text-muted">{t.text}</p>
        <TemplatesGrid lang={lang} />
      </div>
    </section>
  );
}
