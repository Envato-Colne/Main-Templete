import { palettes, type ActivityId } from "@/data/preview";

type Colors = { main: string; soft: string; accent: string };

function School({ main, soft, accent }: Colors) {
  return (
    <>
      <circle cx="318" cy="66" r="30" fill={accent} />
      <path d="M0 250h400v70H0z" fill={main} opacity="0.3" />
      <path
        d="M28 168l12-18 12 18 12-18 12 18 12-18 12 18v100H28zM300 168l12-18 12 18 12-18 12 18 12-18 12 18v100h-72z"
        fill={main}
        opacity="0.75"
      />
      <path
        d="M116 126l14-24 14 24 14-24 14 24 14-24 14 24 14-24 14 24 14-24 14 24 14-24 14 24v142H116z"
        fill={main}
      />
      <path
        d="M134 150l9 15h-18zM166 150l9 15h-18zM200 150l9 15h-18zM234 150l9 15h-18zM266 150l9 15h-18z"
        fill={accent}
      />
      <path
        d="M174 268v-54a26 26 0 0152 0v54zM130 222v-18a13 13 0 0126 0v18zM244 222v-18a13 13 0 0126 0v18z"
        fill={soft}
      />
    </>
  );
}

function Nursery({ main, soft, accent }: Colors) {
  return (
    <>
      <path d="M0 256h400v64H0z" fill={accent} opacity="0.6" />
      <g fill="none" strokeWidth="22">
        <path d="M94 258a106 106 0 01212 0" stroke={main} />
        <path d="M118 258a82 82 0 01164 0" stroke={accent} />
        <path d="M142 258a58 58 0 01116 0" stroke="#ffffff" />
      </g>
      <rect x="22" y="204" width="56" height="56" rx="9" fill={main} />
      <path d="M50 218l16 28H34z" fill={soft} />
      <rect x="30" y="146" width="56" height="56" rx="9" fill={accent} />
      <circle cx="58" cy="174" r="14" fill="#ffffff" />
      <circle cx="346" cy="228" r="33" fill={main} />
      <path
        d="M70 84h62a15 15 0 000-30 24 24 0 00-44-5 18 18 0 00-18 35zM282 108h54a13 13 0 000-26 21 21 0 00-38-4 15 15 0 00-16 30z"
        fill="#ffffff"
      />
    </>
  );
}

function Hospital({ main, soft, accent }: Colors) {
  return (
    <>
      <path d="M0 258h400v62H0z" fill={main} opacity="0.25" />
      <path
        d="M44 158h100v110H44zM256 134h104v134H256z"
        fill={main}
        opacity="0.65"
      />
      <rect x="126" y="76" width="148" height="192" rx="8" fill={main} />
      <circle cx="200" cy="122" r="28" fill="#ffffff" />
      <path d="M208 104a19 19 0 100 36 16 16 0 110-36z" fill={main} />
      <path
        d="M144 186h30l9-17 13 34 11-25 7 8h42"
        fill="none"
        stroke="#ffffff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M178 268v-40h44v40zM60 178h20v22H60zM92 178h20v22H92zM60 216h20v22H60zM92 216h20v22H92zM290 156h20v22h-20zM324 156h20v22h-20zM290 194h20v22h-20zM324 194h20v22h-20z"
        fill={soft}
      />
      <circle cx="70" cy="70" r="24" fill={accent} />
    </>
  );
}

function Company({ main, soft, accent }: Colors) {
  return (
    <>
      <circle cx="80" cy="84" r="32" fill={accent} />
      <path
        d="M0 214h44v-28h54v134H0zM306 164l50-26v34h44v148h-94z"
        fill={main}
        opacity="0.35"
      />
      <path
        d="M88 150l62-36v206H88zM250 138l64 32v150h-64z"
        fill={main}
        opacity="0.7"
      />
      <path d="M158 92l42-38 42 38v228h-84z" fill={main} />
      <path
        d="M200 54v266M158 92l42 38 42-38M158 154l42 38 42-38M158 216l42 38 42-38"
        fill="none"
        stroke={soft}
        strokeWidth="3"
      />
    </>
  );
}

function Store({ main, soft, accent }: Colors) {
  return (
    <>
      <path d="M0 262h400v58H0z" fill={main} opacity="0.2" />
      <path d="M72 134h256v136H72z" fill={main} />
      <path d="M58 84h284l18 54H40z" fill={accent} />
      <path
        d="M98 84h40l-8 54H84zM180 84h40v54h-40zM262 84h40l14 54h-46z"
        fill="#ffffff"
      />
      <path d="M92 168h104v66H92z" fill={soft} />
      <path d="M232 168h62v102h-62z" fill={soft} />
      <path d="M112 196h30v38h-30zM152 186h26v48h-26z" fill={accent} />
      <circle cx="282" cy="222" r="4" fill={main} />
    </>
  );
}

const drawings = {
  school: School,
  nursery: Nursery,
  hospital: Hospital,
  company: Company,
  store: Store,
};

export default function SiteArt({ activity }: { activity: ActivityId }) {
  const Drawing = drawings[activity];
  const colors = palettes[activity];

  return (
    <svg
      viewBox="0 0 400 320"
      preserveAspectRatio="xMidYMax slice"
      className="block size-full"
      aria-hidden="true"
    >
      <rect width="400" height="320" fill={colors.accent} opacity="0.28" />
      <Drawing {...colors} />
    </svg>
  );
}
