import { CategoryId } from "@/types";

export interface Template {
  slug: string;
  category: CategoryId;
  languages: ("ar" | "en")[];
  images: string[];
  demo?: string;
  tech?: string[];
}
