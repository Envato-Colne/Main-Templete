import Icon from "./Icon";
import { text } from "@/data/text";
import type { Lang } from "@/data/site";

export default function Faq({ lang }: { lang: Lang }) {
  const t = text[lang].faq;
  return (
    <section id="faq" className="container-page grid gap-10 pb-20 lg:grid-cols-[1fr_1.4fr] lg:pb-28">
      <h2 className="text-3xl font-bold leading-[1.5] sm:text-4xl sm:leading-[1.5]">{t.title}</h2>
      <div className="divide-y divide-line border-y border-line">
        {t.items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {item.q}
              <Icon name="plus" className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
            </summary>
            <p className="max-w-2xl pb-6 leading-8 text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
