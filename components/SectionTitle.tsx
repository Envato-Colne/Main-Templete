// عنوان موحد للسكاشن: كلمة زرقا فوق، وعنوان، ووصف
export default function SectionTitle({ label, title, text, center }: { label: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <p className="font-semibold text-primary">{label}</p>
      <h2 className="mt-2 text-3xl font-bold leading-[1.5] sm:text-[2.6rem] sm:leading-[1.45]">{title}</h2>
      {text && <p className="mt-4 text-lg leading-8 text-muted">{text}</p>}
    </div>
  );
}
