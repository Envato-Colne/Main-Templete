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
  "academy",
  "game",
];

export const templates: Template[] = [
  {
    slug: "game",
    category: "game",
    languages: ["ar", "en"],
    images: [
      "/templates/MYKD/1.png",
      "/templates/MYKD/2.png",
      "/templates/MYKD/3.png",
      "/templates/MYKD/4.png",
      "/templates/MYKD/5.png",
      "/templates/MYKD/6.png",
      "/templates/MYKD/7.png",
    ],
    demo: "https://snowy-beige-reindeer-98.hostingersite.com/?lang=en",
    tech: ["WordPress", "Elementor", "Polylang", "Rank Math", "LiteSpeed"],
  },
  {
    slug: "manarah",
    category: "school",
    languages: ["ar", "en"],
    images: [
      "/templates/manarah.webp",
      "/templates/manarah-2.webp",
      "/templates/manarah-3.webp",
      "/templates/manarah-4.webp",
      "/templates/manarah-5.webp",
    ],
    demo: "https://stable-deeppink-spider-98.hostingersite.com",
    tech: ["WordPress", "Elementor", "Polylang", "Rank Math", "LiteSpeed"],
  },
  {
    slug: "madar",
    category: "academy",
    languages: ["ar", "en"],
    images: [
      "/templates/madar/1.png",
      "/templates/madar/2.png",
      "/templates/madar/3.png",
      "/templates/madar/4.png",
      "/templates/madar/5.png",
      "/templates/madar/6.png",
      "/templates/madar/7.png",
      "/templates/madar/8.png",
      "/templates/madar/9.png",
    ],
    demo: "https://simple-orange-gnat-72.hostingersite.com",
    tech: ["WordPress", "Elementor", "Polylang", "Rank Math", "LiteSpeed"],
  },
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
