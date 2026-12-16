// كل القوالب المعروضة للبيع. عشان تضيف قالب جديد: انسخ عنصر وغيّر بياناته.

export type CategoryId = "school" | "nursery" | "hospital" | "company";
type Text = { ar: string; en: string };

export type Category = {
  id: CategoryId;
  label: Text; // اسم التصنيف
  single: Text; // اسم النشاط
  menu: { ar: string[]; en: string[] }; // المنيو اللي بيظهر جوه المعاينة
  pages: { ar: string[]; en: string[] };
  features: { ar: string[]; en: string[] };
};

export type Template = {
  slug: string;
  category: CategoryId;
  name: Text;
  headline: Text; // العنوان اللي جوه المعاينة
  description: Text;
  layout: "split" | "center" | "cover";
  color: string;
  soft: string;
  accent: string;
  image?: string; // سكرين شوت حقيقية من public، لو موجودة بتظهر مكان الرسمة
  demo?: string; // لينك المعاينة الحية، لو موجود بيظهر الزرار
};

export const categories: Category[] = [
  {
    id: "school",
    label: { ar: "المدارس", en: "Schools" },
    single: { ar: "مدرسة", en: "School" },
    menu: {
      ar: ["المراحل", "القبول", "الأنشطة"],
      en: ["Stages", "Admissions", "Activities"],
    },
    pages: {
      ar: ["الرئيسية", "عن المدرسة", "المراحل الدراسية", "القبول والتسجيل", "الأخبار والأنشطة", "تواصل معنا"],
      en: ["Home", "About the school", "School stages", "Admissions", "News and activities", "Contact"],
    },
    features: {
      ar: ["نموذج تسجيل طالب جديد", "صفحة مستقلة لكل مرحلة", "تقويم للعام الدراسي", "معرض صور للفعاليات"],
      en: ["New student registration form", "A page for every stage", "School year calendar", "Event photo gallery"],
    },
  },
  {
    id: "nursery",
    label: { ar: "الحضانات", en: "Nurseries" },
    single: { ar: "حضانة", en: "Nursery" },
    menu: {
      ar: ["يومنا", "البرامج", "التسجيل"],
      en: ["Our day", "Programs", "Enrol"],
    },
    pages: {
      ar: ["الرئيسية", "عن الحضانة", "البرامج والأعمار", "يوم الطفل", "معرض الصور", "التسجيل"],
      en: ["Home", "About the nursery", "Programs and ages", "A child's day", "Gallery", "Enrolment"],
    },
    features: {
      ar: ["طلب زيارة للحضانة", "عرض البرامج حسب العمر", "جدول اليوم والوجبات", "أسئلة أولياء الأمور"],
      en: ["Book a nursery visit", "Programs listed by age", "Daily schedule and meals", "Parents' questions"],
    },
  },
  {
    id: "hospital",
    label: { ar: "المستشفيات والعيادات", en: "Hospitals and clinics" },
    single: { ar: "مستشفى", en: "Hospital" },
    menu: {
      ar: ["العيادات", "الأطباء", "المواعيد"],
      en: ["Clinics", "Doctors", "Booking"],
    },
    pages: {
      ar: ["الرئيسية", "العيادات", "الأطباء", "حجز موعد", "التأمين المقبول", "الفروع والتواصل"],
      en: ["Home", "Clinics", "Doctors", "Book a visit", "Accepted insurance", "Branches and contact"],
    },
    features: {
      ar: ["نموذج طلب موعد", "صفحة لكل طبيب", "قائمة شركات التأمين", "زر اتصال سريع للطوارئ"],
      en: ["Appointment request form", "A page for every doctor", "Insurance company list", "Quick emergency call button"],
    },
  },
  {
    id: "company",
    label: { ar: "الشركات", en: "Companies" },
    single: { ar: "شركة", en: "Company" },
    menu: {
      ar: ["خدماتنا", "أعمالنا", "من نحن"],
      en: ["Services", "Work", "About"],
    },
    pages: {
      ar: ["الرئيسية", "من نحن", "الخدمات", "الأعمال", "الوظائف", "تواصل معنا"],
      en: ["Home", "About", "Services", "Work", "Careers", "Contact"],
    },
    features: {
      ar: ["نموذج طلب عرض سعر", "صفحة تفاصيل لكل مشروع", "ملف تعريفي للتحميل", "نموذج تقديم على الوظائف"],
      en: ["Quote request form", "A detail page per project", "Downloadable company profile", "Job application form"],
    },
  },
];

