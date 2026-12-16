"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import Dots from "./Dots";
import Dunes from "./Dunes";
import Icon from "./Icon";
import { whatsappLink } from "@/data/site";
import { templates } from "@/data/templates";

export default function Hero() {
  const [template, setTemplate] = useState(templates[0]);
  const t = useTranslations();

  return (
    <section className="relative bg-navy text-white">
      <Dunes />
      <div className="container-page relative grid items-center gap-14 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <h1 className="max-w-2xl text-[2.1rem] font-bold leading-[1.45] sm:text-5xl sm:leading-[1.4] xl:text-6xl xl:leading-[1.4]">
            {t("hero.title")}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-[#d3d9f2]">
            {t("hero.text")}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/templates" className="btn btn-lg btn-primary">
              {t("hero.all")}
            </Link>
            <a
              href={whatsappLink(t("contact.greeting"))}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-3 font-medium hover:text-[#b9c6ff]"
            >
              <span className="grid size-8 place-items-center rounded-full bg-white text-primary">
                <Icon name="chat" className="size-4" />
              </span>
              {t("hero.whatsapp")}
            </a>
          </div>

          <p
            id="activity-question"
            className="mt-12 flex items-center gap-3 text-[#d3d9f2]"
          >
            {t("hero.question")}
            <span className="h-px w-10 bg-white/40" />
          </p>
          <div
            role="group"
            aria-labelledby="activity-question"
            className="mt-3 flex flex-wrap gap-2.5"
          >
            {templates.map((item) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={template.slug === item.slug}
                onClick={() => setTemplate(item)}
                className={`rounded-full border px-5 py-2 font-medium transition-colors ${
                  template.slug === item.slug
                    ? "border-white bg-white text-ink"
                    : "border-white/35 hover:border-white"
                }`}
              >
                {t(`categories.${item.category}.single`)}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px] pb-8 lg:mx-0 lg:ms-auto">
          <Dots className="-start-8 bottom-0 h-[110px] w-[110px] !text-[#93a7ff]" />
          <div
            key={template.slug}
            className="swap relative aspect-[6/5] overflow-hidden rounded-lg rounded-ss-[90px] bg-[#151b45]"
          >
            <div className="relative aspect-[16/10]">
              <Image
                src={template.images[0]}
                alt={t(`items.${template.slug}.name`)}
                fill
                preload
                sizes="(min-width: 1024px) 620px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <Link
              href={`/templates/${template.slug}`}
              className="card absolute inset-x-6 bottom-6 flex items-center justify-between gap-4 px-6 py-4 text-ink"
            >
              <span>
                <span className="block font-title font-semibold">
                  {t(`items.${template.slug}.name`)}
                </span>
                <span className="text-sm text-muted">
                  {t(`items.${template.slug}.headline`)}
                </span>
              </span>
              <span className="text-sm font-semibold text-primary underline underline-offset-4">
                {t("templates.details")}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
