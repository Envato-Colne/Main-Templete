"use client";

import { useTranslations } from "next-intl";
import { whatsappLink } from "@/data/site";

export default function Cta() {
  const t = useTranslations("cta");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get("name");
    window.open(whatsappLink(`${t("message")} ${name}`), "_blank", "noopener");
  }

  return (
    <section className="container-page relative -mt-40">
      <div
        data-dark
        className="relative overflow-hidden rounded-lg bg-primary px-5 py-16 text-center text-white lg:py-20"
      >
        <span
          aria-hidden="true"
          className="absolute start-1/2 top-12 size-[620px] -translate-x-1/2 rounded-full border border-white/20 rtl:translate-x-1/2"
        />
        <span
          aria-hidden="true"
          className="absolute start-1/2 top-24 size-[500px] -translate-x-1/2 rounded-full border border-white/20 rtl:translate-x-1/2"
        />
        <div className="relative">
          <h2 className="text-3xl font-bold leading-[1.5] sm:text-[2.6rem] sm:leading-[1.45]">
            {t("title")}
          </h2>
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row sm:rounded-full sm:bg-white/20 sm:p-2"
          >
            <input
              name="name"
              required
              autoComplete="organization"
              aria-label={t("placeholder")}
              placeholder={t("placeholder")}
              className="min-w-0 flex-1 rounded-full bg-white/20 px-6 py-3 text-white placeholder:text-white sm:bg-transparent"
            />
            <button
              type="submit"
              className="rounded-full bg-white px-7 py-3 font-semibold text-primary hover:bg-soft"
            >
              {t("button")}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
