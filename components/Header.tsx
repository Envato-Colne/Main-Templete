"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import LanguageSwitch from "./LanguageSwitch";
import Logo from "./Logo";
import { categories } from "@/data/templates";

const glassOnDark =
  "border-white/30 bg-[linear-gradient(120deg,rgb(255_255_255/0.22),rgb(255_255_255/0.1))] shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_10px_36px_rgb(5_9_32/0.25)]";

const glassOnLight =
  "border-white/80 bg-[linear-gradient(120deg,rgb(255_255_255/0.5),rgb(226_235_255/0.28))] shadow-[inset_0_1px_0_#fff,inset_0_-1px_0_rgb(68_100_240/0.14),0_10px_36px_rgb(9_14_52/0.18)]";

export default function Header() {
  const t = useTranslations("nav");
  const c = useTranslations("categories");
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [glass, setGlass] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const watchScroll = () => {
      const hero = document.getElementById("hero");
      const end = hero ? hero.offsetHeight - 72 : 40;
      const sections = [...document.querySelectorAll("[data-dark]")];
      setGlass(window.scrollY > end);
      setDark(
        sections.some((section) => {
          const box = section.getBoundingClientRect();
          return box.top <= 40 && box.bottom > 40;
        }),
      );
    };
    const watchKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const watchPress = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    watchScroll();
    window.addEventListener("scroll", watchScroll, { passive: true });
    window.addEventListener("resize", watchScroll);
    window.addEventListener("keydown", watchKey);
    window.addEventListener("pointerdown", watchPress);
    return () => {
      window.removeEventListener("scroll", watchScroll);
      window.removeEventListener("resize", watchScroll);
      window.removeEventListener("keydown", watchKey);
      window.removeEventListener("pointerdown", watchPress);
    };
  }, [pathname]);

  const links = [
    { href: "/", label: t("home"), active: pathname === "/" },
    {
      href: "/templates",
      label: t("templates"),
      active: pathname.startsWith("/templates"),
    },
    { href: "/#services", label: t("services"), active: false },
    { href: "/#steps", label: t("steps"), active: false },
  ];

  const more = [
    ...links,
    { href: "/#faq", label: t("faq") },
    { href: "/#contact", label: t("contact") },
  ];

  const barClass = glass
    ? `px-3 backdrop-blur-md backdrop-saturate-200 sm:ps-5 ${dark ? glassOnDark : glassOnLight}`
    : "border-transparent";
  const activeClass = dark ? "bg-white text-ink" : "bg-ink text-white";
  const linkClass = dark ? "hover:bg-white/15" : "hover:bg-ink/10";
  const buttonClass = dark
    ? "bg-white text-ink group-hover:bg-[#cfdcff]"
    : "bg-ink text-white group-hover:bg-primary";

  function close() {
    setOpen(false);
  }

  return (
    <header
      ref={header}
      className="pointer-events-none fixed inset-x-0 top-0 z-20"
    >
      <div className="container-page pt-2">
        <div
          className={`pointer-events-auto flex h-16 items-center gap-3 rounded-full border transition-all duration-300 ${
            dark ? "text-white" : "text-ink"
          } ${barClass}`}
        >
          <Link href="/" onClick={close} className="me-auto">
            <Logo />
          </Link>

          <nav
            className={`hidden rounded-full border p-1 transition-colors duration-300 lg:flex ${
              glass ? "border-transparent" : "border-white/25 bg-navy/45"
            }`}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                className={`rounded-full px-5 py-2 font-medium transition-colors ${
                  link.active ? activeClass : linkClass
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* <LanguageSwitch /> */}

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={t("menu")}
            className="group flex items-center gap-1 font-semibold"
          >
            <span
              className={`hidden h-11 items-center rounded-full px-6 transition-colors sm:flex ${buttonClass}`}
            >
              {t("menu")}
            </span>
            <span
              className={`grid size-11 place-items-center rounded-full transition-colors ${buttonClass}`}
            >
              <Icon name={open ? "close" : "dots"} className="size-5" />
            </span>
          </button>
        </div>

        {open && (
          <nav
            aria-label={t("menu")}
            className="pointer-events-auto mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-[2rem] border border-white/70 bg-white/75 text-ink shadow-[0_24px_60px_rgb(9_14_52/0.2)] backdrop-blur-xl backdrop-saturate-150"
          >
            <div className="grid gap-10 p-7 sm:grid-cols-2 lg:p-12">
              <ul className="grid content-start gap-1 font-title text-2xl font-medium lg:text-3xl">
                {more.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={close}
                      className="inline-block py-1.5 hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div>
                <p className="text-ink/75">{t("sectors")}</p>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {categories.map((id) => (
                    <li key={id}>
                      <Link
                        href={`/templates?activity=${id}`}
                        onClick={close}
                        className="block rounded-full border border-ink/25 px-5 py-2.5 font-medium hover:border-ink hover:bg-ink hover:text-white"
                      >
                        {c(`${id}.label`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
