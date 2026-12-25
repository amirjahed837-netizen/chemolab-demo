import { AlertIcon } from "./Icons";

export default function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <div role="note" className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-7 text-amber-900">
      <AlertIcon className="mt-1 h-5 w-5 shrink-0" />
      <div>{children}</div>
    </div>
  );
}
