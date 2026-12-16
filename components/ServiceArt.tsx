// رسومات كروت الخدمات: قالب جاهز، قالب معدّل، موقع من الصفر
export default function ServiceArt({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 400 270" className="block w-full" aria-hidden="true">
      {index === 0 && (
        <>
          <rect width="400" height="270" fill="#dfe5fd" />
          <rect x="112" y="40" width="216" height="150" rx="8" fill="#b3c0f9" />
          <rect x="92" y="62" width="216" height="150" rx="8" fill="#8197f5" />
          <rect x="72" y="84" width="216" height="186" rx="8" fill="#fff" />
          <path d="M72 106h216" stroke="#dfe5fd" strokeWidth="2" />
          <rect x="188" y="124" width="84" height="12" rx="6" fill="#1d2144" />
          <rect x="208" y="146" width="64" height="8" rx="4" fill="#c3cae6" />
          <rect x="222" y="166" width="50" height="18" rx="4" fill="#4464f0" />
          <path d="M88 124h80v62H88z" fill="#f6cf7d" />
          <path d="M98 186v-32l10-12 10 12 10-12 10 12 10-12 10 12v32z" fill="#1f6f5c" />
          <rect x="88" y="204" width="54" height="66" rx="4" fill="#eef1fe" />
          <rect x="153" y="204" width="54" height="66" rx="4" fill="#eef1fe" />
          <rect x="218" y="204" width="54" height="66" rx="4" fill="#eef1fe" />
        </>
      )}
      {index === 1 && (
        <>
          <rect width="400" height="270" fill="#4464f0" />
          <rect x="60" y="54" width="210" height="150" rx="8" fill="#fff" />
          <rect x="164" y="78" width="88" height="12" rx="6" fill="#1d2144" />
          <rect x="190" y="100" width="62" height="8" rx="4" fill="#c3cae6" />
          <rect x="78" y="78" width="70" height="56" rx="6" fill="#f2907c" />
          <rect x="78" y="150" width="174" height="36" rx="6" fill="none" stroke="#4464f0" strokeWidth="2" strokeDasharray="6 5" />
          <path d="M165 161v14M158 168h14" stroke="#4464f0" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="238" y="130" width="112" height="104" rx="8" fill="#090e34" />
          <circle cx="264" cy="158" r="11" fill="#f2907c" />
          <circle cx="294" cy="158" r="11" fill="#f6cf7d" />
          <circle cx="324" cy="158" r="11" fill="#7fd3c4" />
          <path d="M256 190h76M256 212h76" stroke="#3b4379" strokeWidth="5" strokeLinecap="round" />
          <circle cx="310" cy="190" r="8" fill="#fff" />
          <circle cx="278" cy="212" r="8" fill="#fff" />
        </>
      )}
      {index === 2 && (
        <>
          <rect width="400" height="270" fill="#cfeee7" />
          <rect x="52" y="48" width="236" height="170" rx="8" fill="#090e34" />
          <g strokeWidth="7" strokeLinecap="round">
            <path d="M76 82h40" stroke="#8197f5" />
            <path d="M130 82h66" stroke="#7fd3c4" />
            <path d="M96 106h64" stroke="#f6cf7d" />
            <path d="M174 106h30" stroke="#56609b" />
            <path d="M96 130h34" stroke="#f2907c" />
            <path d="M144 130h82" stroke="#56609b" />
            <path d="M96 154h52" stroke="#7fd3c4" />
            <path d="M76 178h40" stroke="#8197f5" />
          </g>
          <rect x="256" y="92" width="94" height="158" rx="14" fill="#fff" />
          <rect x="268" y="112" width="70" height="46" rx="6" fill="#4464f0" />
          <path d="M338 174h-50M338 190h-34" stroke="#c3cae6" strokeWidth="7" strokeLinecap="round" />
          <rect x="268" y="208" width="70" height="20" rx="10" fill="#1d2144" />
        </>
      )}
    </svg>
  );
}
