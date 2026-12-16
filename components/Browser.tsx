// إطار متصفح حوالين المعاينة
export default function Browser({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="flex gap-1.5 border-b border-line px-4 py-2.5" aria-hidden="true">
        <span className="size-2 rounded-full bg-[#d5dff5]" />
        <span className="size-2 rounded-full bg-[#d5dff5]" />
        <span className="size-2 rounded-full bg-[#d5dff5]" />
      </div>
      {children}
    </div>
  );
}
