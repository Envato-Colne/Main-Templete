import { useTranslations } from "next-intl";
import Icon from "./Icon";

type Item = { icon: string; title: string; text: string };

// المسافة الكبيرة تحت عشان الصندوق الأزرق (Cta) بيطلع فوق السكشن ده
export default function Features() {
  const t = useTranslations("features");
  const items = t.raw("items") as Item[];
  return (
    <section data-dark className="bg-navy text-white">
      <div className="container-page pb-56 pt-20 lg:pt-28">
        <h2 className="mx-auto max-w-2xl text-center text-3xl font-bold leading-[1.5] sm:text-[2.6rem] sm:leading-[1.45]">
          {t("title")}
        </h2>
        <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="flex gap-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-primary">
                <Icon name={item.icon} />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 leading-7 text-[#aeb6da]">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
