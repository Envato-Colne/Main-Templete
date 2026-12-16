import { useTranslations } from "next-intl";
import SiteArt from "./SiteArt";
import { palettes, type ActivityId } from "@/data/preview";

export default function NameSite({
  name,
  activity,
}: {
  name: string;
  activity: ActivityId;
}) {
  const t = useTranslations(`preview.${activity}`);
  const { main, soft, accent } = palettes[activity];
  const menu = t.raw("menu") as string[];
  const points = t.raw("points") as string[];
  const size =
    name.length > 22 ? "4.6cqw" : name.length > 13 ? "5.6cqw" : "7cqw";

  return (
    <div className="size-full [container-type:inline-size]">
      <div
        className="flex size-full flex-col"
        style={{ backgroundColor: soft, color: main }}
      >
        <div className="flex items-center justify-between gap-[3cqw] px-[4cqw] py-[2.4cqw]">
          <span className="flex min-w-0 items-center gap-[1.4cqw] font-title text-[2.3cqw] font-bold">
            <span
              className="grid size-[5cqw] shrink-0 place-items-center rounded-[1.2cqw] text-[2.6cqw] text-white"
              style={{ backgroundColor: main }}
            >
              {name.charAt(0)}
            </span>
            <span className="truncate">{name}</span>
          </span>
          <span className="flex shrink-0 gap-[2.6cqw] text-[1.9cqw] font-medium">
            {menu.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
        </div>

        <div className="flex min-h-0 flex-1 items-stretch">
          <div className="flex w-[52%] flex-col items-start justify-center ps-[4cqw]">
            <p
              className="line-clamp-3 text-balance break-words font-title font-bold leading-[1.4]"
              style={{ fontSize: size }}
            >
              {name}
            </p>
            <p className="mt-[1.4cqw] text-[2.5cqw] leading-[1.6] text-ink">
              {t("tagline")}
            </p>
            <span
              className="mt-[2.6cqw] rounded-[1cqw] px-[3.4cqw] py-[1.3cqw] text-[2.1cqw] font-semibold text-white"
              style={{ backgroundColor: main }}
            >
              {t("button")}
            </span>
          </div>
          <div className="my-[1.6cqw] me-[4cqw] ms-auto w-[40%] overflow-hidden rounded-[2cqw] rounded-ss-[14cqw]">
            <SiteArt activity={activity} />
          </div>
        </div>

        <div className="mt-[1.6cqw] grid grid-cols-3 gap-[2cqw] bg-white px-[4cqw] py-[2.6cqw] text-[2cqw] font-semibold">
          {points.map((point) => (
            <span key={point} className="flex items-center gap-[1.2cqw]">
              <span
                className="size-[1.8cqw] shrink-0 rounded-full"
                style={{ backgroundColor: accent }}
              />
              {point}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
