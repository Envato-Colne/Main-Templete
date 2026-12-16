import type { CategoryId } from "@/data/templates";

// رسمة بسيطة لكل نشاط، بتاخد ألوان القالب من المتغيرات --c و --soft و --accent
// whole: تظهر الرسمة كاملة من غير قص (للإطارات العريضة)
export default function Art({ category, whole }: { category: CategoryId; whole?: boolean }) {
  return (
    <svg viewBox="0 0 400 260" className="block h-full w-full overflow-visible" preserveAspectRatio={whole ? "xMidYMax meet" : "xMidYMax slice"} aria-hidden="true">
      {category === "school" && <School />}
      {category === "nursery" && <Nursery />}
      {category === "hospital" && <Hospital />}
      {category === "company" && <Company />}
    </svg>
  );
}

const main = "var(--c)";
const soft = "var(--soft)";
const accent = "var(--accent)";

// مبنى بشرفات ومثلثات من العمارة النجدية
function School() {
  return (
    <>
      <rect x="-400" width="1200" height="260" fill={accent} opacity="0.28" />
      <circle cx="322" cy="62" r="28" fill={accent} />
      <path d="M-400 214h1200v46H-400z" fill={main} opacity="0.25" />
      <path d="M40 130l12-18 12 18 12-18 12 18 12-18 12 18v100H40z" fill={main} opacity="0.75" />
      <path d="M288 130l12-18 12 18 12-18 12 18 12-18 12 18v100h-72z" fill={main} opacity="0.75" />
      <path d="M116 96l14-22 14 22 14-22 14 22 14-22 14 22 14-22 14 22 14-22 14 22 14-22 14 22v134H116z" fill={main} />
      <path d="M176 230v-50a24 24 0 0148 0v50z" fill={soft} />
      <path d="M200 156v74" stroke={main} strokeWidth="2" />
      <path d="M134 118l9 15h-18zM166 118l9 15h-18zM200 118l9 15h-18zM234 118l9 15h-18zM266 118l9 15h-18z" fill={accent} />
      <g fill={soft}>
        <rect x="130" y="156" width="26" height="34" rx="13" />
        <rect x="244" y="156" width="26" height="34" rx="13" />
        <rect x="62" y="152" width="28" height="30" rx="4" opacity="0.8" />
        <rect x="310" y="152" width="28" height="30" rx="4" opacity="0.8" />
      </g>
    </>
  );
}

// مكعبات وكورة وقوس قزح
function Nursery() {
  return (
    <>
      <rect x="-400" width="1200" height="260" fill={accent} opacity="0.22" />
      <path d="M-400 216h1200v44H-400z" fill={accent} opacity="0.5" />
      <g fill="none" strokeWidth="18">
        <path d="M110 218a92 92 0 01184 0" stroke={main} />
        <path d="M130 218a72 72 0 01144 0" stroke={accent} />
        <path d="M150 218a52 52 0 01104 0" stroke="#fff" />
        <path d="M169 218a33 33 0 0166 0" stroke={main} opacity="0.5" />
      </g>
      <rect x="28" y="168" width="52" height="52" rx="8" fill={main} />
      <path d="M54 180l15 27H39z" fill={soft} />
      <rect x="36" y="114" width="52" height="52" rx="8" fill={accent} transform="rotate(-7 62 140)" />
      <circle cx="62" cy="140" r="13" fill="#fff" />
      <circle cx="338" cy="190" r="31" fill={main} />
      <path d="M309 180c18 12 42 12 58 0M309 202c18-10 42-10 58 0" stroke={soft} strokeWidth="5" fill="none" />
      <path d="M62 62h62a15 15 0 000-30 24 24 0 00-44-5 18 18 0 00-18 35zM290 84h54a13 13 0 000-26 21 21 0 00-38-4 15 15 0 00-16 30z" fill="#fff" />
    </>
  );
}

const windows = [
  [70, 144], [98, 144], [70, 178], [98, 178],
  [284, 124], [314, 124], [284, 158], [314, 158], [284, 192], [314, 192],
];

// مبنى مستشفى عليه هلال وخط نبض
function Hospital() {
  return (
    <>
      <rect x="-400" width="1200" height="260" fill={accent} opacity="0.28" />
      <path d="M-400 220h1200v40H-400z" fill={main} opacity="0.22" />
      <rect x="56" y="126" width="96" height="104" rx="6" fill={main} opacity="0.6" />
      <rect x="248" y="104" width="100" height="126" rx="6" fill={main} opacity="0.6" />
      <rect x="132" y="52" width="136" height="178" rx="8" fill={main} />
      <circle cx="200" cy="92" r="25" fill="#fff" />
      <path d="M207 76a17 17 0 100 32 14 14 0 110-32z" fill={main} />
      <path d="M148 146h28l8-15 12 30 10-22 6 7h40" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M180 230v-38h40v38z" fill={soft} />
      <path d="M200 192v38" stroke={main} strokeWidth="2" />
      {windows.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="18" height="20" rx="3" fill={soft} opacity="0.85" />
      ))}
    </>
  );
}

// أبراج أعمال
function Company() {
  return (
    <>
      <rect x="-400" width="1200" height="260" fill={accent} opacity="0.22" />
      <circle cx="84" cy="76" r="30" fill={accent} />
      <path d="M0 260V176h44v-26h52v110z" fill={main} opacity="0.35" />
      <path d="M310 260V128l48-24v30h42v126z" fill={main} opacity="0.35" />
      <path d="M92 260V118l58-34v176z" fill={main} opacity="0.7" />
      <path d="M160 260V62l40-34 40 34v198z" fill={main} />
      <path d="M250 260V108l62 30v122z" fill={main} opacity="0.7" />
      <path d="M200 28v232M160 62l40 36 40-36M160 122l40 36 40-36M160 182l40 36 40-36" fill="none" stroke={soft} strokeWidth="3" opacity="0.7" />
      <path d="M92 150l58-28M92 182l58-28M92 214l58-28M250 140l62 28M250 172l62 28M250 204l62 28" stroke={soft} strokeWidth="3" opacity="0.5" />
    </>
  );
}
