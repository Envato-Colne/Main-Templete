import Icon from "./Icon";
import { text } from "@/data/text";
import type { Lang } from "@/data/site";

export default function Features({ lang }: { lang: Lang }) {
  const t = text[lang].features;
  return (
    <section className="bg-navy text-white">
      <div className="container-page py-20 lg:py-28">
        <h2 className="max-w-xl text-3xl font-bold leading-[1.5] sm:text-4xl sm:leading-[1.5]">{t.title}</h2>
        <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item) => (
            <div key={item.title}>
              <span className="grid size-12 place-items-center rounded-lg bg-primary">
                <Icon name={item.icon} />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 leading-7 text-[#b4c0e0]">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
