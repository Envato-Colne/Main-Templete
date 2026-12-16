import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import Icon from "@/components/Icon";
import TemplateCard from "@/components/TemplateCard";
import TemplateGallery from "@/components/TemplateGallery";
import { whatsappLink } from "@/data/site";
import { templates } from "@/data/templates";

export function generateStaticParams() {
  return templates.map((template) => ({ slug: template.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/templates/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!templates.some((item) => item.slug === slug)) return {};
  const t = await getTranslations(`items.${slug}`);
  return { title: t("name"), description: t("description") };
}

export default async function TemplatePage({
  params,
}: PageProps<"/templates/[slug]">) {
  const { slug } = await params;
  const template = templates.find((item) => item.slug === slug);
  if (!template) notFound();

  const t = await getTranslations("details");
  const item = await getTranslations(`items.${slug}`);
  const category = await getTranslations(`categories.${template.category}`);

  const others = templates.filter((other) => other.slug !== slug);
  const related = [
    ...others.filter((other) => other.category === template.category),
    ...others.filter((other) => other.category !== template.category),
  ].slice(0, 3);

  const lists = [
    {
      title: t("pages"),
      items: item.raw("pages") as string[],
    },
    {
      title: t("features"),
      items: item.raw("features") as string[],
    },
  ];

  const languages = template.languages
    .map((language) => t(language === "ar" ? "arabic" : "english"))
    .join(" + ");

  return (
    <div data-dark className="border-b border-white/10 bg-navy text-white">
      <div className="container-page pb-8 pt-28 lg:pb-10">
        <Link
          href="/templates"
          className="inline-flex items-center gap-3 font-medium hover:text-[#b9c6ff]"
        >
          <span className="grid size-10 place-items-center rounded-full bg-[#1c2350]">
            <Icon name="close" className="size-5" />
          </span>
          {t("back")}
        </Link>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_380px]">
          <TemplateGallery images={template.images} name={item("name")} />

          <aside className="rounded-xl bg-[#151b45] p-6 lg:sticky lg:top-28">
            <h1 className="text-2xl font-bold leading-normal">
              {item("name")}
            </h1>
            <p className="mt-1 text-lg text-[#d3d9f2]">{item("headline")}</p>

            <div className="mt-6 grid gap-3">
              {template.demo && (
                <a
                  href={template.demo}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#283069] px-6 py-3 font-semibold hover:bg-[#343e80]"
                >
                  <Icon name="eye" className="size-5" />
                  {t("demo")}
                </a>
              )}
              <a
                href={whatsappLink(`${t("orderMessage")} "${item("name")}"`)}
                target="_blank"
                rel="noopener"
                className="btn btn-primary"
              >
                {t("order")}
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <Link
                href={`/templates?activity=${template.category}`}
                className="rounded-full border border-white/20 px-4 py-1.5 text-sm hover:border-white"
              >
                {category("label")}
              </Link>
              {template.tech?.map((name) => (
                <Link
                  key={name}
                  href={`/templates?tech=${encodeURIComponent(name)}`}
                  dir="ltr"
                  className="rounded-full border border-white/20 px-4 py-1.5 text-sm hover:border-white"
                >
                  {name}
                </Link>
              ))}
            </div>

            <ul className="mt-6 grid gap-3 border-t border-white/10 pt-6 text-[#d3d9f2]">
              <li className="flex items-center gap-3">
                <Icon name="globe" className="size-5" />
                {t("siteLang")}: {languages}
              </li>
              <li className="flex items-center gap-3">
                <Icon name="phone" className="size-5" />
                {t("responsive")}
              </li>
            </ul>

            <p className="mt-6 border-t border-white/10 pt-6 leading-8 text-[#d3d9f2]">
              {item("description")}
            </p>
          </aside>
        </div>

        <div className="mt-14 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-2">
          {lists.map((list) => (
            <div key={list.title}>
              <h2 className="text-2xl font-semibold">{list.title}</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {list.items.map((text) => (
                  <li key={text} className="flex gap-2.5 text-[#d3d9f2]">
                    <Icon
                      name="check"
                      className="mt-0.5 size-5 shrink-0 text-[#93a7ff]"
                    />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-semibold">{t("related")}</h2>
        <div className="mt-6 grid gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((other) => (
            <TemplateCard key={other.slug} template={other} />
          ))}
        </div>
      </div>
    </div>
  );
}
