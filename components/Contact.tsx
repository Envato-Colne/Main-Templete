"use client";

import { useTranslations } from "next-intl";
import SectionTitle from "./SectionTitle";
import { whatsappLink } from "@/data/site";
import { categories } from "@/data/templates";

export default function Contact() {
  const t = useTranslations();

  // مفيش باك اند: الفورم بيفتح واتساب والرسالة مكتوبة
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      t("contact.greeting"),
      `${t("contact.name")}: ${data.get("name")}`,
      `${t("contact.activity")}: ${data.get("activity")}`,
      data.get("message"),
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(message), "_blank", "noopener");
  }

  const field = "mt-2 block h-[56px] w-full rounded-lg border border-transparent bg-[#f3f5fc] px-5 font-normal";

  return (
    <section id="contact" className="container-page py-20 lg:py-28">
      <SectionTitle center label={t("contact.label")} title={t("contact.title")} text={t("contact.text")} />
      <form onSubmit={handleSubmit} className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
        <label className="font-medium">
          {t("contact.name")}
          <input name="name" required autoComplete="organization" className={field} />
        </label>
        <label className="font-medium">
          {t("contact.activity")}
          <select name="activity" className={field}>
            {categories.map((id) => (
              <option key={id}>{t(`categories.${id}.single`)}</option>
            ))}
            <option>{t("contact.other")}</option>
          </select>
        </label>
        <label className="font-medium sm:col-span-2">
          {t("contact.message")}
          <textarea name="message" className={`${field} min-h-40 py-3`} />
        </label>
        <button type="submit" className="btn btn-primary mt-4 justify-self-center sm:col-span-2">{t("contact.send")}</button>
      </form>
    </section>
  );
}
