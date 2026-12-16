import Image from "next/image";
import type { CSSProperties } from "react";
import Art from "./Art";
import { getCategory, type Template } from "@/data/templates";
import type { Lang } from "@/data/site";

// معاينة مصغرة لشكل القالب. المقاسات بـ cqw عشان تكبر وتصغر مع عرض الإطار.
export default function MiniSite({ template, lang }: { template: Template; lang: Lang }) {
  const category = getCategory(template.category);
  const menu = category.menu[lang];
  const { layout } = template;
  const cover = layout === "cover";
  const center = layout === "center";

  // لو فيه سكرين شوت حقيقية، اعرضها بدل الرسمة
  if (template.image) {
    return (
      <div className="relative aspect-[16/11]">
        <Image src={template.image} alt={template.name[lang]} fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover object-top" />
      </div>
    );
  }

  const colors = {
    "--c": template.color,
    "--soft": template.soft,
    "--accent": template.accent,
    containerType: "inline-size",
  } as CSSProperties;

  return (
    <div style={colors} dir={lang === "ar" ? "rtl" : "ltr"} aria-hidden="true" className="select-none">
      <div className={`flex aspect-[16/11] flex-col overflow-hidden ${cover ? "bg-(--c) text-white" : "bg-(--soft) text-(--c)"}`}>
        {/* الهيدر */}
        <div className="flex items-center justify-between px-[5cqw] pt-[3cqw]">
          <span className="font-title text-[3cqw] font-bold">{template.name[lang]}</span>
          <span className="flex gap-[3cqw] text-[1.9cqw] opacity-80">
            {menu.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
          <span className="text-[1.9cqw] font-semibold">{lang === "ar" ? "EN" : "ع"}</span>
        </div>

        {/* المحتوى */}
        <div className={`flex min-h-0 flex-1 ${center ? "flex-col items-center pt-[4cqw] text-center" : "items-stretch"}`}>
          <div className={center ? "px-[8cqw]" : "flex w-[48%] flex-col items-start justify-center ps-[5cqw]"}>
            <p className={`text-balance font-title font-bold leading-[1.45] ${center ? "text-[4.8cqw]" : "text-[4.6cqw]"}`}>{template.headline[lang]}</p>
            <span className={`mt-[2cqw] inline-block rounded-[1cqw] px-[3cqw] py-[1.1cqw] text-[2cqw] font-semibold ${cover ? "bg-(--accent) text-ink" : "bg-(--c) text-white"}`}>
              {category.features[lang][0]}
            </span>
          </div>

          {center && (
            <div className="mt-[3cqw] min-h-0 w-[84%] flex-1 overflow-hidden rounded-t-[4cqw] bg-white">
              <Art category={template.category} whole />
            </div>
          )}
          {layout === "split" && (
            <div className="my-[4cqw] me-[5cqw] ms-auto w-[43%] overflow-hidden rounded-[2cqw] rounded-ss-[16cqw] bg-white">
              <Art category={template.category} />
            </div>
          )}
          {cover && (
            <div className="ms-auto mt-[3cqw] w-[48%] overflow-hidden rounded-ss-[6cqw] bg-(--soft)">
              <Art category={template.category} />
            </div>
          )}
        </div>

        {/* شريط المزايا */}
        <div className="grid grid-cols-3 gap-[2cqw] bg-white px-[5cqw] py-[2.4cqw] text-[1.9cqw] font-semibold text-(--c)">
          {category.features[lang].slice(1).map((feature) => (
            <span key={feature} className="flex items-center gap-[1.2cqw]">
              <span className="size-[1.8cqw] shrink-0 rounded-full bg-(--accent)" />
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
