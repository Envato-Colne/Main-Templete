export type ActivityId =
  "school" | "nursery" | "hospital" | "company" | "store";

export const activities: ActivityId[] = [
  "school",
  "nursery",
  "hospital",
  "company",
  "store",
];

export const palettes: Record<
  ActivityId,
  { main: string; soft: string; accent: string }
> = {
  school: { main: "#1f6f5c", soft: "#eaf5f1", accent: "#eab54d" },
  nursery: { main: "#c9553c", soft: "#fdf1ea", accent: "#f2bd4b" },
  hospital: { main: "#14708f", soft: "#e6f3f7", accent: "#7fd3c4" },
  company: { main: "#2b3f8c", soft: "#edf0fb", accent: "#f0a35e" },
  store: { main: "#5b3a78", soft: "#f5eff9", accent: "#f09a86" },
};
