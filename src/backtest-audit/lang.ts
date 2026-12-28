// The English and Spanish pages share these scripts: <html lang> decides which text they show.
const spanish = document.documentElement.lang === 'es';

export function t(en: string, es: string): string {
  return spanish ? es : en;
}

/** A number already formatted with a decimal point, as the page's language writes it. */
export function decimal(text: string): string {
  return spanish ? text.replace('.', ',') : text;
}
