/** Soft blurred colour field behind everything, so the glass has something to refract. */
export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 -end-32 h-[34rem] w-[34rem] animate-drift rounded-full bg-brand-200/60 blur-3xl" />
      <div className="absolute top-1/3 -start-40 h-[30rem] w-[30rem] animate-drift rounded-full bg-sky-200/50 blur-3xl [animation-delay:-8s]" />
      <div className="absolute -bottom-40 end-1/4 h-[28rem] w-[28rem] animate-drift rounded-full bg-teal-100/70 blur-3xl [animation-delay:-14s]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(15,23,42,.05)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
    </div>
  );
}
