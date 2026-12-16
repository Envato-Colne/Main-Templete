import Form from "next/form";
import Link from "next/link";
import { useTranslations } from "next-intl";
import Icon from "./Icon";

type Props = {
  query?: string;
  hidden?: Record<string, string>;
  clearHref?: string;
};

export default function SearchBar({
  query = "",
  hidden = {},
  clearHref,
}: Props) {
  const t = useTranslations("search");

  return (
    <Form
      action="/templates"
      scroll={false}
      role="search"
      className="mx-auto flex max-w-2xl items-center gap-2 rounded-full border border-white/10 bg-[#1c2350] p-1.5 ps-6 text-white focus-within:border-[#93a7ff]"
    >
      {Object.entries(hidden).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <input
        key={query}
        name="q"
        type="text"
        defaultValue={query}
        aria-label={t("placeholder")}
        placeholder={t("placeholder")}
        className="h-11 min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#aeb6da]"
      />
      {query && clearHref && (
        <Link
          href={clearHref}
          scroll={false}
          aria-label={t("clear")}
          className="grid size-10 place-items-center rounded-full hover:bg-white/10"
        >
          <Icon name="close" className="size-5" />
        </Link>
      )}
      <button
        type="submit"
        aria-label={t("submit")}
        className="grid size-11 shrink-0 place-items-center rounded-full bg-primary hover:bg-primary-dark"
      >
        <Icon name="search" className="size-5" />
      </button>
    </Form>
  );
}
