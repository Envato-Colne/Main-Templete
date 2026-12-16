"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import Icon from "./Icon";
import Logo from "./Logo";
import { text } from "@/data/text";
import type { Lang } from "@/data/site";

export default function Header({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const t = text[lang].nav;

  const links = [
    { href: `/${lang}/templates`, label: t.templates },
    { href: `/${lang}#services`, label: t.services },
    { href: `/${lang}#steps`, label: t.steps },
    { href: `/${lang}#faq`, label: t.faq },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="container-page flex h-18 items-center justify-between gap-6">
        <Link href={`/${lang}`} onClick={() => setOpen(false)}>
          <Logo lang={lang} />
        </Link>

        <nav className="hidden gap-8 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="font-medium text-muted hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <Suspense fallback={null}>
            <LanguageLink lang={lang} />
          </Suspense>
          <Link href={`/${lang}#contact`} className="hidden rounded-full bg-primary px-6 py-2.5 font-semibold text-white hover:bg-primary-dark sm:block">
            {t.contact}
          </Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t.menu} className="p-2 lg:hidden">
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-white lg:hidden">
          <div className="container-page flex flex-col py-3">
            {[...links, { href: `/${lang}#contact`, label: t.contact }].map((link) => (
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

// بيفتح نفس الصفحة باللغة التانية
function LanguageLink({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const other = lang === "ar" ? "en" : "ar";
  return (
    <Link href={pathname.replace(`/${lang}`, `/${other}`)} lang={other} className="p-2 font-medium text-muted hover:text-primary">
      {text[lang].nav.otherLang}
    </Link>
  );
}
