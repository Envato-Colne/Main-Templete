import { text } from "@/data/text";
import type { Lang } from "@/data/site";

export default function Services({ lang }: { lang: Lang }) {
  const t = text[lang].services;
  return (
    <section id="services" className="container-page grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr] lg:py-28">
      <h2 className="max-w-sm text-3xl font-bold leading-[1.5] sm:text-4xl sm:leading-[1.5]">{t.title}</h2>
      <div className="divide-y divide-line">
        {t.items.map((item) => (
          <div key={item.title} className="grid gap-2 py-7 first:pt-0 last:pb-0 sm:grid-cols-[200px_1fr] sm:gap-8">
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="leading-8 text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
