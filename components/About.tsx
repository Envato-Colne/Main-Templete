import { useTranslations } from "next-intl";
import Icon from "./Icon";
import SectionTitle from "./SectionTitle";
import { site, whatsappLink } from "@/data/site";

export default function About() {
  const t = useTranslations();
  const round = "grid size-11 place-items-center rounded-full border border-line text-muted hover:border-primary hover:text-primary";
  return (
    <section id="about" className="container-page grid gap-12 py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-24 lg:py-28">
      <SectionTitle label={t("about.label")} title={t("about.title")} text={t("about.text")} />
      <div className="lg:pt-3">
        <h3 className="text-2xl font-semibold">{t("about.connectTitle")}</h3>
        <p className="mt-4 leading-8 text-muted">{t("about.connectText")}</p>
        <div className="mt-6 flex gap-3">
          <a href={whatsappLink(t("contact.greeting"))} target="_blank" rel="noopener" aria-label={t("hero.whatsapp")} className={round}>
            <Icon name="chat" className="size-5" />
          </a>
          {site.email && (
            <a href={`mailto:${site.email}`} aria-label={site.email} className={round}>
              <Icon name="mail" className="size-5" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
