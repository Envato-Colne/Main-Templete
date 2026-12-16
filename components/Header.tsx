"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import Icon from "./Icon";
import LanguageSwitch from "./LanguageSwitch";
import Logo from "./Logo";
import { categories } from "@/data/templates";

export default function Header() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");
  const c = useTranslations("categories");

  const links = [
    { href: "/templates", label: t("templates") },
    { href: "/#services", label: t("services") },
    { href: "/#steps", label: t("steps") },
    { href: "/#faq", label: t("faq") },
  ];

  const sectors = categories.map((id) => ({ href: `/templates?activity=${id}`, label: c(`${id}.label`) }));

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur-sm">
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="me-auto ms-10 hidden items-center gap-9 lg:flex">
          {/* قائمة الأنشطة: بتفتح بالماوس أو بالكيبورد */}
          <div className="group relative">
            <Link href="/#sectors" className="flex items-center gap-1.5 py-3 font-medium hover:text-primary">
              {t("sectors")}
              <Icon name="down" className="size-4" />
            </Link>
            <div className="card invisible absolute start-0 top-full w-60 border border-line py-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {sectors.map((link) => (
                <Link key={link.href} href={link.href} onClick={(event) => event.currentTarget.blur()} className="block px-5 py-2.5 hover:bg-soft hover:text-primary">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="font-medium hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <LanguageSwitch />
          <Link href="/#contact" className="hidden rounded-full bg-primary px-6 py-2.5 font-semibold text-white hover:bg-primary-dark sm:block">
            {t("contact")}
          </Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t("menu")} className="p-2 lg:hidden">
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-white lg:hidden">
          <div className="container-page flex flex-col py-3">
            {[{ href: "/#sectors", label: t("sectors") }, ...links, { href: "/#contact", label: t("contact") }].map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-3 font-medium">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
