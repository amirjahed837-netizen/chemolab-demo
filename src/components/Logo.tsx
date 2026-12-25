export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-teal-700 text-white shadow-md shadow-brand-600/25">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" />
          <path d="M7.5 15h9" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className={`block text-lg font-extrabold ${light ? "text-white" : "text-slate-900"}`}>کمولب</span>
        <span className={`block text-[10px] font-medium tracking-[0.2em] ${light ? "text-brand-200" : "text-brand-700"}`}>CHEMOLAB</span>
      </span>
    </span>
  );
}
