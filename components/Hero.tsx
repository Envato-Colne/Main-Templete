"use client";

import Link from "next/link";
import { useState } from "react";
import Browser from "./Browser";
import MiniSite from "./MiniSite";
import { categories, templates, type CategoryId } from "@/data/templates";
import { text } from "@/data/text";
import type { Lang } from "@/data/site";

export default function Hero({ lang }: { lang: Lang }) {
  const [active, setActive] = useState<CategoryId>("school");
  const t = text[lang].hero;
  const template = templates.find((item) => item.category === active)!;

  return (
    <section className="overflow-hidden">
      <div className="container-page grid items-center gap-14 py-14 lg:grid-cols-[1fr_1.15fr] lg:py-24">
        <div>
          <h1 className="text-[2.1rem] font-bold leading-[1.45] sm:text-5xl sm:leading-[1.4]">{t.title}</h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-muted">{t.text}</p>

          <p id="activity-question" className="mt-9 font-semibold">{t.question}</p>
          <div role="group" aria-labelledby="activity-question" className="mt-3 flex flex-wrap gap-2.5">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={active === category.id}
                onClick={() => setActive(category.id)}
                className={`rounded-full border px-5 py-2.5 font-medium transition-colors ${
                  active === category.id ? "border-primary bg-primary text-white" : "border-[#c9d5f2] hover:border-primary"
                }`}
              >
                {category.single[lang]}
              </button>
            ))}
          </div>

          <Link href={`/${lang}/templates`} className="mt-9 inline-block font-semibold text-primary underline decoration-2 underline-offset-8 hover:text-primary-dark">
            {t.all}
          </Link>
        </div>

        <div className="relative">
          <div className="absolute -inset-y-8 -end-[50vw] start-16 rounded-ss-[120px] bg-soft" />
          <Link
            key={active}
            href={`/${lang}/templates/${template.slug}`}
            aria-label={`${t.view} ${template.name[lang]}`}
            className="swap relative block rounded-xl shadow-[0_24px_60px_-24px_#2e5ae840]"
          >
            <Browser>
              <MiniSite template={template} lang={lang} />
            </Browser>
          </Link>
        </div>
      </div>
    </section>
  );
}
