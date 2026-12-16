import Link from "next/link";
import MiniSite from "./MiniSite";
import { getCategory, type Template } from "@/data/templates";
import type { Lang } from "@/data/site";

export default function TemplateCard({ template, lang }: { template: Template; lang: Lang }) {
  return (
    <Link href={`/${lang}/templates/${template.slug}`} className="group block">
      <div className="overflow-hidden rounded-xl border border-line transition-colors group-hover:border-primary">
        <MiniSite template={template} lang={lang} />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-semibold group-hover:text-primary">{template.name[lang]}</h3>
        <span className="text-sm text-muted">{getCategory(template.category).label[lang]}</span>
      </div>
      <p className="mt-1.5 leading-7 text-muted">{template.description[lang]}</p>
    </Link>
  );
}
