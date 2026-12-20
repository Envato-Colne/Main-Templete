"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import Icon from "./Icon";
import SearchBar from "./SearchBar";
import TemplateCard from "./TemplateCard";
import { whatsappLink } from "@/data/site";
import { categories, templates } from "@/data/templates";
import { ProjectInterface } from "@/app/templates/_types/template.t";

const techs = [...new Set(templates.flatMap((item) => item.tech ?? []))];

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[ً-ْ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

export default function TemplatesBrowser({ projects }: { projects: ProjectInterface[] }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const params = useSearchParams();

  const query = params.get("q") ?? "";
  const activity = params.get("activity") ?? "";
  const tech = params.get("tech") ?? "";
  const demo = params.get("demo") ?? "";
  const sort = params.get("sort") ?? "";

  function hrefWith(name: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    return `/templates?${next}`;
  }

  function change(name: string, value: string) {
    router.replace(hrefWith(name, value), { scroll: false });
  }

  const words = normalize(query).split(/\s+/).filter(Boolean);
  const translate = (key: string, fallback = "") =>
    t.has(key) ? t(key) : fallback;
  const projectName = (item: ProjectInterface) =>
    translate(`items.${item.slug}.name`, item.project_name || item.slug);

  const shown = projects.filter((item) => {
    if (activity && item.category !== activity) return false;
    if (tech && !item.tech?.includes(tech)) return false;
    if (demo && !item.demo) return false;

    const content = normalize(
      [
        item.slug,
        projectName(item),
        translate(`items.${item.slug}.headline`),
        translate(`items.${item.slug}.description`),
        translate(`categories.${item.category}.label`, item.category),
        translate(`categories.${item.category}.single`),
        ...(item.tech ?? []),
      ].join(" "),
    );
    return words.every((word) => content.includes(word));
  });

  if (sort === "name") {
    shown.sort((a, b) => projectName(a).localeCompare(projectName(b), locale));
  }

  const hidden: Record<string, string> = {};
  if (activity) hidden.activity = activity;
  if (tech) hidden.tech = tech;
  if (demo) hidden.demo = demo;
  if (sort) hidden.sort = sort;

  const selects = [
    {
      name: "activity",
      value: activity,
      label: t("search.activityLabel"),
      options: [
        { value: "", text: t("search.activity") },
        ...categories.map((id) => ({
          value: id,
          text: t(`categories.${id}.label`),
        })),
      ],
    },
    {
      name: "tech",
      value: tech,
      label: t("search.techLabel"),
      options: [
        { value: "", text: t("search.tech") },
        ...techs.map((name) => ({ value: name, text: name })),
      ],
    },
    {
      name: "sort",
      value: sort,
      label: t("search.sortLabel"),
      options: [
        { value: "", text: t("search.sortDefault") },
        { value: "name", text: t("search.sortName") },
      ],
    },
  ];

  const filtered = Boolean(query || activity || tech || demo);

  return (
    <>
      <SearchBar query={query} hidden={hidden} clearHref={hrefWith("q", "")} />

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        {selects.map((select) => (
          <div
            key={select.name}
            className={`relative ${select.name === "sort" ? "sm:order-last" : ""}`}
          >
            <select
              aria-label={select.label}
              value={select.value}
              onChange={(event) => change(select.name, event.target.value)}
              className={`h-11 cursor-pointer appearance-none rounded-full pe-10 ps-5 font-medium ${select.value
                ? "bg-white text-ink"
                : "bg-[#1c2350] text-white hover:bg-[#283069]"
                }`}
            >
              {select.options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-white text-ink"
                >

                  {option.text}
                </option>
              ))}
            </select>
            <Icon
              name="down"
              className={`pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 ${select.value ? "text-ink" : "text-white"}`}
            />
          </div>
        ))}
        <button
          type="button"
          aria-pressed={Boolean(demo)}
          onClick={() => change("demo", demo ? "" : "1")}
          className={`flex h-11 items-center gap-2 rounded-full px-5 font-medium ${demo ? "bg-white text-ink" : "bg-[#1c2350] hover:bg-[#283069]"}`}
        >
          <Icon name="eye" className="size-4" />
          {t("search.demo")}
        </button>
        {filtered && (
          <Link
            href="/templates"
            scroll={false}
            className="px-3 py-2 font-medium text-[#b9c6ff] underline underline-offset-4 hover:text-white"
          >
            {t("search.reset")}
          </Link>
        )}
        <p role="status" className="ms-auto text-[#aeb6da]">
          {t("search.count", { count: shown.length })}
        </p>
      </div>

      {shown.length > 0 ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((template) => (
            <TemplateCard key={template.slug} template={template} />
          ))}

        </div>
      ) : (
        <div className="py-24 text-center">
          <h2 className="text-2xl font-semibold">{t("search.emptyTitle")}</h2>
          <p className="mx-auto mt-3 max-w-md leading-8 text-[#aeb6da]">
            {t("search.emptyText")}
          </p>
          <a
            href={whatsappLink(t("contact.greeting"))}
            target="_blank"
            rel="noopener"
            className="btn btn-primary mt-7"
          >
            {t("hero.whatsapp")}
          </a>
        </div>
      )}
    </>
  );
}
