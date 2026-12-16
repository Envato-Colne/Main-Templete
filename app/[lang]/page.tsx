import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Steps from "@/components/Steps";
import TemplatesGrid from "@/components/TemplatesGrid";
import { isLang } from "@/data/site";
import { text } from "@/data/text";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = text[lang].templates;

  return (
    <>
      <Hero lang={lang} />

      <section className="bg-soft">
        <div className="container-page py-20 lg:py-28">
          <h2 className="text-3xl font-bold leading-[1.5] sm:text-4xl sm:leading-[1.5]">{t.title}</h2>
          <p className="mb-8 mt-3 text-lg text-muted">{t.text}</p>
          <TemplatesGrid lang={lang} limit={6} />
          <div className="mt-14 text-center">
            <Link href={`/${lang}/templates`} className="btn btn-primary">{t.more}</Link>
          </div>
        </div>
      </section>

      <Services lang={lang} />
      <Features lang={lang} />
      <Steps lang={lang} />
      <Faq lang={lang} />
      <Contact lang={lang} />
    </>
  );
}
