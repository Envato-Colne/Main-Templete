import Link from "next/link";
import { text } from "@/data/text";

// not-found مبياخدش params، فالصفحة باللغتين
export default function NotFound() {
  return (
    <div className="container-page grid gap-12 py-28 text-center md:grid-cols-2">
      {(["ar", "en"] as const).map((lang) => (
        <div key={lang} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
          <h2 className="text-3xl font-bold">{text[lang].notFound.title}</h2>
          <p className="mb-8 mt-4 text-muted">{text[lang].notFound.text}</p>
          <Link href={`/${lang}/templates`} className="btn btn-primary">{text[lang].hero.all}</Link>
        </div>
      ))}
    </div>
  );
}
