import type { Illustration } from "@/data/products";

/** Lightweight, dependency-free SVG illustration used instead of product photos. */
export default function ProductArt({
  kind,
  tint,
  label,
  className = "",
}: {
  kind: Illustration;
  tint: string;
  label?: string;
  className?: string;
}) {
  const id = `g-${kind}-${tint.replace("#", "")}`;
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={label ?? "تصویر محصول"}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0fdfa" />
          <stop offset="1" stopColor="#e0f2fe" />
        </linearGradient>
        <linearGradient id={`${id}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tint} stopOpacity=".55" />
          <stop offset="1" stopColor={tint} stopOpacity=".95" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".85" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#fff" stopOpacity=".7" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${id}-bg)`} />
      <g opacity=".5" fill="none" stroke="#99f6e4" strokeWidth="1.2">
        <polygon points="30,30 44,22 58,30 58,46 44,54 30,46" />
        <polygon points="58,46 72,38 86,46 86,62 72,70 58,62" />
        <polygon points="150,140 164,132 178,140 178,156 164,164 150,156" />
      </g>
      <ellipse cx="100" cy="176" rx="56" ry="7" fill="#0f172a" opacity=".07" />
      {kind === "bottle" && (
        <g>
          <rect x="84" y="34" width="32" height="18" rx="4" fill="#0f172a" opacity=".85" />
          <path d="M88 52h24v10c14 6 22 16 22 30v70a12 12 0 0 1-12 12H78a12 12 0 0 1-12-12V92c0-14 8-24 22-30z" fill={`url(#${id}-liq)`} />
          <rect x="74" y="104" width="52" height="40" rx="5" fill="#fff" opacity=".93" />
          <rect x="81" y="113" width="30" height="5" rx="2.5" fill="#0f766e" />
          <rect x="81" y="123" width="38" height="3.5" rx="1.75" fill="#94a3b8" />
          <rect x="81" y="131" width="24" height="3.5" rx="1.75" fill="#cbd5e1" />
          <path d="M76 80c-2 8-2 20-2 20" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" fill="none" />
        </g>
      )}
      {kind === "flask" && (
        <g>
          <path d="M86 36h28v8h-4v38l32 70a12 12 0 0 1-11 18H69a12 12 0 0 1-11-18l32-70V44h-4z" fill={`url(#${id}-glass)`} stroke="#94a3b8" strokeWidth="2.5" />
          <path d="M72 122h56l14 30a12 12 0 0 1-11 18H69a12 12 0 0 1-11-18z" fill={`url(#${id}-liq)`} />
          <circle cx="92" cy="146" r="4" fill="#fff" opacity=".6" /><circle cx="108" cy="136" r="2.5" fill="#fff" opacity=".6" />
        </g>
      )}
      {kind === "beaker" && (
        <g>
          <path d="M58 46h86l-6 6v110a10 10 0 0 1-10 10H72a10 10 0 0 1-10-10V52z" fill={`url(#${id}-glass)`} stroke="#94a3b8" strokeWidth="2.5" />
          <path d="M62 104h76v58a10 10 0 0 1-10 10H72a10 10 0 0 1-10-10z" fill={`url(#${id}-liq)`} />
          <g stroke="#475569" strokeWidth="2" opacity=".6"><path d="M120 70h14M126 86h8M120 102h14M126 118h8M120 134h14" /></g>
        </g>
      )}
      {kind === "cylinder" && (
        <g>
          <path d="M70 168h60l-6-10H76z" fill="#64748b" opacity=".5" />
          <path d="M84 30h32l-4 5v123H88V35z" fill={`url(#${id}-glass)`} stroke="#94a3b8" strokeWidth="2.5" />
          <rect x="89" y="96" width="22" height="61" fill={`url(#${id}-liq)`} />
          <g stroke="#2563eb" strokeWidth="1.6" opacity=".7"><path d="M100 50h10M104 62h6M100 74h10M104 86h6M100 98h10M104 110h6M100 122h10M104 134h6M100 146h10" /></g>
        </g>
      )}
      {kind === "pipette" && (
        <g transform="rotate(-35 100 100)">
          <rect x="96" y="14" width="8" height="58" rx="3" fill={`url(#${id}-glass)`} stroke="#94a3b8" strokeWidth="2" />
          <ellipse cx="100" cy="96" rx="16" ry="26" fill={`url(#${id}-liq)`} stroke="#94a3b8" strokeWidth="2" />
          <path d="M96 120h8l-2 62h-4z" fill={`url(#${id}-glass)`} stroke="#94a3b8" strokeWidth="2" />
          <path d="M92 40h16" stroke="#0f766e" strokeWidth="2.5" />
        </g>
      )}
      {kind === "device" && (
        <g>
          <rect x="44" y="96" width="112" height="70" rx="12" fill="#fff" stroke="#cbd5e1" strokeWidth="2.5" />
          <rect x="52" y="84" width="96" height="16" rx="5" fill={tint} opacity=".9" />
          <rect x="56" y="114" width="48" height="26" rx="5" fill="#0f172a" />
          <text x="80" y="132" textAnchor="middle" fontSize="13" fill="#5eead4" fontFamily="monospace">7.01</text>
          <circle cx="128" cy="126" r="12" fill="none" stroke={tint} strokeWidth="4" />
          <circle cx="128" cy="126" r="3" fill={tint} />
          <rect x="56" y="148" width="20" height="6" rx="3" fill="#e2e8f0" />
          <rect x="82" y="148" width="20" height="6" rx="3" fill="#e2e8f0" />
          <path d="M100 84V58a14 14 0 0 1 28 0v6" stroke="#94a3b8" strokeWidth="3" fill="none" />
          <rect x="120" y="62" width="16" height="24" rx="4" fill={`url(#${id}-glass)`} stroke="#94a3b8" strokeWidth="2" />
        </g>
      )}
      {kind === "paper" && (
        <g>
          <circle cx="104" cy="108" r="52" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="96" cy="100" r="52" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
          <path d="M96 48v104M44 100h104M59 63l74 74M133 63l-74 74" stroke="#e2e8f0" strokeWidth="1.5" />
          <text x="96" y="106" textAnchor="middle" fontSize="14" fill="#0f766e" fontWeight="700" fontFamily="sans-serif">Grade 1</text>
        </g>
      )}
      {kind === "box" && (
        <g>
          <path d="M52 76l48-22 48 22v70l-48 22-48-22z" fill="#fff" stroke="#cbd5e1" strokeWidth="2.5" />
          <path d="M52 76l48 22 48-22" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
          <path d="M100 98v70l48-22V76z" fill={tint} opacity=".85" />
          <path d="M60 104l32 14v24l-32-14z" fill={tint} opacity=".25" />
        </g>
      )}
    </svg>
  );
}
