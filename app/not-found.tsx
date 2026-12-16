import Link from "next/link";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations();
  return (
    <div className="container-page py-28 text-center">
      <h1 className="text-3xl font-bold">{t("notFound.title")}</h1>
      <p className="mb-8 mt-4 text-muted">{t("notFound.text")}</p>
      <Link href="/templates" className="btn btn-primary">{t("hero.all")}</Link>
    </div>
  );
}
