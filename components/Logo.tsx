import { useTranslations } from "next-intl";

export default function Logo() {
  const t = useTranslations("site");
  return (
    <span className="flex items-center gap-2.5 font-title text-xl font-bold">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#4464f0" />
        <path d="M9 25V15a7 7 0 0114 0v10h-4.5v-9.5a2.5 2.5 0 00-5 0V25z" fill="#fff" />
      </svg>
      {t("name")}
    </span>
  );
}
