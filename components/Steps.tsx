import { text } from "@/data/text";
import type { Lang } from "@/data/site";

export default function Steps({ lang }: { lang: Lang }) {
  const t = text[lang].steps;
  return (
    <section id="steps" className="container-page py-20 lg:py-28">
      <h2 className="text-3xl font-bold leading-[1.5] sm:text-4xl sm:leading-[1.5]">{t.title}</h2>
      <ol className="mt-12 grid gap-10 md:grid-cols-3">
        {t.items.map((item, index) => (
          <li key={item.title} className="relative">
            {/* الخط اللي بيوصل الخطوات ببعض */}
            {index < t.items.length - 1 && <span className="absolute -end-6 start-16 top-6 hidden h-px bg-[#c9d5f2] md:block" />}
            <span className="grid size-12 place-items-center rounded-full bg-soft font-title text-lg font-bold text-primary">{index + 1}</span>
            <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 max-w-xs leading-7 text-muted">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
