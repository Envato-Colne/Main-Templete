// شبكة نقط للزينة
export default function Dots({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute text-primary bg-[radial-gradient(currentColor_2.5px,transparent_2.5px)] bg-[size:22px_22px] ${className}`}
    />
  );
}
