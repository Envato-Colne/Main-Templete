// بيانات الشركة: غيّرها من هنا وهتتغير في الموقع كله
export const site = {
  name: { ar: "واجهة", en: "Wajha" }, // اسم مؤقت
  whatsapp: "", // رقم الواتساب بصيغة دولية من غير + (مثال: 9665xxxxxxxx)
  email: "", // لو فاضي مش هيظهر في الفوتر
};

export type Lang = "ar" | "en";

export function isLang(value: string): value is Lang {
  return value === "ar" || value === "en";
}

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
