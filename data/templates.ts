import { Template } from "@/interface";
import { CategoryId } from "@/types";

export const categories: CategoryId[] = [
  "school",
  "nursery",
  "hospital",
  "company",
  "store",
  "app",
  "media",
];

export const templates: Template[] = [
  {
    slug: "vendora",
    category: "store",
    languages: ["en"],
    images: [
      "/templates/vendora.webp",
      "/templates/vendora-2.webp",
      "/templates/vendora-3.webp",
    ],
    demo: "https://vendora-eg.vercel.app",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Stripe"],
  },
  {
    slug: "cinaflix",
    category: "media",
    languages: ["en"],
    images: [
      "/templates/cinaflix-trending.webp",
      "/templates/cinaflix.webp",
      "/templates/cinaflix-movies.webp",
      "/templates/cinaflix-details.webp",
    ],
    demo: "https://cinaflix.pages.dev",
    tech: ["React", "React Router", "Sass", "TMDB API"],
  },
  {
    slug: "taskflow",
    category: "app",
    languages: ["en"],
    images: [
      "/templates/taskflow.webp",
      "/templates/taskflow-home.webp",
      "/templates/taskflow-list.webp",
      "/templates/taskflow-add.webp",
    ],
    demo: "https://to-do-full-app.vercel.app",
    tech: ["React", "TypeScript", "Tailwind CSS", "TanStack Query", "Strapi"],
  },
];
