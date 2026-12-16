const paths: Record<string, string> = {
  type: "M4 7V5h16v2M12 5v14M9 19h6",
  globe:
    "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  phone:
    "M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2",
  chat: "M4 20l1.5-4.2A8 8 0 1112 20a8 8 0 01-3.8-.9L4 20z",
  brush: "M14 4l6 6-8 8H6v-6l8-8zM11 7l6 6",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l4 4",
  check: "M5 12.5l4.5 4.5L19 7.5",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  dots: "M7.5 6.2a1.3 1.3 0 100 2.6 1.3 1.3 0 000-2.6zM16.5 6.2a1.3 1.3 0 100 2.6 1.3 1.3 0 000-2.6zM7.5 15.2a1.3 1.3 0 100 2.6 1.3 1.3 0 000-2.6zM16.5 15.2a1.3 1.3 0 100 2.6 1.3 1.3 0 000-2.6z",
  down: "M6 9l6 6 6-6",
  eye: "M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
};

export default function Icon({
  name,
  className = "size-6",
}: {
  name: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
