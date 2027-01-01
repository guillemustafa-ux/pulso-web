import { useEffect } from 'react';

// El puntero: una flecha común con un símbolo de matemática chiquito, que cambia al
// moverse (Guille, 01/01/2027, en lugar de la pluma). El primero lo pone base.css.
const SIMBOLOS = ['π', '∑', '∫', '∞', '√', 'Δ', 'φ', '≈'];
const PASO = 110; // px de recorrido entre un símbolo y el siguiente

const cursor = (simbolo: string) => {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'>` +
    `<path d='M1 1v17l4.5-4 3 6.5 2.8-1.3-3-6.2H14.5z' fill='#F3ECDD' stroke='#191410' stroke-width='1.2'/>` +
    `<text x='15' y='29' font-family='Georgia,serif' font-size='17' fill='#F3ECDD' stroke='#191410' stroke-width='3' paint-order='stroke'>${simbolo}</text></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 1 1, auto`;
};

export default function PunteroMate() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    let n = 0;
    let x = 0;
    let y = 0;
    const mover = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || Math.hypot(e.clientX - x, e.clientY - y) < PASO) return;
      x = e.clientX;
      y = e.clientY;
      n = (n + 1) % SIMBOLOS.length;
      document.body.style.cursor = cursor(SIMBOLOS[n]);
    };
    window.addEventListener('pointermove', mover, { passive: true });
    return () => {
      window.removeEventListener('pointermove', mover);
      document.body.style.cursor = '';
    };
  }, []);

  return null;
}
