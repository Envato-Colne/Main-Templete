import Link from "next/link";
import Logo from "./Logo";
import { categories } from "@/data/templates";
import { text } from "@/data/text";
import { site, type Lang } from "@/data/site";

export default function Footer({ lang }: { lang: Lang }) {
  const t = text[lang];
  const links = [
    { href: `/${lang}/templates`, label: t.nav.templates },
    { href: `/${lang}#services`, label: t.nav.services },
    { href: `/${lang}#faq`, label: t.nav.faq },
    { href: `/${lang}#contact`, label: t.nav.contact },
  ];

  return (
    <footer className="bg-navy text-[#b4c0e0]">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-[2fr_1fr_1fr]">
        <div>
          <div className="text-white">
            <Logo lang={lang} />
          </div>
          <p className="mt-4 max-w-xs leading-7">{t.footer.text}</p>
          {site.email && <a href={`mailto:${site.email}`} className="mt-3 inline-block hover:text-white">{site.email}</a>}
        </div>
        <div>
          <h2 className="font-semibold text-white">{t.footer.activities}</h2>
          <ul className="mt-4 space-y-3">
            {categories.map((category) => (
              <li key={category.id}>{category.label[lang]}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-white">{t.footer.links}</h2>
          <ul className="mt-4 space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-6 text-sm">{site.name[lang]}. {t.footer.rights}.</p>
      </div>
    </footer>
  );
}