// قوالب تجريبية للعرض: بدّلها بالقوالب الحقيقية لما تجهز
export const templates: Template[] = [
  {
    slug: "manar",
    category: "school",
    name: { ar: "منار", en: "Manar" },
    headline: { ar: "تعليم يبني جيل الغد", en: "Learning that builds tomorrow" },
    description: {
      ar: "قالب لمدرسة أهلية يضع التسجيل والمراحل الدراسية أمام ولي الأمر من أول شاشة.",
      en: "For private schools. Admissions and school stages are in front of parents from the first screen.",
    },
    layout: "split",
    color: "#1f6f5c",
    soft: "#eaf5f1",
    accent: "#eab54d",
  },
  {
    slug: "nabd",
    category: "hospital",
    name: { ar: "نبض", en: "Nabd" },
    headline: { ar: "رعاية تطمئن لها عائلتك", en: "Care your family can trust" },
    description: {
      ar: "قالب لمستشفى متعدد العيادات، يصل فيه المريض إلى الطبيب المناسب ثم يطلب موعدًا.",
      en: "For multi-clinic hospitals. Patients find the right doctor, then request an appointment.",
    },
    layout: "cover",
    color: "#14708f",
    soft: "#e6f3f7",
    accent: "#7fd3c4",
  },
  {
    slug: "baraem",
    category: "nursery",
    name: { ar: "براعم", en: "Baraem" },
    headline: { ar: "أول خطوة، وأجمل بداية", en: "First steps, happy start" },
    description: {
      ar: "قالب مرح وهادئ لحضانة، يعرض يوم الطفل وبرامج كل عمر ويدعو الأهل للزيارة.",
      en: "Playful but calm. Shows a child's day and the programs for each age, and invites parents to visit.",
    },
    layout: "center",
    color: "#d9674e",
    soft: "#fdf1ea",
    accent: "#f2bd4b",
  },
  {
    slug: "ofoq",
    category: "company",
    name: { ar: "أفق", en: "Ofoq" },
    headline: { ar: "نحوّل خططك إلى مشاريع", en: "We turn plans into projects" },
    description: {
      ar: "قالب لشركات المقاولات والاستشارات، يبرز الأعمال السابقة ويسهّل طلب عرض السعر.",
      en: "For contracting and consulting firms. Puts past work first and makes quotes easy to request.",
    },
    layout: "split",
    color: "#2b3f8c",
    soft: "#edf0fb",
    accent: "#f0a35e",
  },
  {
    slug: "shifa",
    category: "hospital",
    name: { ar: "شفاء", en: "Shifa" },
    headline: { ar: "عيادتك أقرب مما تتوقع", en: "Your clinic, closer than you think" },
    description: {
      ar: "قالب خفيف لعيادة أو مجمع طبي صغير، بصفحات قليلة وطلب موعد واضح.",
      en: "A light template for a single clinic or small medical centre, with few pages and clear booking.",
    },
    layout: "center",
    color: "#2a7d6f",
    soft: "#ebf6f3",
    accent: "#f09a86",
  },
  {
    slug: "rowad",
    category: "school",
    name: { ar: "رواد", en: "Rowad" },
    headline: { ar: "هنا يبدأ طريق التميز", en: "Where excellence begins" },
    description: {
      ar: "قالب لمجمع تعليمي بأكثر من مرحلة، مع قسم للبنين وآخر للبنات.",
      en: "For school complexes with several stages, with separate boys' and girls' sections.",
    },
    layout: "cover",
    color: "#54407f",
    soft: "#f2eef9",
    accent: "#f0bf62",
  },
  {
    slug: "rukn",
    category: "company",
    name: { ar: "ركن", en: "Rukn" },
    headline: { ar: "شريكك في كل قرار", en: "Your partner in every decision" },
    description: {
      ar: "قالب رسمي لمكاتب المحاماة والمحاسبة والشركات الخدمية.",
      en: "A formal template for law firms, accountants and service companies.",
    },
    layout: "center",
    color: "#23454f",
    soft: "#ecf2f3",
    accent: "#cfa265",
  },
  {
    slug: "farasha",
    category: "nursery",
    name: { ar: "فراشة", en: "Farasha" },
    headline: { ar: "نلعب، نتعلم، ونكبر معًا", en: "We play, learn and grow" },
    description: {
      ar: "قالب ملوّن لروضة أو مركز ضيافة أطفال، مع معرض صور كبير.",
      en: "A colourful template for kindergartens and child care centres, with a large photo gallery.",
    },
    layout: "split",
    color: "#3f7fb5",
    soft: "#ebf4fb",
    accent: "#f28f7c",
  },
];

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)!;
}
