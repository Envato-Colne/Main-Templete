import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Sea from "@/components/Sea";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound");
  return { title: t("title") };
}

export default function NotFound() {
  return <Sea />;
}
