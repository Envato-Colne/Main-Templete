"use client";

import { categories } from "@/data/templates";
import { text } from "@/data/text";
import { whatsappLink, type Lang } from "@/data/site";

export default function Contact({ lang }: { lang: Lang }) {
  const t = text[lang].contact;

  // مفيش باك اند: الفورم بيفتح واتساب والرسالة مكتوبة
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      t.greeting,
      `${t.name}: ${data.get("name")}`,
      `${t.activity}: ${data.get("activity")}`,
      data.get("message"),
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(message), "_blank", "noopener");
  }

  const field = "mt-2 block h-[50px] w-full rounded-lg border border-[#c9d5f2] bg-white px-4 font-normal";

  return (
    <section id="contact" className="bg-soft">
      <div className="container-page grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr] lg:py-28">
        <div>
          <h2 className="text-3xl font-bold leading-[1.5] sm:text-4xl">{t.title}</h2>
          <p className="mt-4 max-w-sm text-lg leading-8 text-muted">{t.text}</p>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
          <label className="font-medium">
            {t.name}
            <input name="name" required autoComplete="organization" className={field} />
          </label>
          <label className="font-medium">
            {t.activity}
            <select name="activity" className={field}>
              {categories.map((category) => (
                <option key={category.id}>{category.single[lang]}</option>
              ))}
              <option>{t.other}</option>
            </select>
          </label>
          <label className="font-medium sm:col-span-2">
            {t.message}
            <textarea name="message" className={`${field} min-h-32 py-3`} />
          </label>
          <button type="submit" className="btn btn-primary justify-self-start">{t.send}</button>
        </form>
      </div>
    </section>
  );
}
