"use client";

import { useState } from "react";
import TemplateCard from "./TemplateCard";
import { categories, templates, type CategoryId } from "@/data/templates";
import { text } from "@/data/text";
import type { Lang } from "@/data/site";

// limit: عدد القوالب اللي تظهر (الهوم بيج بتعرض 6 بس)
export default function TemplatesGrid({ lang, limit }: { lang: Lang; limit?: number }) {
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const shown = templates.filter((item) => filter === "all" || item.category === filter).slice(0, limit);

  const filters = [
    { id: "all" as const, label: text[lang].templates.all },
    ...categories.map((category) => ({ id: category.id, label: category.label[lang] })),
  ];

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
            className={`rounded-full px-5 py-2 font-medium transition-colors ${filter === item.id ? "bg-primary text-white" : "bg-white text-muted hover:text-primary"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((template) => (
          <TemplateCard key={template.slug} template={template} lang={lang} />
        ))}
      </div>
    </>
  );
}
