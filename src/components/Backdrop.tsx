/**
 * Living colour field behind everything: saturated, slowly morphing blobs so the
 * frosted glass visibly shows motion through it. Pure CSS, GPU-friendly
 * (transform only), frozen for prefers-reduced-motion by the global rule.
 */
export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f3f7f8]">
      <div className="absolute -top-40 -end-24 h-[36rem] w-[36rem] animate-blob-a rounded-full bg-brand-300/70 blur-[90px]" />
      <div className="absolute top-[22%] -start-40 h-[32rem] w-[32rem] animate-blob-b rounded-full bg-sky-300/60 blur-[90px]" />
      <div className="absolute top-[45%] end-[8%] h-[26rem] w-[26rem] animate-blob-c rounded-full bg-violet-300/45 blur-[90px]" />
      <div className="absolute -bottom-40 start-1/4 h-[30rem] w-[30rem] animate-blob-a rounded-full bg-teal-200/80 blur-[90px] [animation-delay:-9s]" />
      <div className="absolute top-[8%] start-[38%] h-[18rem] w-[18rem] animate-blob-c rounded-full bg-amber-200/60 blur-[80px] [animation-delay:-5s]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(15,23,42,.06)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
    </div>
  );
}
