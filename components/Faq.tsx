import { useTranslations } from "next-intl";
import SectionTitle from "./SectionTitle";

type Item = { q: string; a: string };

export default function Faq() {
  const t = useTranslations("faq");
  const items = t.raw("items") as Item[];
  return (
    <section id="faq" className="bg-soft">
      <div className="container-page py-20 lg:py-28">
        <SectionTitle center label={t("label")} title={t("title")} />
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {items.map((item) => (
            <div key={item.q} className="card p-8 lg:p-10">
              <h3 className="text-lg font-semibold leading-8">{item.q}</h3>
              <p className="mt-3 leading-8 text-muted">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
