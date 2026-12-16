"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useRef, useState, type CSSProperties } from "react";
import Dots from "./Dots";
import Dunes from "./Dunes";
import NameSite from "./NameSite";
import Sand from "./Sand";
import { activities, type ActivityId } from "@/data/preview";
import { whatsappLink } from "@/data/site";
import { templates } from "@/data/templates";

const template = templates[0];

export default function Hero() {
  const t = useTranslations();
  const screen = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [picked, setPicked] = useState<ActivityId | null>(null);

  const typed = name.trim();
  const activity = picked ?? "school";
  const named = Boolean(typed || picked);
  const shownName = typed || t("hero.nameDefault");
  const scene = named ? activity : "start";
  const duration = named ? 1300 : 2200;
  const activityName = t(`categories.${activity}.single`);
  const delay = { "--sand-delay": `${duration}ms` } as CSSProperties;

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Dunes />
      <div className="container-page relative grid gap-x-16 gap-y-9 py-12 lg:grid-cols-2 lg:grid-rows-[1fr_auto_1fr] lg:py-20">
        <div className="lg:row-start-1 lg:self-end">
          <h1 className="max-w-2xl text-[2.1rem] font-bold leading-[1.45] sm:text-5xl sm:leading-[1.4]">
            {t("hero.title")}
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-8 text-[#d3d9f2]">
            {t("hero.text")}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[620px] lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:me-0 lg:self-center">
          <Dots className="-bottom-8 -start-8 h-[110px] w-[110px] !text-[#93a7ff]" />
          <div key={scene} style={delay} className="sand-reveal relative">
            <div
              ref={screen}
              role="img"
              aria-label={
                named
                  ? t("hero.screen", { name: shownName })
                  : t(`items.${template.slug}.name`)
              }
              className="relative aspect-[16/10] overflow-hidden rounded-lg rounded-ss-[24px] sm:rounded-ss-[56px]"
            >
              {named ? (
                <NameSite name={shownName} activity={activity} />
              ) : (
                <Image
                  src={template.images[0]}
                  alt=""
                  fill
                  preload
                  sizes="(min-width: 1024px) 620px, 100vw"
                  className="object-cover object-top"
                />
              )}
            </div>

            <div className="card relative mt-3 flex items-center justify-between gap-4 px-5 py-4 text-ink sm:px-6">
              <span>
                <span className="block font-title font-semibold">
                  {named ? t("hero.concept") : t(`items.${template.slug}.name`)}
                </span>
                <span className="text-sm text-muted">
                  {named
                    ? t("hero.conceptText")
                    : t(`items.${template.slug}.headline`)}
                </span>
              </span>
              {named ? (
                <a
                  href={whatsappLink(
                    t("hero.orderMessage", {
                      name: shownName,
                      activity: activityName,
                    }),
                  )}
                  target="_blank"
                  rel="noopener"
                  className="shrink-0 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
                >
                  {t("hero.order")}
                </a>
              ) : (
                <Link
                  href={`/templates/${template.slug}`}
                  className="shrink-0 text-sm font-semibold text-primary underline underline-offset-4"
                >
                  {t("templates.details")}
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="lg:row-start-2">
          <label htmlFor="business-name" className="font-semibold">
            {t("hero.nameLabel")}
          </label>
          <input
            id="business-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={32}
            autoComplete="organization"
            placeholder={t("hero.namePlaceholder")}
            className="mt-3 block h-14 w-full max-w-lg rounded-lg bg-white px-5 text-lg font-medium text-ink placeholder:font-normal placeholder:text-muted"
          />

          <div
            role="group"
            aria-label={t("hero.question")}
            className="mt-4 flex max-w-lg flex-wrap gap-2"
          >
            {activities.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={named && activity === id}
                onClick={() => setPicked(id)}
                className={`rounded-full border px-4 py-2 font-medium transition-colors ${
                  named && activity === id
                    ? "border-white bg-white text-ink"
                    : "border-white/35 hover:border-white"
                }`}
              >
                {t(`categories.${id}.single`)}
              </button>
            ))}
          </div>

          <Link
            href="/templates"
            className="mt-7 inline-block font-semibold underline underline-offset-8 hover:text-[#b9c6ff]"
          >
            {t("hero.all")}
          </Link>
        </div>
      </div>
      <Sand scene={scene} screen={screen} duration={duration} />
    </section>
  );
}
