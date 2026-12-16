import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async () => {
  const store = await cookies();
  const locale = store.get("ENVATO_LANGUAGE")?.value === "en" ? "en" : "ar";

  return {
    locale,
    messages: (await import(`../languages/${locale}.json`)).default,
  };
});
