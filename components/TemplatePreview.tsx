"use client";

import { useState } from "react";
import Browser from "./Browser";
import MiniSite from "./MiniSite";
import type { Template } from "@/data/templates";
import { text } from "@/data/text";
import type { Lang } from "@/data/site";

// معاينة كبيرة بزرار يبدل لغة القالب نفسه
export default function TemplatePreview({ template, lang }: { template: Template; lang: Lang }) {
  const [previewLang, setPreviewLang] = useState<Lang>(lang);

  return (
    <div>
      <Browser>
        <MiniSite template={template} lang={previewLang} />
      </Browser>
      {!template.image && (
        <div className="mt-5 flex items-center gap-4">
          <span className="text-muted">{text[lang].details.preview}</span>
          <div className="flex rounded-full bg-soft p-1">
            {(["ar", "en"] as const).map((item) => (
              <button
                key={item}
                type="button"
                lang={item}
                aria-pressed={previewLang === item}
                onClick={() => setPreviewLang(item)}
                className={`rounded-full px-5 py-1.5 font-medium ${previewLang === item ? "bg-primary text-white" : "text-muted"}`}
              >
                {item === "ar" ? "العربية" : "English"}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
