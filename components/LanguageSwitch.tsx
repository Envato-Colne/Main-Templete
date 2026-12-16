"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function LanguageSwitch() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const other = locale === "ar" ? "en" : "ar";

  function change() {
    document.cookie = `ENVATO_LANGUAGE=${other}; path=/; max-age=31536000`;
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={change}
      lang={other}
      className="p-2 font-medium hover:underline hover:underline-offset-4"
    >
      {t("otherLang")}
    </button>
  );
}
