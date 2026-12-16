import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import TemplatesBrowser from "@/components/TemplatesBrowser";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("nav");
  return { title: t("templates") };
}

export default function TemplatesPage() {
  const t = useTranslations("templates");

  return (
    <section
      data-dark
      className="min-h-[80vh] border-b border-white/10 bg-navy text-white"
    >
      <div className="container-page pb-10 pt-28">
        <h1 className="sr-only">{t("title")}</h1>
        <Suspense>
          <TemplatesBrowser />
        </Suspense>
      </div>
    </section>
  );
}
