import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Template } from "@/interface";

export default function TemplateCard({
  template,
}: {
  template: Pick<Template, "slug" | "images"> & { project_name?: string };
}) {
  const t = useTranslations();
  const key = `items.${template.slug}`;

  return (
    <Link
      href={`/templates/${template.slug}`}
      className="group relative block aspect-[16/10] overflow-hidden rounded-xl text-white"
    >
      <Image
        src={template.images[0]}
        alt=""
        fill
        sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
        className="object-cover object-top"
      />
      <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/85 via-black/10 to-transparent p-4 transition-opacity duration-200 group-focus-visible:opacity-100 group-hover:opacity-100 pointer-fine:opacity-0">
        <h3 className="truncate text-lg font-semibold">
          {t.has(`${key}.name`) ? t(`${key}.name`) : template.project_name || template.slug}
        </h3>
        {t.has(`${key}.headline`) && (
          <p className="truncate text-sm text-white/85">{t(`${key}.headline`)}</p>
        )}
      </div>
    </Link>
  );
}
