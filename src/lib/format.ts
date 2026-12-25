const numberFmt = new Intl.NumberFormat("fa-IR");

export function toman(value: number): string {
  return `${numberFmt.format(value)} تومان`;
}

export function faNumber(value: number | string): string {
  if (typeof value === "number") return numberFmt.format(value);
  return value.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

/** Converts Persian/Arabic digits to Latin digits (for validation). */
export function toLatinDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}
