"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";

export default function TemplateGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const t = useTranslations("details");
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-white/5">
        <Image
          src={images[active]}
          alt={`${name}, ${t("image")} ${active + 1}`}
          fill
          preload
          sizes="(min-width: 1024px) 840px, 100vw"
          className="object-cover object-top"
        />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`${t("image")} ${index + 1}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`relative aspect-[16/10] overflow-hidden rounded-lg border-2 ${active === index ? "border-white" : "border-transparent opacity-60 hover:opacity-100"}`}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="144px"
                className="object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
