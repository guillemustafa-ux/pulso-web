import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../lib/useReducedMotion';

// Las chispas del wordmark: al tocarlo salta una ráfaga (evento `pulso:chispas`).
// DOM imperativo (sin re-renders).
const COLORES_RAFAGA = ['#FF5B35', '#FF8A5C', '#F2B705'];

function crearChispa(x: number, y: number, color: string, alto: number, dur: number) {
  const s = document.createElement('span');
  s.style.cssText =
    `position:fixed;left:${x}px;top:${y}px;width:2px;height:${alto}px;` +
    `background:${color};pointer-events:none;` +
    `animation:chispa ${dur}s ease-out forwards`;
  return s;
}

export default function ChispasCursor() {
  const contRef = useRef<HTMLDivElement>(null);
  const rm = useReducedMotion();

  useEffect(() => {
    if (rm) return;
    const cont = contRef.current;
    if (!cont) return;

    const agregar = (s: HTMLSpanElement, vida: number) => {
      cont.appendChild(s);
      setTimeout(() => s.remove(), vida);
    };

    const onRafaga = (e: Event) => {
      const rect = (e as CustomEvent<DOMRect>).detail;
      if (!rect) return;
      for (let k = 0; k < 14; k++) {
        const chispa = crearChispa(
          rect.left + Math.random() * rect.width,
          rect.top + rect.height * 0.4,
          COLORES_RAFAGA[k % 3],
          8 + Math.random() * 10,
          0.6 + Math.random() * 0.5,
        );
        chispa.style.rotate = `${(Math.random() * 70 - 35).toFixed(0)}deg`;
        agregar(chispa, 1200);
      }
    };

    window.addEventListener('pulso:chispas', onRafaga);
    return () => {
      window.removeEventListener('pulso:chispas', onRafaga);
    };
  }, [rm]);

  return (
    <div
      ref={contRef}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9000 }}
    />
  );
}
