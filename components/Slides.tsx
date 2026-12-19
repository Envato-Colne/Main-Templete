import Link from "next/link";
import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { activities } from "@/data/preview";
import { whatsappLink } from "@/data/site";

const glass =
  "border border-white/20 bg-[linear-gradient(140deg,rgb(255_255_255/0.14),rgb(255_255_255/0.04))] backdrop-blur-md";

function Words({
  text,
  on,
  from = 0,
}: {
  text: string;
  on: boolean;
  from?: number;
}) {
  return text.split(" ").map((word, index) => (
    <span
      key={index}
      style={{ "--i": from + index } as CSSProperties}
      className={`inline-block ${on ? "blur-in" : ""}`}
    >
      {word}&nbsp;
    </span>
  ));
}

function Title({ name, on }: { name: string; on: boolean }) {
  const t = useTranslations(`slides.${name}`);
  const top = t("top");
  return (
    <h2 className="text-[clamp(2.3rem,5vw,4.6rem)] font-medium leading-[1.25] ltr:text-[clamp(2.1rem,4vw,3.6rem)] ltr:leading-[1.15]">
      <span className="block">
        <Words text={top} on={on} />
      </span>
      <span className="block font-script text-[1.12em] font-normal leading-[1.35] ltr:italic ltr:leading-[1.1]">
        <Words text={t("bottom")} on={on} from={top.split(" ").length} />
      </span>
    </h2>
  );
}

function Badge({ text, on }: { text: string; on: boolean }) {
  return (
    <span
      className={`mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${glass} ${on ? "blur-in" : ""}`}
    >
      <span className="size-2 rounded-full bg-[#7fb0ff]" />
      {text}
    </span>
  );
}

const places = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-1 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-3 lg:row-start-3",
];

export default function Slides({ slide }: { slide: number }) {
  const t = useTranslations();
  const tech = t.raw("slides.tech") as { name: string; text: string }[];

  const panel = (index: number) =>
    `col-start-1 row-start-1 transition-opacity duration-700 ${slide === index ? "" : "pointer-events-none opacity-0"}`;

  return (
    <>
      <div className={panel(1)} inert={slide !== 1}>
        <div className="container-page flex min-h-svh flex-col justify-end pb-16 pt-32">
          <div className="max-w-xl">
            <Badge text={t("slides.tree.badge")} on={slide === 1} />
            <Title name="tree" on={slide === 1} />
            <p
              style={{ "--i": 6 } as CSSProperties}
              className={`mt-3 text-lg leading-8 text-[#dbe3fb] ${slide === 1 ? "blur-in" : ""}`}
            >
              {t("slides.tree.lead")}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {activities.map((id, index) => (
                <li
                  key={id}
                  style={{ "--i": 7 + index } as CSSProperties}
                  className={`rounded-full px-5 py-2.5 font-medium ${glass} ${slide === 1 ? "blur-in" : ""}`}
                >
                  {t(`categories.${id}.label`)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={panel(2)} inert={slide !== 2}>
        <div className="container-page flex min-h-svh flex-col justify-end pb-16 pt-32 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-xl">
            <Badge text={t("slides.screen.badge")} on={slide === 2} />
            <Title name="screen" on={slide === 2} />
          </div>
          <div
            style={{ "--i": 6 } as CSSProperties}
            className={`max-w-sm ${slide === 2 ? "blur-in" : ""}`}
          >
            <p className="mt-3 text-lg leading-8 text-[#dbe3fb]">
              {t("slides.screen.lead")}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/templates" className="btn btn-primary">
                {t("hero.all")}
              </Link>
              <a
                href={whatsappLink(t("hero.whatsapp"))}
                target="_blank"
                rel="noopener"
                className="rounded-full bg-white px-6 py-3 font-semibold text-ink hover:bg-[#e6ecff]"
              >
                {t("hero.whatsapp")}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={panel(3)} inert={slide !== 3}>
        <div className="container-page flex min-h-svh flex-col justify-between gap-8 pb-16 pt-32 lg:justify-start">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <Title name="cube" on={slide === 3} />
            <p
              style={{ "--i": 6 } as CSSProperties}
              className={`max-w-xs text-lg leading-8 text-[#dbe3fb] ${slide === 3 ? "blur-in" : ""}`}
            >
              {t("slides.cube.lead")}
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-2 lg:my-auto lg:grid-cols-[15rem_1fr_15rem] lg:gap-x-6 lg:gap-y-4">
            {tech.map((item, index) => (
              <li
                key={item.name}
                style={{ "--i": 7 + index } as CSSProperties}
                className={`${places[index]} ${slide === 3 ? "blur-in" : ""}`}
              >
                <div
                  style={{ "--i": index } as CSSProperties}
                  className={`float rounded-2xl px-2 py-2.5 text-center lg:px-5 lg:py-4 lg:text-start ${glass}`}
                >
                  <span className="block text-sm font-semibold lg:text-lg">
                    {item.name}
                  </span>
                  <span className="mt-1 hidden text-sm leading-6 text-[#d3dbf5] lg:block">
                    {item.text}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
