// De texto a línea: cada letra es una altura entre -1 y 1. Las vocales suben, las
// consonantes bajan, lo acentuado llega al tope y el espacio vuelve a cero. El mismo
// texto da siempre la misma línea.
export type Punto = { y: number; letra: number };

export function alturas(texto: string): Punto[] {
  const puntos: Punto[] = [];
  [...texto].forEach((c, letra) => {
    const partes = c.normalize('NFD');
    const base = partes[0].toLowerCase();
    const acento = partes.length > 1 && /\p{M}/u.test(partes);
    const vocal = 'aeiou'.indexOf(base);
    let y = 0;
    if (vocal >= 0) y = acento ? 1 : 0.42 + vocal * 0.1;
    else if (base >= 'a' && base <= 'z') y = acento ? -1 : -(0.2 + ((base.charCodeAt(0) - 97) / 25) * 0.65);
    else if (base >= '0' && base <= '9') y = 0.15 + Number(base) * 0.07;
    if (c !== c.toLowerCase()) y *= 1.2;
    puntos.push({ y: Math.max(-1, Math.min(1, y)), letra });
    if (/\s/.test(c)) puntos.push({ y: 0, letra }); // aire entre palabras
  });
  return puntos;
}

const MEDIO = 52;
const ALTO = 42;

// Camino SVG en un cuadro de `ancho` x 100, con `margen` unidades de línea quieta a los costados.
export function trazar(texto: string, margen = 3, minimo = 0) {
  const puntos = alturas(texto);
  const ancho = Math.max(puntos.length + margen * 2, minimo);
  const pos = puntos.map((p, i) => ({ x: i + margen + 0.5, y: MEDIO - p.y * ALTO, letra: p.letra }));
  const medio = pos.map((p) => `L${p.x} ${p.y.toFixed(1)}`).join('');
  const d = `M0 ${MEDIO}L${margen} ${MEDIO}${medio}L${puntos.length + margen} ${MEDIO}L${ancho} ${MEDIO}`;
  return { d, ancho, pos };
}
