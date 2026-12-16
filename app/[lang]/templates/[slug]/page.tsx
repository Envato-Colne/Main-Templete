import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import TemplateCard from "@/components/TemplateCard";
import TemplatePreview from "@/components/TemplatePreview";
import { isLang, whatsappLink } from "@/data/site";
import { getCategory, templates } from "@/data/templates";
import { text } from "@/data/text";

// الصفحات دي ثابتة ومبنية جاهزة، فمش محتاجين شاشة تحميل (Suspense)
export const instant = false;

export function generateStaticParams() {
  return templates.map((template) => ({ slug: template.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/templates/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const template = templates.find((item) => item.slug === slug);
  if (!template || !isLang(lang)) return {};
  return { title: template.name[lang], description: template.description[lang] };
}

export default async function TemplatePage({ params }: PageProps<"/[lang]/templates/[slug]">) {
  const { lang, slug } = await params;
  const template = templates.find((item) => item.slug === slug);
  if (!template || !isLang(lang)) notFound();

  const t = text[lang].details;
  const category = getCategory(template.category);

  // قوالب نفس النشاط الأول، وبعدها الباقي
  const others = templates.filter((item) => item.slug !== slug);
  const related = [
    ...others.filter((item) => item.category === template.category),
    ...others.filter((item) => item.category !== template.category),
  ].slice(0, 3);

  const lists = [
    { title: t.pages, items: category.pages[lang] },
    { title: t.features, items: category.features[lang] },
  ];

  return (
    <>
      <div className="container-page py-10 lg:py-14">
        <Link href={`/${lang}/templates`} className="font-medium text-primary underline underline-offset-8">{t.back}</Link>

        <div className="mt-8 grid items-start gap-12 lg:grid-cols-[1.7fr_1fr]">
          <TemplatePreview template={template} lang={lang} />

          <div>
            <p className="text-muted">{category.label[lang]}</p>
            <h1 className="mt-1 text-4xl font-bold leading-[1.4]">{template.name[lang]}</h1>
            <p className="mt-4 text-lg leading-8 text-muted">{template.description[lang]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink(`${t.orderMessage} "${template.name[lang]}"`)} target="_blank" rel="noopener" className="btn btn-primary">{t.order}</a>
              {template.demo && <a href={template.demo} target="_blank" rel="noopener" className="btn btn-outline">{t.demo}</a>}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-12 border-t border-line pt-12 md:grid-cols-2">
          {lists.map((list) => (
            <div key={list.title}>
              <h2 className="text-2xl font-semibold">{list.title}</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {list.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Icon name="check" className="mt-0.5 size-5 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-soft">
        <div className="container-page py-16 lg:py-20">
          <h2 className="text-3xl font-bold leading-[1.5]">{t.related}</h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <TemplateCard key={item.slug} template={item} lang={lang} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
