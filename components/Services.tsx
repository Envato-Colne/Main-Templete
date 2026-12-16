import Link from "next/link";
import { useTranslations } from "next-intl";
import ServiceArt from "./ServiceArt";

type Item = { title: string; text: string };

export default function Services() {
  const t = useTranslations("services");
  const items = t.raw("items") as Item[];
  return (
    <section id="services" className="container-page py-20 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <p className="font-semibold text-primary">{t("label")}</p>
          <h2 className="mt-2 text-3xl font-bold leading-[1.5] sm:text-[2.6rem] sm:leading-[1.45]">{t("title")}</h2>
        </div>
        <Link href="/templates" className="pb-2 font-semibold text-primary underline underline-offset-8 hover:text-primary-dark">{t("explore")}</Link>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {items.map((item, index) => (
          <div key={item.title} className="card flex flex-col overflow-hidden">
            <ServiceArt index={index} />
            <div className="flex flex-1 flex-col p-7 lg:p-10">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mb-7 mt-3 leading-7 text-muted">{item.text}</p>
              {/* القالب الجاهز يروح للقوالب، والباقي للتواصل */}
              <Link href={index === 0 ? "/templates" : "/#contact"} className="mt-auto border-t border-line pt-5 font-medium text-primary hover:text-primary-dark">
                {index === 0 ? t("explore") : t("start")}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
