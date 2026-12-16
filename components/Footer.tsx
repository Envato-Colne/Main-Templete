import Link from "next/link";
import { useTranslations } from "next-intl";
import Logo from "./Logo";
import { site } from "@/data/site";
import { categories } from "@/data/templates";

export default function Footer() {
  const t = useTranslations();
  const links = [
    { href: "/templates", label: t("nav.templates") },
    { href: "/#services", label: t("nav.services") },
    { href: "/#faq", label: t("nav.faq") },
    { href: "/#contact", label: t("nav.contact") },
  ];

  return (
    <footer data-dark className="bg-navy text-[#b4c0e0]">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-[2fr_1fr_1fr] lg:py-24">
        <div>
          <div className="text-white">
            <Logo />
          </div>
          <p className="mt-8 font-title text-4xl font-bold text-white">
            {t("footer.talk")}
          </p>
          <p className="mt-4 max-w-xs leading-7">{t("footer.text")}</p>
          {site.email && (
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block hover:text-white"
            >
              {site.email}
            </a>
          )}
        </div>
        <div>
          <h2 className="font-semibold text-white">{t("footer.activities")}</h2>
          <ul className="mt-4 space-y-3">
            {categories.map((id) => (
              <li key={id}>
                <Link
                  href={`/templates?activity=${id}`}
                  className="hover:text-white"
                >
                  {t(`categories.${id}.label`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-white">{t("footer.links")}</h2>
          <ul className="mt-4 space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-6 text-sm">
          {t("site.name")}. {t("footer.rights")}.
        </p>
      </div>
    </footer>
  );
}
