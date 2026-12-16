import { useTranslations } from "next-intl";
import Dots from "./Dots";
import SectionTitle from "./SectionTitle";

type Item = { title: string; text: string };

export default function Steps() {
  const t = useTranslations("steps");
  const items = t.raw("items") as Item[];
  return (
    <section id="steps" className="container-page py-20 lg:py-28">
      <SectionTitle center label={t("label")} title={t("title")} />
      <ol className="mt-14 grid gap-8 md:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.title} className="card relative overflow-hidden border border-line p-8 lg:p-10">
            <span aria-hidden="true" className="absolute -end-10 -top-10 size-32 rounded-full bg-soft" />
            <Dots className="end-4 top-4 h-[44px] w-[88px]" />
            <span className="relative font-title text-5xl font-bold">{index + 1}</span>
            <h3 className="mt-6 border-t border-line pt-6 text-xl font-semibold">{item.title}</h3>
            <p className="mt-3 leading-7 text-muted">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
