import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", viewBox: "0 0 24 24" } as const;

export const CartIcon = (p: P) => (
  <svg {...base} {...p}><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2.5 3.5h2.6l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.2l1.6-7.3H6" /></svg>
);
export const MenuIcon = (p: P) => (<svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
export const CloseIcon = (p: P) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const SearchIcon = (p: P) => (<svg {...base} {...p}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>);
export const TruckIcon = (p: P) => (
  <svg {...base} {...p}><path d="M3 6.5h10.5v9H3zM13.5 9.5h4l3 3.2v2.8h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></svg>
);
export const CertIcon = (p: P) => (
  <svg {...base} {...p}><path d="M6 3h9l4 4v8" /><path d="M6 3v14h6" /><path d="M9 8h6M9 11h4" /><circle cx="17" cy="17" r="3" /><path d="m15.5 19.5-1 2.5 2.5-1 2.5 1-1-2.5" /></svg>
);
export const SupportIcon = (p: P) => (
  <svg {...base} {...p}><path d="M4 13v-1a8 8 0 0 1 16 0v1" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /><path d="M19 19c0 1.5-2 2.5-5 2.5" /></svg>
);
export const ShieldIcon = (p: P) => (<svg {...base} {...p}><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6z" /><path d="m9 12 2.2 2.2L15.5 10" /></svg>);
export const FlaskIcon = (p: P) => (<svg {...base} {...p}><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /><path d="M7.5 15h9" /></svg>);
export const BeakerIcon = (p: P) => (<svg {...base} {...p}><path d="M5 3h14M6.5 3v15a3 3 0 0 0 3 3h5a3 3 0 0 0 3-3V3" /><path d="M6.5 12h11" /></svg>);
export const DeviceIcon = (p: P) => (<svg {...base} {...p}><rect x="3" y="11" width="18" height="9" rx="2" /><path d="M7 11V8a5 5 0 0 1 10 0v3" /><circle cx="16.5" cy="15.5" r="1.5" /><path d="M6.5 15.5h5" /></svg>);
export const BoxIcon = (p: P) => (<svg {...base} {...p}><path d="m3.5 7.5 8.5-4 8.5 4v9l-8.5 4-8.5-4z" /><path d="m3.5 7.5 8.5 4 8.5-4M12 11.5v9" /></svg>);
export const PlusIcon = (p: P) => (<svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>);
export const MinusIcon = (p: P) => (<svg {...base} {...p}><path d="M5 12h14" /></svg>);
export const TrashIcon = (p: P) => (<svg {...base} {...p}><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13" /></svg>);
export const CheckIcon = (p: P) => (<svg {...base} {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>);
export const ArrowLeftIcon = (p: P) => (<svg {...base} {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);
export const AlertIcon = (p: P) => (<svg {...base} {...p}><path d="M12 3.5 2.5 20h19z" /><path d="M12 10v4.5M12 17.5v.1" /></svg>);
export const ChartIcon = (p: P) => (<svg {...base} {...p}><path d="M4 20V4M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></svg>);
export const UsersIcon = (p: P) => (<svg {...base} {...p}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" /></svg>);
