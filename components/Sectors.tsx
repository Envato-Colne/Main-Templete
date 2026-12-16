import Link from "next/link";
import { useTranslations } from "next-intl";
import { categories } from "@/data/templates";

// شبكة الأنشطة: كل خانة بتفتح صفحة القوالب مفلترة على النشاط
export default function Sectors() {
  const t = useTranslations();
  return (
    <section data-dark id="sectors" className="bg-navy text-white">
      <div className="container-page py-20 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-24">
          <div className="max-w-xl">
            <p className="font-semibold text-[#93a7ff]">{t("sectors.label")}</p>
            <h2 className="mt-2 text-3xl font-bold leading-[1.5] sm:text-[2.6rem] sm:leading-[1.45]">
              {t("sectors.title")}
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-[#aeb6da]">
              {t("sectors.text")}
            </p>
            <Link
              href="/templates"
              className="mt-4 inline-block font-semibold text-[#93a7ff] underline underline-offset-8 hover:text-white"
            >
              {t("sectors.all")}
            </Link>
          </div>
        </div>

        <div className="mt-14 grid border-s border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((id) => (
            <Link
              key={id}
              href={`/templates?activity=${id}`}
              className="border-b border-e border-white/15 p-7 transition-colors hover:bg-primary lg:min-h-52"
            >
              <h3 className="text-xl font-semibold">
                {t(`categories.${id}.label`)}
              </h3>
              <p className="mt-3 leading-7 text-[#c9d0ec]">
                {t(`categories.${id}.about`)}
              </p>
            </Link>
          ))}
          <Link
            href="/#contact"
            className="border-b border-e border-white/15 p-7 transition-colors hover:bg-primary lg:min-h-52"
          >
            <h3 className="text-xl font-semibold">{t("sectors.otherTitle")}</h3>
            <p className="mt-3 leading-7 text-[#c9d0ec]">
              {t("sectors.otherText")}
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
