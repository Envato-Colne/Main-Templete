// خلفية الهيرو: كثبان رملية وقت الغروب
export default function Dunes() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden rtl:-scale-x-100">
      <div className="absolute inset-0 bg-[linear-gradient(#090e34_15%,#1b2870_70%)]" />
      {/* ضوء الشمس عند الأفق */}
      <div className="absolute -inset-x-[20%] bottom-[8%] h-[380px] lg:-right-[10%] lg:bottom-[12%] lg:left-auto lg:h-[75%] lg:w-[75%] bg-[radial-gradient(closest-side,rgb(240_155_110/0.55),rgb(125_100_190/0.28)_55%,transparent)]" />
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[260px] w-full lg:h-[42%]">
        <path d="M0 120C180 70 330 130 520 104S860 30 1060 84s260 18 380-12v248H0z" fill="#1a246a" />
        <path d="M0 190c210-60 380-10 600 4s380-100 560-58 200 26 280 4v180H0z" fill="#121a54" />
        <path d="M1160 136c-70 40-150 60-190 184h470V140c-80 22-200 38-280-4z" fill="#0e1545" />
        <path d="M0 262c260-70 470 6 760-14s440-60 680-22v94H0z" fill="#090e34" />
      </svg>
    </div>
  );
}
