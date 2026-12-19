"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Cave from "./Cave";
import Frost from "./Frost";
import NameSite from "./NameSite";
import Slides from "./Slides";
import Snow from "./Snow";
import { activities, type ActivityId } from "@/data/preview";
import { whatsappLink } from "@/data/site";
import { templates } from "@/data/templates";

const template = templates[0];

export default function Hero() {
  const t = useTranslations();
  const screen = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [picked, setPicked] = useState<ActivityId | null>(null);
  const [slide, setSlide] = useState(0);
  const [typing, setTyping] = useState(false);
  const touchX = useRef(0);

  const typed = name.trim();
  const activity = picked ?? "school";
  const named = Boolean(typed || picked);
  const shownName = typed || t("hero.nameDefault");
  const scene = named ? activity : "start";
  const duration = named ? 1500 : 2600;
  const activityName = t(`categories.${activity}.single`);
  const delay = { "--snow-delay": `${duration}ms` } as CSSProperties;
  const paused = slide === 0 && (typing || named);
  const stageTime = [9000, 4500, 4500, 7000][slide];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setSlide((slide + 1) % 4), stageTime);
    return () => window.clearTimeout(timer);
  }, [slide, paused, stageTime]);

  const swipe = (endX: number) => {
    if (Math.abs(endX - touchX.current) < 60) return;
    setSlide(slide === 0 ? 1 : 0);
  };

  return (
    <section
      data-dark
      id="hero"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-navy text-white"
      onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
      onTouchEnd={(event) => swipe(event.changedTouches[0].clientX)}
    >
      <Cave active={slide === 0} />
      <Frost shape={slide} word={t("slides.word")} />
      <div className="relative grid">
        <div
          inert={slide !== 0}
          className={`container-page col-start-1 row-start-1 grid gap-x-14 gap-y-8 self-end pb-14 pt-64 transition-opacity duration-700 ${slide === 0 ? "" : "pointer-events-none opacity-0"} lg:grid-cols-[1fr_minmax(0,540px)] lg:grid-rows-[1fr_auto] lg:pb-14 lg:pt-60`}
        >
          <div className="lg:self-end">
            <h1 className="text-[clamp(2.5rem,5.6vw,5rem)] font-medium leading-[1.25] ltr:text-[clamp(2.2rem,4vw,3.7rem)] ltr:leading-[1.15]">
              <span className="block">{t("hero.titleTop")}</span>
              <span className="block font-script text-[1.12em] font-normal leading-[1.35] ltr:italic ltr:leading-[1.1]">
                {t("hero.titleBottom")}
              </span>
            </h1>
            <p className="mt-3 max-w-lg text-lg leading-8 text-[#dbe3fb]">
              {t("hero.lead")}
            </p>
          </div>

          <div className="mx-auto w-full max-w-[540px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-end">
            <div key={scene} style={delay} className="snow-reveal">
              <div
                ref={screen}
                role="img"
                aria-label={
                  named
                    ? t("hero.screen", { name: shownName })
                    : t(`items.${template.slug}.name`)
                }
                className="relative aspect-[16/10] overflow-hidden rounded-xl"
              >
                {named ? (
                  <NameSite name={shownName} activity={activity} />
                ) : (
                  <Image
                    src={template.images[0]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 540px, 100vw"
                    className="object-cover object-top"
                  />
                )}
              </div>

              <div className="mt-3 flex items-center justify-between gap-4 rounded-xl bg-white px-5 py-3.5 text-ink">
                <span>
                  <span className="block font-title font-semibold">
                    {named
                      ? t("hero.concept")
                      : t(`items.${template.slug}.name`)}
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

          <div>
            <label htmlFor="business-name" className="font-semibold">
              {t("hero.nameLabel")}
            </label>
            <input
              id="business-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              onFocus={() => setTyping(true)}
              onBlur={() => setTyping(false)}
              maxLength={32}
              autoComplete="organization"
              placeholder={t("hero.namePlaceholder")}
              className="mt-2.5 block h-14 w-full max-w-lg rounded-2xl bg-white px-5 text-lg font-medium text-ink placeholder:font-normal placeholder:text-muted"
            />
            <div
              role="group"
              aria-label={t("hero.question")}
              className="mt-3.5 flex flex-wrap gap-2"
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
                      : "border-white/40 bg-navy/40 hover:border-white"
                  }`}
                >
                  {t(`categories.${id}.single`)}
                </button>
              ))}
            </div>
            <Link
              href="/templates"
              className="mt-5 inline-block font-semibold underline underline-offset-8 hover:text-[#93b4ff]"
            >
              {t("hero.all")}
            </Link>
          </div>
        </div>
        <Slides slide={slide} />
      </div>
      <Snow scene={scene} screen={screen} duration={duration} />
      <div
        role="group"
        aria-label={t("slides.label")}
        className="absolute inset-x-0 bottom-3 flex justify-center gap-1"
      >
        {[0, 1].map((index) => (
          <button
            key={index}
            type="button"
            aria-label={t("slides.go", { number: index + 1 })}
            aria-current={Math.min(slide, 1) === index}
            onClick={() => setSlide(index)}
            className="group px-1 py-3"
          >
            <span
              className={`relative block h-1.5 overflow-hidden rounded-full bg-white/30 transition-all group-hover:bg-white/60 ${Math.min(slide, 1) === index ? "w-10" : "w-4"}`}
            >
              {Math.min(slide, 1) === index && (
                <span
                  key={index}
                  style={
                    {
                      "--slide-time": index === 0 ? "9000ms" : "16000ms",
                    } as CSSProperties
                  }
                  className={`absolute inset-y-0 start-0 w-full bg-white ${paused ? "" : "dot-fill"}`}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
