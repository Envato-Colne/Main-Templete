import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import TemplatesBrowser from "@/components/TemplatesBrowser";
import { ApiProjectsResponse } from "./_types/template.t";


export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("nav");
  return { title: t("templates") };
}

async function Templates() {
  const data = await fetch("https://cms-mauve-iota.vercel.app/api/projects")
  const projects: ApiProjectsResponse = await data.json()
  return <TemplatesBrowser projects={projects.data} />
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
          <Templates />
        </Suspense>
      </div>
    </section>
  );
}
